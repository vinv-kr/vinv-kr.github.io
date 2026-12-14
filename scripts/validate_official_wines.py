"""Verify the mirrored catalogue and every copied image before committing it."""
import hashlib
import json
import re
import io
from PIL import Image
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def validate():
    records = json.loads((ROOT / "data/official-wines.json").read_text())
    report = json.loads((ROOT / "data/official-wine-sync-report.json").read_text())
    assert len(records) == report["sourceCount"] == report["importedCount"]
    assert len(records) >= 1000
    ids = [w["id"] for w in records]
    assert len(ids) == len(set(ids)), "Duplicate official product IDs"
    assert not report["missingIds"] and not report["failedImages"]
    for url, asset in report["assets"].items():
        body = (ROOT / asset["path"]).read_bytes()
        assert len(body) == asset["bytes"], url
        assert hashlib.sha256(body).hexdigest() == asset["sha256"], url
        if asset["path"].endswith('.svg'):
            import xml.etree.ElementTree as ET
            assert ET.fromstring(body).tag.endswith('svg'), url
        else:
            with Image.open(io.BytesIO(body)) as image:
                image.verify()
            with Image.open(io.BytesIO(body)) as image:
                image.load()
    for wine in records:
        assert wine["ko"] and wine["sourceText"] and wine["images"], wine["id"]
        reconstructed = ''.join(s['heading'] + ''.join(s['paragraphs']) for s in wine['sections'])
        assert re.sub(r'[\s\ufeff]', '', reconstructed) == re.sub(r'[\s\ufeff]', '', wine['sourceText']), wine['id']
        first = report["assets"][wine["sourceImages"][0]]
        assert first["path"] == wine["images"][0] and first["sha256"] == wine["imageSha256"]
        for section in wine["sections"]:
            for image in section["images"]:
                assert report["assets"][image["source"]]["path"] == image["src"]
    print(f"PASS: {len(records)} official wines; {len(report['assets'])} image sources verified byte-for-byte and decoded")


if __name__ == "__main__":
    validate()
