const assetRoot = new URL('assets/', document.currentScript.src);
// Official product pages reuse a different wine's photograph for these IDs.
// Use the archived Vin V photographs whose bottle labels match the product.
const correctedWineImages = new Map([
  ['745', '../../media/wine-archive/X-0245.webp'],
  ['746', '../../media/wine-archive/PPT-0135.webp'],
  ['747', '../../media/wine-archive/X-0241.webp'],
  ['1203', '../../media/wine-archive/PPT-0467.webp'],
]);
const wineImage = wine => correctedWineImages.get(String(wine.id)) || wine.image;
const catalog = document.querySelector('[data-catalog]');
const detail = document.querySelector('[data-detail]');
const editionMotion = document.body.matches('.edition-3:not(.page-specialty)');
const params = new URLSearchParams(location.search);
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

const motionTargets = [
  '.options > a', '.hero > a', '.intro > p', '.intro > .intro-copy', '.intro > .brand-wordmark',
  '.opening > .center-mark', '.copy-columns > div', '.mosaic > img',
  '.hero-slides', '.gallery-section .section-line',
  '.editorial img', '.editorial-caption', '.contact-sheet > *', '.gallery-entry',
  '.home-wines > a', '.catalog > h1', '.bottle', '.pagination', '.see-all',
  '.detail > figure', '.detail-copy', '.about > *:not(.sr)',
  '.features article > *', '.specialty-main > .specialty-content',
  '.tasting > h1', '.ticket', '.contact-info > *',
  '.edition-3 .detail > h1', '.events-main > .events-title', '.event-card',
  '.event-detail-intro > *', '.event-feature-media', '.event-photos:not(.event-feature-media *) > figure',
  '.event-video:not(.event-feature-media *)', '.events-section > h2', '.events-contact'
].join(', ');
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          entry.target.style.setProperty('--reveal-offset', entry.boundingClientRect.top > 0 ? '22px' : '-22px');
          entry.target.classList.remove('is-visible');
        } else if (entry.intersectionRatio >= .08) {
          entry.target.classList.add('is-visible');
        }
      }
    }, { threshold: [0, .08] })
  : null;

function observeMotion(scope = document, showInView = false) {
  if (!revealObserver || motionQuery.matches) return;

  const pending = [];
  for (const target of scope.querySelectorAll(motionTargets)) {
    if (target.classList.contains('scroll-reveal')) continue;

    if ((editionMotion || target.matches('.specialty-content')) && !showInView) {
      if (target.matches('.hero-slides')) continue;
      target.classList.add('scroll-reveal');
      pending.push(target);
      continue;
    }

    const bounds = target.getBoundingClientRect();
    target.classList.toggle('is-visible', bounds.bottom > 0 && bounds.top < innerHeight);
    target.classList.add('scroll-reveal');
    revealObserver.observe(target);
  }

  if (pending.length) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      for (const target of pending) {
        if (target.isConnected) revealObserver.observe(target);
      }
    }));
  }
}

const selectionKey = params.get('selection');
const selection = typeof galleryWineSelections !== 'undefined' ? galleryWineSelections.get(selectionKey) : undefined;
const resolveWineId = id => typeof officialWineAliases === 'undefined'
  ? String(id) : officialWineAliases.get(String(id)) || String(id);
const findWine = id => wines.find(wine => String(wine.id) === resolveWineId(id))
  || (typeof legacyWineEntries === 'undefined' ? undefined : legacyWineEntries.get(String(id)));

