"""Mirror the complete public Vin V catalogue, failing closed on partial imports.

Run from the repository root after installing Playwright and Chromium.
The official rendered product page, rather than the older spreadsheet, is authoritative.
"""

import asyncio
import hashlib
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse, parse_qs

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "https://www.vinv.kr/wine"
OUTPUT = ROOT / "media/official-wines"
CACHE = ROOT / ".source-cache"

LISTING = r"""() => ({
  items: Array.from(document.querySelectorAll('a[href*="idx="]')).map(a => ({
    url: a.href, name: a.textContent.replace(/\s+/g, ' ').trim()
  })).filter(a => a.name && new URL(a.url).pathname.startsWith('/wine')),
  pages: Array.from(document.querySelectorAll('a[href*="page="]')).map(a => ({
    text: a.textContent.trim(), url: a.href
  }))
})"""

DETAIL = r"""() => {
  const text = e => e ? e.innerText.replace(/\r/g, '').trim() : '';
  const title = document.querySelector('#prod_goods_form h1') || document.querySelector('h1');
  const names = text(title).split(/\n|<br\s*\/?\s*>/i).map(s => s.trim()).filter(Boolean);
  const fields = [];
  for (const h of document.querySelectorAll('#prod_goods_form .fr-view h4')) {
    let values = [], e = h.nextElementSibling;
    while (e && !/^H[1-6]$/.test(e.tagName)) {
      if (text(e)) values.push(text(e));
      e = e.nextElementSibling;
    }
    fields.push({label: text(h), value: values.join('\n')});
  }
  const rawFacts = Array.from(document.querySelectorAll('#prod_goods_form .fr-view'))
    .map(text).sort((a, b) => b.length - a.length)[0] || '';
  if (!fields.length) {
    const labels = ['WINE MAKER', 'REGION', 'GRAPE'];
    const lines = rawFacts.split(/\n+/).map(s => s.trim()).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      const label = lines[i].replace(/:$/, '').trim().toUpperCase();
      if (!labels.includes(label)) continue;
      let values = [], j = i + 1;
      while (j < lines.length && !labels.includes(lines[j].replace(/:$/, '').trim().toUpperCase())) values.push(lines[j++]);
      fields.push({label, value: values.join('\n')});
      i = j - 1;
    }
    if (!fields.length) for (const line of lines) {
      const korean = line.match(/^(지역|품종|생산자)\s*[:：]\s*(.+)$/);
      if (korean) fields.push({label: korean[1], value: korean[2]});
    }
  }
  // Imweb renders two nodes with this ID; the first can be an empty mobile shell.
  const body = Array.from(document.querySelectorAll('#prod_detail_body'))
    .sort((a, b) => b.innerText.trim().length - a.innerText.trim().length)[0];
  const sections = [];
  let section = {heading: '', paragraphs: [], images: [], links: []};
  if (body) for (const e of body.children) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(e.tagName)) continue;
    if (/^H[1-6]$/.test(e.tagName)) {
      if (section.heading || section.paragraphs.length || section.images.length) sections.push(section);
      section = {heading: text(e), paragraphs: [], images: [], links: []};
    } else {
      if (text(e)) section.paragraphs.push(text(e));
      for (const img of (e.matches('img') ? [e] : e.querySelectorAll('img'))) {
        const src = img.currentSrc || img.src;
        if (src && !src.includes('placeholder')) section.images.push({src, alt: img.alt || ''});
      }
      for (const a of e.querySelectorAll('a[href]')) {
        if (/^https?:/.test(a.href)) section.links.push({text: text(a), url: a.href});
      }
    }
  }
  if (section.heading || section.paragraphs.length || section.images.length) sections.push(section);
  const main = document.querySelector('#main-image');
  const photos = Array.from(document.querySelectorAll('#main-image, .prod_image img'));
  const images = Array.from(new Set([main?.currentSrc || main?.src, ...photos.map(i => i.currentSrc || i.src)]
    .filter(s => s && !s.includes('placeholder'))));
  return {rawFacts, ko: names[0] || '', en: names.slice(1).join(' '), fields, sections, images,
    sourceText: text(body), title: text(title)};
}"""


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(path)


