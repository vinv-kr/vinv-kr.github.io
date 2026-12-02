(() => {
  const events = [
    {
      id: 'anniversary-2026',
      title: 'Vin V 10th Anniversary',
      date: '2026-11-08',
      venue: 'Vin V Warehouse',
      featured: true,
      summary: 'A gathering at the Vin V warehouse to look back on our first ten years.',
      description: 'We invited the people who have been part of Vin V’s journey to look back on the past ten years and share our gratitude.',
      descriptionKo: '그동안 뱅베와 함께해 주신 소중한 분들을 초대해 지난 10년을 돌아보고, 감사의 마음을 나누는 시간을 가졌습니다.',
      images: [
        { file: 'vinv-10th-anniversary-invitation.jpg', width: 1152, height: 1440, alt: 'Vin V 10th Anniversary envelope sealed with a blue wax stamp' },
      ],
      motion: [
        { file: 'vinv-10th-anniversary-bird.mp4', poster: 'vinv-10th-anniversary-bird.jpg', width: 720, height: 946, label: 'Vin V 10th Anniversary invitation film opening with a bird in flight' },
        { file: 'vinv-10th-anniversary-candles.mp4', poster: 'vinv-10th-anniversary-candles.jpg', width: 720, height: 946, label: 'The Vin V 10th Anniversary candles go out' },
      ],
      photos: [
        { file: 'vinv-10th-event-banner.jpg', width: 1120, height: 1401, alt: 'Vin V 10th Anniversary banner hanging in the wine warehouse' },
        { file: 'vinv-10th-event-invitations.jpg', width: 1120, height: 1401, alt: 'Anniversary invitations stacked at the venue' },
        { file: 'vinv-10th-event-wineglasses.jpg', width: 1120, height: 1401, alt: 'Tasting glasses lined up on a metal rack in the warehouse' }
      ],
      video: { file: 'vinv-10th-anniversary-reel.mp4', width: 720, height: 1280, label: 'Vin V’s 10th anniversary Instagram reel, edited for this recap' },
      links: [
        ['Vin V’s anniversary recap', 'https://www.instagram.com/vinv.kr/p/DfrJssEIT7l/']
      ]
    },
    {
      id: 'grand-tasting-2025',
      title: 'Vin V Grand Tasting 2025',
      date: '2025-03-29',
      venue: 'Alter, Mullae, Seoul',
      featured: true,
      summary: 'Two natural wine tasting sessions at Alter in Mullae.',
      description: 'Vin V held its natural wine Grand Tasting at Alter in Mullae. The tasting ran in two sessions, from 11:30 to 14:30 and from 15:00 to 18:00.',
      recap: 'The event took place at 6 Gyeongin-ro 74-gil, Yeongdeungpo-gu. Food was available from the participating booths.',
      descriptionKo: '서울 문래 얼터에서 뱅베 그랜드 테이스팅이 열렸습니다. 1부는 11시 30분부터 14시 30분까지, 2부는 15시부터 18시까지 진행됐으며, 참여 부스에서 음식도 즐길 수 있었습니다.',
      thumbnail: { file: 'vinv-grand-tasting-2025.jpg', width: 960, height: 540, alt: 'Vin V Grand Tasting 2025 poster shown on an outdoor banner' },
      images: [
        { file: 'vinv-grand-tasting-2025-poster.jpg', width: 1440, height: 1759, alt: 'Official Vin V Grand Tasting 2025 poster for March 29 at Alter' }
      ],
      photos: [
        { file: 'vinv-grand-tasting-table.jpg', width: 720, height: 1280, alt: 'Food and drinks shared at the Grand Tasting, from the Vin V Instagram highlight' },
        { file: 'vinv-grand-tasting-wines.jpg', width: 720, height: 1280, alt: 'Two bottles from the Grand Tasting Instagram highlight' }
      ],
      links: [
        ['Official poster on Instagram', 'https://www.instagram.com/vinv.kr/p/DGShXp2JJKU/'],
        ['Grand Tasting Instagram highlight', 'https://www.instagram.com/stories/highlights/18051043373251249/'],
        ['Event archive', 'https://event-us.kr/vinv/event/99837']
      ]
    },
    {
      id: 'summer-tasting-2026',
      title: 'Vin V × Wendy’s Bottle Summer Tasting',
      date: '2026-07-30',
      venue: 'Wendy’s Bottle, Yeonnam, Seoul',
      summary: 'Fifteen summer pours, from chilled beer to sparkling wines and lighter reds.',
      description: 'Vin V and Wendy’s Bottle held an evening tasting of 15 wines and beers from 19:30 to 21:00 at 103 Donggyo-ro 51-gil.',
      recap: 'The tasting began with chilled beer and moved through sparkling wines, bright whites and lighter reds. Each pour was 25 ml.',
      descriptionKo: '연남동 웬디스 보틀에서 여름에 어울리는 맥주와 와인 15종을 맛봤습니다. 차갑게 식힌 맥주로 시작해 스파클링, 화이트, 가벼운 레드로 이어졌습니다.',
      images: [
        { file: 'vinv-summer-tasting-2026.jpg', width: 1152, height: 1440, alt: 'Summer tasting poster with a list of 15 wines and beers' }
      ],
      photos: [
        { file: 'vinv-summer-tasting-recap.jpg', width: 1080, height: 1350, alt: 'Vin V’s summer tasting recap with bottles on ice' },
        { file: 'vinv-summer-tasting-venue.jpg', width: 1080, height: 1350, alt: 'Bottles laid out for the tasting at Wendy’s Bottle' }
      ],
      links: [
        ['Tasting announcement and selection on Instagram', 'https://www.instagram.com/vinv.kr/p/Dazs4uhEyUY/'],
        ['Event recap on Instagram', 'https://www.instagram.com/vinv.kr/p/DbnMWLnkzbX/']
      ]
    },
    {
      id: 'gs25-drop-2026',
      title: 'Vin V Drop × GS25 Wine 25+',
      date: '2026-10',
      category: 'partnerships',
      description: 'Vin V partnered with GS25 Wine 25+ to present a three-wine selection over five days.',
      descriptionKo: '뱅베와 GS25 와인25플러스가 함께 고른 와인 세 종을 닷새 동안 소개했습니다.',
      images: [
        { file: 'vinv-gs25-drop-2026.jpg', width: 1152, height: 1440, alt: 'Vin V Drop artwork showing three wine bottles for GS25 Wine 25+' }
      ],
      links: [['Vin V’s collaboration post', 'https://www.instagram.com/vinv.kr/p/DeGAqOqE5GH/']]
    },
    {
      id: 'autumn-tasting-2026',
      title: 'Book, Music &amp; Wine · Volume 01',
      date: '2026-10-23',
      venue: 'Wendy’s Bottle',
      summary: 'Fifteen autumn wines selected around books and music.',
      description: 'Vin V and Wendy’s Bottle poured 15 wines selected for autumn and for the producers’ connections to music. The tasting ran from 19:30 to 21:00.',
      recap: 'The lineup included Les Valseuses, François Blanchard, Louis Terral, Les Vignes de Babass and Patrick Bouju. Guests received a copy of Listening to Cohen by Go Young-beom and Choi Young-jin.',
      descriptionKo: '웬디스 보틀에서 음악과 인연이 있는 생산자들의 와인 15종을 맛봤습니다. 참가자에게는 고영범·최영진의 『코헨을 듣는 시간』을 한 권씩 선물했습니다.',
      thumbnail: { file: 'vinv-autumn-tasting-mockup.jpg', width: 1080, height: 1350, alt: 'Book, Music &amp; Wine poster shown in a warmly lit room' },
      images: [
        { file: 'vinv-autumn-tasting-2026.jpg', width: 1152, height: 1440, alt: 'Book, Music &amp; Wine Volume 01 poster for the October 23 tasting at Wendy’s Bottle' }
      ],
      photos: [
        { file: 'vinv-autumn-tasting-recap.jpg', width: 1080, height: 1350, alt: 'Vin V’s Instagram photo recap of Book, Music &amp; Wine' },
        { file: 'vinv-autumn-tasting-books.jpg', width: 1080, height: 1350, alt: 'The books and bottles on display at Wendy’s Bottle' }
      ],
      links: [
        ['Tasting announcement on Instagram', 'https://www.instagram.com/vinv.kr/p/DefuoSutl6S/'],
        ['Event recap on Instagram', 'https://www.instagram.com/vinv.kr/p/De_mBJOmVV2/']
      ]
    },
    {
      id: 'scratch-sale-2026',
      title: 'Vin V Scratch Sale',
      date: '2026-07-10',
      endDate: '2026-07-11',
      venue: 'Lavigne, Yeoksam',
      summary: 'A two-day sale of wines with label or cork imperfections, with tastings on site.',
      description: 'A two-day sale at Lavigne in Yeoksam featuring wines with label or cork imperfections.',
      recap: 'The sale ran on Friday from 11:00 to 20:00 and Saturday from 11:00 to 17:00. Each day featured a slightly different selection, with wines available to taste on site.',
      descriptionKo: '라빈 역삼점에서 라벨이나 코르크에 작은 흠이 있는 와인을 이틀간 선보였습니다. 금요일과 토요일의 판매 목록은 조금씩 달랐고, 현장에서 일부 와인을 시음할 수 있었습니다.',
      thumbnail: { file: 'vinv-scratch-sale-display.jpg', width: 1080, height: 1350, alt: 'Vin V Scratch Sale poster on a stand outside' },
      images: [
        { file: 'vinv-scratch-sale-2026.jpg', width: 1152, height: 1440, alt: 'Pink and gray Vin V Scratch Sale poster for July 10 and 11' }
      ],
      photos: [
        { file: 'vinv-scratch-sale-display.jpg', width: 1080, height: 1350, alt: 'Scratch Sale poster display from the Vin V announcement' }
      ],
      links: [['Sale announcement on Instagram', 'https://www.instagram.com/vinv.kr/p/DaPpXNSEzRq/']]
    },
    {
      id: 'hippy-flat-tasting-2026',
      title: 'Vin V × Hippy.Flat Spring Wine Tasting',
      date: '2026-05-21',
      venue: 'Hippy.Flat',
      summary: 'Fifteen spring wines at Hippy.Flat, from fresh pét-nats to fuller reds.',
      description: 'The spring tasting at Hippy.Flat ran from 19:00 to 20:30 and featured 15 wines, from fresh pét-nats and light, juicy wines to fuller reds.',
      recap: 'Guests tasted the wines together and shared their preferences. The event list includes 2Naturkinder, Patrick Bouju and La Paonnerie.',
      descriptionKo: '히피플랫에서 뱅베가 고른 봄 와인 15종을 맛봤습니다. 상큼한 펫낫부터 깊이 있는 레드까지, 참가자들이 각자의 취향을 나누는 자리였습니다.',
      images: [
        { file: 'vinv-hippy-flat-tasting-2026.jpg', width: 1152, height: 1440, alt: 'Vin V and Hippy.Flat spring wine tasting poster for May 21' },
        { file: 'vinv-hippy-flat-wine-list-2026.jpg', width: 1152, height: 1440, alt: 'The 15-wine selection for the Hippy.Flat tasting' }
      ],
      photos: [
        { file: 'vinv-hippy-flat-tasting-venue.jpg', width: 1080, height: 1350, alt: 'The Hippy.Flat tasting table with Vin V bottles and flowers' },
        { file: 'vinv-hippy-flat-pouring.jpg', width: 1080, height: 1350, alt: 'Wine being poured during the Hippy.Flat tasting' }
      ],
      links: [['Event recap on Instagram', 'https://www.instagram.com/vinv.kr/p/DY1hbkqkzcp/']]
    },
    {
      id: 'sommelier-competition-2025',
      title: 'Korea Hotel &amp; Restaurant Sommelier Competition',
      date: '2025-06-25',
      category: 'sponsorship',
      description: 'Vin V was a main sponsor of the third edition. The natural wine award included an opportunity to become a Vin V ambassador.',
      descriptionKo: '뱅베는 제3회 코리아 호텔 &amp; 레스토랑 소믈리에 대회의 메인 후원사로 참여했습니다. 내추럴 와인 부문 수상자에게는 뱅베 앰배서더 활동 기회가 주어졌습니다.',
      images: [
        { file: 'vinv-sommelier-sponsorship-2025.png', width: 359, height: 491, alt: 'Monochrome competition artwork with Vin V among the sponsors' }
      ],
      links: [
        ['Sponsorship coverage', 'https://www.wine21.com/11_news/news_view.html?Idx=20547'],
        ['Competition announcement', 'https://www.wine21.com/11_news/news_view.html?Idx=20504']
      ]
    },
    {
      id: 'lazy-night-2023',
      title: 'Vin V × Lazy Night',
      date: '2023-04',
      category: 'partnerships',
      description: 'Vin V and Lazy Night worked with artists on a collection of wine glasses, dessert plates and placemats.',
      descriptionKo: '뱅베와 레이지나잇은 작가들과 함께 와인 잔, 디저트 접시, 테이블 매트로 구성된 컬렉션을 선보였습니다.',
      images: [
        { file: 'vinv-lazy-night-2023.jpg', width: 720, height: 490, alt: 'Wine and tableware from the Lazy Night collaboration' }
      ],
      links: [['Collaboration coverage', 'https://mobile.newsis.com/view/NISX20230411_0002261531']]
    },
    {
      id: 'segye-wine-feature-2026',
      title: 'Segye Ilbo · A Spotlight on Gut Oggau',
      date: '2026-05-28',
      category: 'press',
      description: 'In a feature on the 2026 Dongdaemun Wine Fair, Segye Ilbo highlighted Austrian natural wines from Gut Oggau and published photography supplied by Vin V.',
      descriptionKo: '세계일보는 2026 동대문 와인 페어 기사에서 오스트리아의 구트 오가우를 소개했습니다. 기사에는 뱅베가 제공한 사진이 실렸습니다.',
      images: [
        { file: 'vinv-segye-gut-oggau-2026.jpg', width: 1000, height: 1500, alt: 'A Vin V staff member opens a bottle behind a selection of Gut Oggau wines' }
      ],
      links: [['Read the Segye Ilbo feature', 'https://v.daum.net/v/20260528090625176']]
    },
    {
      id: 'longblack-interview',
      title: 'Longblack · From Kalguksu to Natural Wine',
      date: '2022-03-21',
      category: 'press',
      description: 'Longblack spoke with Vin V founder Kim Eun-seong about growing up around Veteran Kalguksu and how he went on to import natural wine.',
      descriptionKo: '롱블랙은 김은성 대표와 베테랑칼국수에서 보낸 어린 시절부터 내추럴 와인 수입을 시작한 이야기까지 나눴습니다.',
      images: [
        { file: 'vinv-longblack-interview.jpg', width: 1152, height: 864, alt: 'Vin V founder Kim Eun-seong tasting wine in the Longblack interview' }
      ],
      links: [['Read the Longblack interview', 'https://longblack.co/note/219']]
    }
  ];

  const image = ({ file, width, height, alt }, loading) =>
    `<img src="media/${file}" width="${width}" height="${height}" alt="${alt}" loading="${loading}" decoding="async">`;
  const date = value => `<time datetime="${value}">${value.replaceAll('-', '.')}</time>`;
  const dates = event => date(event.date) + (event.endDate ? `–${date(event.endDate)}` : '');
  const metadata = event => `<div class="event-meta"><div class="event-dates">${dates(event)}</div>${event.venue ? `<span>${event.venue}</span>` : ''}</div>`;
  const featured = document.querySelector('[data-featured-events]');
  const list = document.querySelector('[data-events]');
  const detail = document.querySelector('[data-event]');

  function renderCards(cards, heading = 'h2') {
    return cards.map(event => `
      <section class="event-card" id="${event.id}" aria-labelledby="${event.id}-title">
        <a href="event.html?id=${event.id}" aria-labelledby="${event.id}-title">
          ${image(event.thumbnail ?? event.images[0], event.featured ? 'eager' : 'lazy')}
          <div class="event-card-caption">
            <${heading} id="${event.id}-title">${event.title}</${heading}>
            ${metadata(event)}
            <p>${event.summary || event.description}</p>
          </div>
        </a>
      </section>`).join('');
  }

  if (list) {
    featured.innerHTML = renderCards(events.filter(event => event.featured));
    list.innerHTML = renderCards(events.filter(event => !event.featured && !event.category));
    for (const group of document.querySelectorAll('[data-event-category]')) {
      group.innerHTML = renderCards(events.filter(event => event.category === group.dataset.eventCategory), 'h3');
    }
  }

  if (detail) {
    const id = new URLSearchParams(location.search).get('id');
    const event = events.find(item => item.id === id);
    if (!event) {
      detail.insertAdjacentHTML('beforeend', '<h1 class="events-title">Event not found</h1>');
      return;
    }

    detail.querySelector('a').href = `events.html#${event.id}`;
    const posters = `<div class="event-photos">
      ${event.images.map((photo, index) => `<figure${photo.height > photo.width ? ' class="event-photo--portrait"' : ''}>${image(photo, index === 0 ? 'eager' : 'lazy')}</figure>`).join('')}
    </div>`;
    const artwork = event.motion ? `<div class="event-feature-media">
      ${posters}
      <div class="event-motion-stack">
        ${event.motion.map(({ file, poster, width, height, label }) =>
          `<video class="event-video" src="media/${file}" poster="media/${poster}" width="${width}" height="${height}" aria-label="${label}" controls muted playsinline preload="metadata"></video>`).join('')}
      </div>
    </div>` : posters;

    detail.insertAdjacentHTML('beforeend', `
      <article class="event-detail" id="${event.id}" aria-labelledby="event-title">
        <header class="event-detail-intro">
          <h1 class="events-title" id="event-title">${event.title}</h1>
          <div class="event-detail-copy">
            ${metadata(event)}
            <p>${event.description}</p>
            ${event.recap ? `<p>${event.recap}</p>` : ''}
            <p class="event-copy-ko" lang="ko">${event.descriptionKo}</p>
            ${event.links ? `<div class="event-links">${event.links.map(([label, url]) =>
              `<a class="events-text-link" href="${url}">${label} <span aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
          </div>
        </header>
        ${artwork}
        ${event.photos ? `<section class="events-section">
          <h2>${event.id === 'scratch-sale-2026' ? 'Sale Artwork' : 'From the Event'}</h2>
          <div class="event-photos">
            ${event.photos.map(photo => `<figure>${image(photo, 'lazy')}</figure>`).join('')}
          </div>
        </section>` : ''}
        ${event.video ? `<section class="events-section">
          <h2>Event Film</h2>
          <video class="event-video" src="media/${event.video.file}" width="${event.video.width}" height="${event.video.height}" aria-label="${event.video.label}" controls playsinline preload="metadata"></video>
        </section>` : ''}
      </article>`);
    document.title = `${detail.querySelector('h1').textContent} · Vin V`;
    document.querySelector('meta[name="description"]').content = event.description;

    const motionVideos = detail.querySelectorAll('.event-motion-stack video');
    if (motionVideos.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          for (const { target, intersectionRatio } of entries) {
            if (intersectionRatio < .25) continue;
            observer.unobserve(target);
            if (!target.currentTime) target.play().catch(() => {});
          }
        }, { threshold: .25 });
        motionVideos.forEach(video => observer.observe(video));
      } else {
        motionVideos.forEach(video => { video.autoplay = true; });
      }
    }
  }
})();