if (catalog) {
  const bottles = catalog.querySelector('.bottles');
  const pagination = catalog.querySelector('.pagination');
  const search = catalog.querySelector('.wine-search');
  const cardFrames = typeof wineCardFrames === 'undefined' ? null : wineCardFrames;
  const perPage = 12;
  const fromHome = Boolean(catalog.id);
  const homeWines = fromHome && typeof legacyWineEntries !== 'undefined'
    ? Array.from(legacyWineEntries.keys()).map(findWine).filter(Boolean) : wines;
  const availableWines = selection ? selection.ids.map(findWine).filter(Boolean) : homeWines;
  let query = search ? params.get('q')?.trim() ?? '' : '';
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const searchIndex = search ? availableWines.map(wine => normalize(
    [wine.ko, wine.en, wine.maker, wine.region, wine.grape, wine.vintage].join(' ')
  )) : [];

  function bottleImage(wine) {
    const image = `<img src="${new URL(wineImage(wine), assetRoot)}" alt="" loading="lazy">`;
    const frame = wine.official ? null : cardFrames?.get(wine.id);
    if (!frame) return image;
    const [scale, top, center] = frame;
    return `<div class="bottle-portrait" style="--bottle-scale:${scale}; --bottle-top:${top}%; --bottle-center:${center}%">${image}</div>`;
  }

  function showPage(requestedPage, { moveFocus = false, searchChanged = false } = {}) {
    const terms = normalize(query).split(' ').filter(Boolean);
    const results = terms.length
      ? availableWines.filter((wine, index) => terms.every(term => searchIndex[index].includes(term)))
      : availableWines;
    const pageCount = Math.ceil(results.length / perPage);
    const page = Math.min(Math.max(1, pageCount), Math.max(1, requestedPage || 1));
    const offset = (page - 1) * perPage;
    const cardParams = new URLSearchParams({ page, from: fromHome ? 'home' : 'all' });
    if (selection) cardParams.set('selection', selectionKey);
    if (query) cardParams.set('q', query);
    for (const bottle of bottles.children) revealObserver?.unobserve(bottle);
    bottles.innerHTML = results.slice(offset, offset + perPage).map(wine => `
      <a class="bottle" href="wine.html?id=${wine.id}&${escapeHtml(cardParams)}">
        ${bottleImage(wine)}
        <strong>${escapeHtml(wine.ko)}</strong><span>${escapeHtml(wine.en)}</span>
      </a>`).join('');
    const button = (label, target, aria, disabled = false) => `
      <button type="button" data-page="${target}" aria-label="${aria}"
        ${target === page && label === String(page) ? 'aria-current="page"' : ''}
        ${disabled ? 'disabled' : ''}>${label}</button>`;
    const firstNearbyPage = Math.max(2, Math.min(page - 1, pageCount - 3));
    const pageNumbers = pageCount > 5
      ? [1, firstNearbyPage, firstNearbyPage + 1, firstNearbyPage + 2, pageCount]
      : Array.from({ length: pageCount }, (_, index) => index + 1);
    const numbers = pageNumbers.map((number, index) => {
      const gap = index > 0 && number > pageNumbers[index - 1] + 1;
      return (gap ? '<span class="pagination-gap" aria-hidden="true">…</span>' : '')
        + button(String(number), number, `${number} 페이지`);
    }).join('');
    pagination.hidden = Boolean(search) && pageCount <= 1;
    pagination.innerHTML = pagination.hidden ? '' : button('‹', page - 1, '이전 페이지', page === 1)
      + numbers
      + button('›', page + 1, '다음 페이지', page === pageCount);
    if (search) {
      search.querySelector('.wine-search-clear').hidden = !query;
      const message = !query && !selection ? '' : results.length
        ? `${results.length} ${results.length === 1 ? 'wine' : 'wines'} found`
        : 'No wines match your search.';
      const status = search.querySelector('.wine-search-status');
      const summary = selection ? `${selection.title} · ${message}` : message;
      if (status.textContent !== summary) status.textContent = summary;
      search.querySelector('.wine-search-all').hidden = !selection;
    }
    if (moveFocus || searchChanged) {
      observeMotion(bottles, searchChanged);
      const url = new URL(location.href);
      if (moveFocus) url.searchParams.set('page', page);
      else url.searchParams.delete('page');
      if (query) url.searchParams.set('q', query);
      else if (search) url.searchParams.delete('q');
      history.replaceState(null, '', url);
      if (moveFocus) bottles.querySelector('a')?.focus();
    }
  }

  pagination.addEventListener('click', event => {
    const button = event.target.closest('button[data-page]');
    if (button) showPage(Number(button.dataset.page), { moveFocus: true });
  });

  if (search) {
    const input = search.elements.q;
    const updateSearch = () => {
      const value = input.value.trim();
      if (value === query) return;
      query = value;
      showPage(1, { searchChanged: true });
    };
    input.value = query;
    input.addEventListener('input', event => {
      if (!event.isComposing) updateSearch();
    });
    input.addEventListener('compositionend', updateSearch);
    search.addEventListener('submit', event => {
      event.preventDefault();
      updateSearch();
    });
    search.querySelector('.wine-search-clear').addEventListener('click', () => {
      input.value = '';
      input.focus();
      updateSearch();
    });
  }

  showPage(Number.parseInt(params.get('page'), 10));
}