def source_id(url):
    return parse_qs(urlparse(url).query)["idx"][0]


def normalize(value):
    import unicodedata
    value = re.sub(r"\([^)]*\)", "", value)
    value = unicodedata.normalize("NFKD", value).casefold()
    return "".join(c for c in value if c.isalnum())


def vintage(name):
    # A volume or a descriptive year inside parentheses must not become a vintage.
    name = re.sub(r"\([^)]*\)", "", name)
    if re.search(r"\bNV\b", name, re.I):
        return "NV"
    years = re.findall(r"(?<!\d)(?:19|20)\d{2}(?:\s*[/&+~-]\s*(?:(?:19|20)\d{2}|\d{2}))*(?!\d)", name)
    if years:
        return years[-1]
    short_blend = re.search(r"(?<!\d)\d{2}/\d{2}(?!\d)\s*$", name)
    return short_blend[0].strip() if short_blend else ""


def previous_wines():
    text = (ROOT / "concept-1/wines.js").read_text()
    base = json.loads(text.split("=", 1)[1].strip().rstrip(";"))
    text = (ROOT / "wine-archive.js").read_text()
    archive = json.loads("[" + text.split("const archive = [", 1)[1].split("\n  ];", 1)[0] + "]")
    merged = {str(w["id"]): w for w in base}
    for w in archive:
        merged[str(w["id"])] = {**merged.get(str(w["id"]), {}), **w}
    return list(merged.values())


def aliases_for(old, records):
    """Only map exact wine/vintage/volume identities; ambiguous matches stay unresolved."""
    from collections import defaultdict
    import unicodedata
    def identity(w):
        # Retain volume words while ignoring punctuation and typographic spelling.
        name = unicodedata.normalize("NFKC", w["ko"])
        volumes = re.findall(r"\d+\s*(?:ml|[lL])|매그넘|더블매그넘|Magnum", name, re.I)
        return (normalize(w["en"]), vintage(name), tuple(normalize(v) for v in volumes))
    index = defaultdict(list)
    korean_index = defaultdict(list)
    for w in records:
        index[identity(w)].append(w["id"])
        korean_index[(normalize(w["ko"]), identity(w)[2])].append(w["id"])
    official_ids = {str(w["id"]) for w in records}
    result, unresolved = {}, []
    for w in old:
        if str(w["id"]) in official_ids:
            continue
        english = index[identity(w)]
        korean = korean_index[(normalize(w["ko"]), identity(w)[2])]
        candidates = sorted(set(english) & set(korean)) if english and korean else english or korean
        if len(candidates) == 1:
            result[str(w["id"])] = candidates[0]
        else:
            unresolved.append({"id": w["id"], "ko": w["ko"], "candidates": candidates})
    return result, unresolved


async def collect_listing(browser):
    page = await browser.new_page()
    url, number, records = SOURCE, 1, {}
    while True:
        for attempt in range(5):
            response = None
            try:
                response = await page.goto(url, wait_until="domcontentloaded", timeout=60000)
                await page.locator('a[href*="idx="]').first.wait_for(state="attached", timeout=20000)
                data = await page.evaluate(LISTING)
                if not data["items"]:
                    raise RuntimeError(f"Empty listing page {number}")
                break
            except Exception:
                print(f"Listing retry {number}/{attempt + 1}; status={response.status if response else '?'}; "
                      f"title={await page.title()}", flush=True)
                if attempt == 4:
                    CACHE.mkdir(parents=True, exist_ok=True)
                    (CACHE / f"listing-error-{number}.html").write_text(await page.content())
                    raise
                await asyncio.sleep(2 * (attempt + 1))
        for item in data["items"]:
            records[source_id(item["url"])] = item
        write_json(CACHE / "listing-progress.json", records)
        print(f"Listing {number}: {len(records)} unique products", flush=True)
        following = [p for p in data["pages"] if p["text"] == str(number + 1)]
        if not following:
            following = [p for p in data["pages"] if p["text"] == "Next"
                         and int(parse_qs(urlparse(p["url"]).query)["page"][0]) == number + 1]
        if not following:
            break
        url, number = following[0]["url"], number + 1
        await asyncio.sleep(0.25)
        if number > 250:
            raise RuntimeError("Unexpected pagination loop")
    await page.close()
    if len(records) < 1000:
        raise RuntimeError(f"Refusing an incomplete catalogue: {len(records)} products")
    return records


