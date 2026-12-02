(() => {
  const urlMeta = document.querySelector('meta[data-detail-url]');
  const wine = document.querySelector('[data-detail] .detail-copy h1');
  const event = document.querySelector('[data-event] .event-detail h1');
  const id = new URLSearchParams(location.search).get('id');
  if (!(wine || event) || !id) {
    document.querySelector('meta[name="robots"]').content = 'noindex,follow';
    urlMeta.remove();
    return;
  }

  const base = urlMeta.content;
  const canonical = new URL(wine ? 'wine.html' : 'event.html', base);
  canonical.searchParams.set('id', id);
  urlMeta.content = canonical.href;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content =
    document.querySelector('meta[name="description"]').content;
  const photo = document.querySelector(wine ? '[data-detail] figure img' : '[data-event] .event-photos img');
  if (photo) {
    const path = new URL(photo.getAttribute('src'), document.baseURI);
    const asset = path.pathname.match(/(?:concept-1\/assets|media)\/[^?#]+$/);
    if (asset && path.origin === location.origin) {
      document.querySelector('meta[property="og:image"]').content = new URL(asset[0], base).href;
    }
  }
  const link = document.createElement('link');
  link.rel = 'canonical';
  link.href = canonical.href;
  document.head.append(link);
})();