if (detail) {
  const wine = findWine(params.get('id'));
  const page = Number.parseInt(params.get('page'), 10) || 1;
  const backParams = new URLSearchParams({ page });
  const query = params.get('q');
  if (query && document.body.matches('.edition-3')) backParams.set('q', query);
  if (selection) backParams.set('selection', selectionKey);
  const backUrl = params.get('from') === 'home' ? `index.html?page=${page}#wines` : `wines.html?${escapeHtml(backParams)}`;
  if (!wine) {
    detail.innerHTML = '<div><h1>Wine Not Found</h1><a href="wines.html">View All Wines →</a></div>';
  } else {
    document.title = `${wine.ko} · Vin V`;
    const fields = wine.fields?.length
      ? wine.fields.map(field => [field.label, field.value])
      : [['WINE MAKER', wine.maker || wine.en.split(',')[0]], ['REGION', wine.region], ['GRAPE', wine.grape]];
    if (wine.vintage && !fields.some(([label]) => label.toUpperCase() === 'VINTAGE')) fields.push(['VINTAGE', wine.vintage]);
    const notes = wine.notes || [];
    const wineFacts = fields.filter(([, value]) => value)
      .map(([label, value]) => `<dt>${label}</dt><dd>${escapeHtml(value)}</dd>`).join('');
    const backLink = `<a class="back" href="${backUrl}">← Back to Wines</a>`;
    const title = `<h1>${escapeHtml(wine.ko)}<span lang="en">${escapeHtml(wine.en)}</span></h1>`;
    const photo = `<figure><img src="${new URL(wineImage(wine), assetRoot)}" alt="${escapeHtml(wine.en)}"></figure>`;
    const paragraphs = notes.map(note => `<p>${escapeHtml(note)}</p>`).join('');
    const sourceSections = wine.sections?.map(section => {
      const heading = section.heading ? `<h2>${escapeHtml(section.heading)}</h2>` : '';
      const body = section.paragraphs.map(text => `<p class="official-wine-text">${escapeHtml(text)}</p>`).join('');
      const images = section.images.map(image => `<img class="official-wine-image" src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" loading="lazy">`).join('');
      const links = section.links.map(link => `<a class="official-wine-reference" href="${escapeHtml(link.url)}">${escapeHtml(link.text || link.url)}</a>`).join('');
      return `<section>${heading}${body}${images}${links}</section>`;
    }).join('');
    const morePhotos = wine.images?.slice(1).map(src => `<img class="official-wine-image" src="${escapeHtml(src)}" alt="${escapeHtml(wine.en)}" loading="lazy">`).join('') || '';
    const officialLink = wine.url ? `<a href="${escapeHtml(wine.url)}">Official Wine Information ↗</a>` : '';

    const notesHeading = notes.length || !detail.closest('.edition-3') ? '<h2>ABOUT THIS WINE</h2>' : '';
    detail.innerHTML = `
      ${photo}
      <div class="detail-copy">
        ${backLink}${title}
        <div class="facts">
          <dl>${wineFacts}</dl>
          <div class="official-wine-sections">${sourceSections || `<section>${notesHeading}${paragraphs}</section>`}${morePhotos}${officialLink}</div>
        </div>
      </div>`;
  }
}

observeMotion();
motionQuery.addEventListener('change', () => observeMotion());

if (editionMotion && !CSS.supports('animation-timeline: view()')) {
  const main = document.querySelector('main');
  const updateScrollProgress = () => {
    if (motionQuery.matches) return;

    const { scrollTop, scrollHeight, clientHeight } = document.scrollingElement;
    const range = Math.max(240, scrollHeight - clientHeight);
    main.style.setProperty('--edition-scroll-progress', Math.max(0, Math.min(1, scrollTop / range)));
  };

  addEventListener('scroll', updateScrollProgress, { passive: true });
  addEventListener('resize', updateScrollProgress);
  addEventListener('pageshow', updateScrollProgress);
  motionQuery.addEventListener('change', updateScrollProgress);
  updateScrollProgress();
}

const specialty = document.querySelector('.specialty-main');