async def collect_details(browser, listing):
    semaphore = asyncio.Semaphore(5)
    async def one(ident, item):
        cached = CACHE / f"{ident}.json"
        if cached.exists():
            return json.loads(cached.read_text())
        async with semaphore:
            for attempt in range(3):
                page = await browser.new_page()
                try:
                    await page.goto(item["url"], wait_until="domcontentloaded", timeout=60000)
                    await page.locator('#main-image').first.wait_for(state="attached", timeout=20000)
                    # Imweb loads the description asynchronously. Never accept the empty shell.
                    await page.wait_for_function("""() => {
                        return Array.from(document.querySelectorAll('#prod_detail_body')).some(
                            b => b.innerText.trim().length > 0 || b.querySelector('img'));
                    }""", timeout=25000)
                    record = await page.evaluate(DETAIL)
                    if not record["ko"] or not record["images"] or not record["sections"]:
                        raise RuntimeError(f"Incomplete product {ident}")
                    reconstructed = ''.join(s['heading'] + ''.join(s['paragraphs']) for s in record['sections'])
                    if ''.join(reconstructed.split()) != ''.join(record['sourceText'].split()):
                        # Preserve otherwise unsupported table/text-node layouts verbatim.
                        record['sections'] = [{"heading": "", "paragraphs": [record['sourceText']],
                            "images": [i for s in record['sections'] for i in s['images']],
                            "links": [i for s in record['sections'] for i in s['links']]}]
                    record.update(id=ident, url=item["url"], official=True)
                    fields = {f["label"].upper(): f["value"] for f in record["fields"]}
                    record.update(maker=fields.get("WINE MAKER", fields.get("생산자", "")),
                                  region=fields.get("REGION", fields.get("지역", "")),
                                  grape=fields.get("GRAPE", fields.get("품종", "")), vintage=vintage(record["ko"]))
                    write_json(cached, record)
                    print(f"Detail {ident}: {record['ko']}", flush=True)
                    return record
                except Exception:
                    if attempt == 2:
                        raise
                    await asyncio.sleep(1 + attempt)
                finally:
                    await page.close()
    return await asyncio.gather(*(one(i, item) for i, item in listing.items()))