if (specialty && revealObserver) {
  const pairs = [
    [...specialty.querySelectorAll('.specialty-selection-heading, .specialty-harvest')],
    [...specialty.querySelectorAll('.specialty-care-heading, .specialty-cellar')]
  ];
  const inView = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) inView.delete(entry.target);
      else if (entry.intersectionRatio >= .08) inView.add(entry.target);
    }

    for (const pair of pairs) {
      const visible = pair.some(target => inView.has(target));
      for (const target of pair) target.classList.toggle('is-visible', visible);
    }
  }, { threshold: [0, .08] });

  const observePairs = () => {
    observer.disconnect();
    inView.clear();
    for (const target of pairs.flat()) {
      target.classList.toggle('scroll-reveal', !motionQuery.matches);
      target.classList.remove('is-visible');
    }
    if (!motionQuery.matches) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!motionQuery.matches) {
          for (const target of pairs.flat()) observer.observe(target);
        }
      }));
    }
  };
  observePairs();
  motionQuery.addEventListener('change', observePairs);
}

if (specialty && !CSS.supports('animation-timeline: scroll(root block)')) {
  const updateScrollProgress = () => {
    if (motionQuery.matches) return;

    const { scrollTop, scrollHeight, clientHeight } = document.scrollingElement;
    const range = Math.max(180, scrollHeight - clientHeight);
    specialty.style.setProperty('--specialty-scroll-progress', Math.max(0, Math.min(1, scrollTop / range)));
  };

  addEventListener('scroll', updateScrollProgress, { passive: true });
  addEventListener('resize', updateScrollProgress);
  addEventListener('pageshow', updateScrollProgress);
  motionQuery.addEventListener('change', updateScrollProgress);
  updateScrollProgress();
}

const specialtyVideos = specialty?.querySelectorAll('video.specialty-photo');

if (specialtyVideos?.length && revealObserver) {
  const inView = new Set();
  const visibleRatio = .35;

  function syncSpecialtyVideo(video) {
    if (inView.has(video) && !document.hidden && !motionQuery.matches && !video.ended) {
      if (video.paused) video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  const videoObserver = new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio >= visibleRatio) {
        if (!inView.has(target) && target.ended) target.currentTime = 0;
        inView.add(target);
      } else {
        inView.delete(target);
      }
      syncSpecialtyVideo(target);
    }
  }, { threshold: visibleRatio });

  for (const video of specialtyVideos) videoObserver.observe(video);
  const syncAllSpecialtyVideos = () => specialtyVideos.forEach(syncSpecialtyVideo);
  document.addEventListener('visibilitychange', syncAllSpecialtyVideos);
  motionQuery.addEventListener('change', syncAllSpecialtyVideos);
}

const heroHeader = document.querySelector('.edition-3.home .edition-header');

if (heroHeader && 'IntersectionObserver' in window) {
  const hero = document.querySelector('.amber-hero');
  const headerObserver = new IntersectionObserver(([entry]) => {
    heroHeader.toggleAttribute('data-over-hero', entry.isIntersecting);
  }, { rootMargin: '-48px 0px 0px' });
  headerObserver.observe(hero);
}

const slideshow = document.querySelector('.hero-slides');

if (slideshow) {
  const slides = Array.from(slideshow.querySelectorAll('.hero-slide'));
  const photos = slides.map(slide => Array.from(slide.querySelectorAll('img')));
  const interval = Number(slideshow.dataset.interval);
  let current = 0;
  let previous;
  let timer;
  let inView = !('IntersectionObserver' in window);

  function showNextSlide() {
    const next = (current + 1) % slides.length;
    if (!photos[next].every(photo => photo.complete && photo.naturalWidth)) return;

    previous?.classList.remove('is-previous');
    slides[current].classList.replace('is-active', 'is-previous');
    slides[current].setAttribute('aria-hidden', 'true');
    slides[next].classList.add('is-active');
    slides[next].removeAttribute('aria-hidden');
    previous = slides[current];
    current = next;
  }

  function syncSlideshow() {
    clearInterval(timer);
    if (inView && !document.hidden && !motionQuery.matches) {
      timer = setInterval(showNextSlide, interval);
    }
  }

  document.addEventListener('visibilitychange', syncSlideshow);
  motionQuery.addEventListener('change', syncSlideshow);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .1;
      syncSlideshow();
    }, { threshold: .1 }).observe(slideshow);
  }
  syncSlideshow();
}