async def copy_images(context, records):
    sources = {url for w in records for url in w["images"]}
    sources.update(img["src"] for w in records for s in w["sections"] for img in s["images"])
    semaphore = asyncio.Semaphore(5)
    async def one(url):
        async with semaphore:
            for attempt in range(3):
                try:
                    response = await context.request.get(url, timeout=60000)
                    mime = response.headers.get("content-type", "").split(";")[0]
                    if not response.ok or not mime.startswith("image/"):
                        raise RuntimeError(f"Invalid source image {response.status}: {url}")
                    body = await response.body()
                    await response.dispose()
                    if len(body) < 100 or len(body) > 25000000:
                        raise RuntimeError(f"Unexpected image size: {url}")
                    digest = hashlib.sha256(body).hexdigest()
                    ext = {"image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif", "image/svg+xml": "svg"}.get(mime)
                    if not ext:
                        raise RuntimeError(f"Unsupported image format {mime}")
                    path = OUTPUT / f"{digest[:24]}.{ext}"
                    path.parent.mkdir(parents=True, exist_ok=True)
                    path.write_bytes(body)
                    return url, {"path": str(path.relative_to(ROOT)), "sha256": digest, "bytes": len(body)}
                except Exception:
                    if attempt == 2:
                        raise
                    await asyncio.sleep(1 + attempt)
    assets = dict(await asyncio.gather(*(one(url) for url in sorted(sources))))
    for record in records:
        record["sourceImages"] = record["images"]
        record["images"] = [assets[url]["path"] for url in record["sourceImages"]]
        record["image"] = "../../" + record["images"][0]  # resolved against concept-1/assets/
        record["imageSha256"] = assets[record["sourceImages"][0]]["sha256"]
        for section in record["sections"]:
            for image in section["images"]:
                image["source"] = image["src"]
                image["src"] = assets[image["src"]]["path"]
    return assets


def publish(records, assets, listing):
    if len(records) != len(listing) or {w["id"] for w in records} != set(listing):
        raise RuntimeError("Source and imported ID sets differ")
    for w in records:
        if not w["image"] or not w["sections"] or not w["sourceText"]:
            raise RuntimeError(f"Incomplete source data for {w['id']}")
    aliases, unresolved = aliases_for(previous_wines(), records)
    payload = json.dumps(records, ensure_ascii=False, separators=(",", ":"))
    alias_json = json.dumps(aliases, ensure_ascii=False, separators=(",", ":"))
    javascript = "// Public catalogue mirrored from the official Vin V product pages.\n" \
        + "const legacyWineEntries = new Map(wines.map(w => [String(w.id), w]));\n" \
        + "const officialWineAliases = new Map(Object.entries(" + alias_json + "));\n" \
        + "wines.splice(0, wines.length, ..." + payload + ");\n"
    # Do not change the live catalogue until every page and image has been validated.
    (ROOT / "official-wines.js").write_text(javascript, encoding="utf-8")
    report = {"source": SOURCE, "collectedAt": datetime.now(timezone.utc).isoformat(),
              "sourceCount": len(listing), "importedCount": len(records),
              "missingIds": sorted(set(listing) - {w["id"] for w in records}),
              "failedImages": [], "imageCount": len(assets), "imageBytes": sum(a["bytes"] for a in assets.values()),
              "legacyAliasCount": len(aliases), "unresolvedLegacyAliases": unresolved,
              "assets": assets}
    write_json(ROOT / "data/official-wine-sync-report.json", report)
    write_json(ROOT / "data/official-wines.json", records)
    print(json.dumps({k: v for k, v in report.items() if k not in ["assets", "unresolvedLegacyAliases"]}, ensure_ascii=False), flush=True)


async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch()
        context = await browser.new_context(locale="ko-KR", viewport={"width": 1440, "height": 1000})
        await context.route(re.compile(r"google-analytics|googletagmanager|facebook\.net|doubleclick"), lambda route: route.abort())
        raw_path = ROOT / "official-source-raw.json"
        if raw_path.exists():
            raw = json.loads(raw_path.read_text())
            listing = raw["listing"]
            records_by_id = {w["id"]: w for w in raw["records"]}
            if len(listing) < 1000 or set(listing) != set(records_by_id):
                raise RuntimeError("The browser source checkpoint is not yet complete; refusing a partial import")
            records = [records_by_id[i] for i in sorted(listing, key=int, reverse=True)]
            for record in records:
                record["vintage"] = vintage(record["ko"])
            print(f"Loaded {len(records)} complete official product pages collected in the browser", flush=True)
        else:
            listing = await collect_listing(context)
            write_json(CACHE / "listing.json", listing)
            records = await collect_details(context, listing)
        assets = await copy_images(context, records)
        publish(records, assets, listing)
        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
