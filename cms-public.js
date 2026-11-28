function arrangeCuts() {
  const cards = [...document.querySelectorAll('#work .work-card')];
  const titles = {
    OXywuDyjg9g: ['Version 02', 'Alamein Africa Forum'],
    _FoRdQjcDhI: ['REEL 03', 'Vertical Edit — Reel 01'],
    '8zvXewkGieM': ['REEL 03', 'Vertical Edit — Reel 02'],
    Rt9TcO46Wmo: ['Recap 02 - Draft 01', 'GroHub — Event Recap'],
  };
  for (const film of document.querySelectorAll('#work .film')) {
    const player = film.querySelector('iframe[src]');
    const heading = film.querySelector('h3');
    if (!player || !heading) continue;
    const video = new URL(player.src);
    if (video.hostname !== 'www.youtube.com' || !video.pathname.startsWith('/embed/')) continue;
    const replacement = titles[video.pathname.split('/').pop()];
    if (replacement && heading.textContent.trim() === replacement[0]) {
      heading.textContent = replacement[1];
      player.title = replacement[1];
    }
  }

  for (const film of document.querySelectorAll('#work .portrait-gallery .film')) {
    const heading = film.querySelector('h3');
    if (!heading) continue;
    const badge = document.createElement('span');
    badge.textContent = 'Vertical';
    Object.assign(badge.style, {
      display: 'inline-block',
      marginInlineStart: '.6em',
      padding: '.15em .45em',
      border: '1px solid currentColor',
      borderRadius: '.25em',
      color: 'var(--gold, #d8b86e)',
      fontSize: '.65em',
      letterSpacing: '.04em',
      verticalAlign: 'middle',
    });
    heading.after(badge);
  }
  const section = title => cards.find(card => card.querySelector('.wc-title')?.textContent.trim() === title);
  const landscape = card => card?.querySelector('.film-gallery:not(.portrait-gallery) .films');
  const title = film => film.querySelector('h3')?.textContent.trim();
  const find = (card, name) => [...(card?.querySelectorAll('.film') ?? [])].find(film => title(film) === name);
  function collect(destination, source) {
    if (!destination || !source) return;
    for (const film of [...source.querySelectorAll('.film')]) {
      if (film.closest('.portrait-gallery')) {
        const player = film.querySelector('.film-player');
        if (player) {
          player.style.aspectRatio = '9 / 16';
          player.style.maxWidth = '15rem';
          player.style.marginInline = 'auto';
        }
      }
      destination.append(film);
    }
    if (source.matches('.portrait-gallery')) source.remove();
  }
  function mergeLocal(card) {
    collect(landscape(card), card?.querySelector('.portrait-gallery'));
  }

  const events = section('EVENTS & BRANDS');
  const education = section('EDUCATION');
  const podcasts = section('PODCASTS');
  const interviews = section('INTERVIEWS');
  const showreels = section('SHOWREELS');
  const reels = section('REELS & CREATIVE');
  mergeLocal(reels);
  const reelGrid = landscape(reels);
  collect(reelGrid, events?.querySelector('.portrait-gallery'));
  if (reels) {
    reels.querySelector('.wc-title').textContent = 'REELS';
    const musicFilms = [
      find(events, 'Ahmed Saad — Live Concert'),
      find(reels, 'Amr Diab × Hyde Park'),
      find(reels, 'Unscripted — Freestyle Dance'),
    ].filter(Boolean);
    if (musicFilms.length) {
      const music = document.createElement('div');
      music.className = 'work-card';
      music.innerHTML = '<span class="wc-label">Live music · Performance</span>' +
        '<div class="wc-num"></div><h3 class="wc-title">MUSIC &amp; CONCERTS</h3>' +
        '<details class="film-gallery"><summary>Explore 0 videos <span aria-hidden="true">＋</span></summary>' +
        '<div class="films"></div></details>';
      landscape(music).append(...musicFilms);
      (events || reels).after(music);
    }
  }
  const mamoura = find(education, 'Mamoura — 2026');
  if (mamoura) landscape(education)?.prepend(mamoura);
  const documentaries = section('FILMS & DOCUMENTARIES');
  const conversations = landscape(podcasts);
  if (conversations) {
    mergeLocal(podcasts);
    collect(conversations, landscape(interviews));
    collect(conversations, interviews?.querySelector('.portrait-gallery'));
    for (const source of [events, education]) {
      const film = find(source, 'The British School in Bahrain — Cinematic Interview');
      if (film) {
        conversations.append(film);
        break;
      }
    }
    const erth = find(documentaries, 'ERTH — Short Documentary Film Teaser');
    if (erth) conversations.append(erth);
    documentaries?.remove();
    if (interviews) interviews.remove();
    podcasts.querySelector('.wc-title').textContent = 'FILMS & LONG FORMAT';
    const description = podcasts.querySelector('.wc-copy') || podcasts.querySelector('p');
    if (description) description.textContent = 'Documentary films, podcasts and interviews.';
  }
  const highlights = landscape(events);
  const summit = find(education, 'World Schools Summit');
  if (summit && highlights) highlights.append(summit);
  if (highlights && showreels) {
    const studio = find(showreels, 'Studio Services Showreel — Mirror Production House');
    if (studio) {
      const eighth = highlights.querySelectorAll(':scope > .film')[7];
      highlights.insertBefore(studio, eighth || null);
    }
    showreels.remove();
  }

  for (const link of document.querySelectorAll('#work .film-link')) {
    const watch = new URL(link.href);
    if (watch.hostname !== 'www.youtube.com' || watch.pathname !== '/watch') continue;
    const timestamp = watch.searchParams.get('t')?.match(/^(\d+)s?$/);
    const player = link.closest('.film')?.querySelector('iframe');
    if (!timestamp || !player) continue;
    const embed = new URL(player.src);
    if (embed.hostname !== 'www.youtube.com' ||
        embed.pathname !== '/embed/' + watch.searchParams.get('v')) continue;
    embed.searchParams.set('start', timestamp[1]);
    player.src = embed.href;
  }

  const vimeoCovers = {
    '1186982350': '2198990426-6c14414cd03327da5a3243f318d02a6432fc4e96f6d1434a9e24b511ccf693b4',
    '1249368677': '2230679302-abd7700bf543d380c04348c036c7b00377ae0ef3649d50048ae3f978069437e4',
    '1236581291': '2213128875-7f196295393cebdd312675dd878c93b06d5b6e9b2eba60bcbcfa83da345cbef1',
    '1225288241': '2198989078-abcedd4f189d7686aa00e28687824694aec55524295dc41643e7348f96651463',
    '1181707417': '2145088906-48afa8ad395af5ae95e75f6fc8928b3f5d7a68225b5fb6b89972ef5b9c882966',
    '1236560362': '2213124670-24b3d6fa880878b892f6b620a7d80439a40a18599730725d0a12f27507986a31',
    '1249618878': '2230034273-eb06456eb9e6ad514aefa79ed8c368145bce6994beead470ff9d98277a1047f3',
    '1250324177': '2230932452-0c5d82dfd50b7bc6a9c0a70fc9cd44d143ae916cd54b5ad16724eafd02b3643f',
    '1171459950': '2130972531-a5b065ec4bc9c00b7b37f03f01529d315bb787f58ab817361a35e41f545bc255',
    '1098886781': '2033648352-5ab31b41948a4a4ef4738bcb1097e73e1e71cba6bb7fc107181bb6fd8c72580b',
    '1163021817': '2119049323-87f389fc6ee830a2d4cf9c6472f51881d28af9dfa9cdd525ff141af11addcbe8',
  };
  for (const card of document.querySelectorAll('#work .work-card')) {
    const frames = [];
    for (const player of card.querySelectorAll('.film-player iframe[src]')) {
      const video = new URL(player.src);
      const id = video.pathname.split('/').pop();
      let cover;
      if (video.hostname === 'player.vimeo.com') {
        if (id === '1236569316') cover = '/assets/coloring/erth-teaser-003.jpg';
        else if (vimeoCovers[id]) cover = 'https://i.vimeocdn.com/video/' + vimeoCovers[id] + '-d_640x360';
      } else if (video.hostname === 'www.youtube.com' && video.pathname.startsWith('/embed/')) {
        cover = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
      }
      if (cover && !frames.includes(cover)) frames.push(cover);
      if (frames.length === 3) break;
    }
    const previousArt = card.querySelector('.category-art');
    if (!frames.length) {
      previousArt?.remove();
      continue;
    }
    const artwork = previousArt || document.createElement('div');
    artwork.className = 'category-art';
    artwork.setAttribute('aria-hidden', 'true');
    artwork.style.gridTemplateColumns = 'repeat(' + frames.length + ', minmax(0, 1fr))';
    artwork.replaceChildren(...frames.map(src => {
      const image = document.createElement('img');
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.src = src;
      return image;
    }));
    if (!previousArt) card.prepend(artwork);
  }

  document.querySelectorAll('#work .work-card .wc-num').forEach((number, index) => {
    number.textContent = String(index + 1).padStart(2, '0');
  });

  for (const gallery of document.querySelectorAll('#work .film-gallery')) {
    const count = gallery.querySelectorAll('.film').length;
    const summary = gallery.querySelector('summary');
    if (!summary) continue;
    for (const node of summary.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = node.textContent.replace(/\b\d+ (vertical )?videos?\b/,
          (_, vertical = '') => count + ' ' + vertical + (count === 1 ? 'video' : 'videos'));
      }
    }
  }
}

(() => {
  arrangeCuts();
  document.querySelectorAll('.film-link').forEach(link => link.remove());
  if (document.currentScript.dataset.mode === 'preview') {
    window.addEventListener('message', event => {
      if (event.origin !== location.origin || event.source !== window.parent || event.data?.type !== 'joo-focus') return;
      const target = [...document.querySelectorAll('[data-cms-select]')].find(el => el.dataset.cmsSelect === event.data.id);
      if (!target) return;
      for (let el = target.parentElement; el; el = el.parentElement) {
        if (el.tagName === 'DETAILS') el.open = true;
      }
      document.querySelector('.cms-selected')?.classList.remove('cms-selected');
      target.classList.add('cms-selected');
      target.scrollIntoView({block: 'center', behavior: 'smooth'});
    });
    document.addEventListener('click', event => {
      if (event.target.closest('.grade-swipe, .portfolio-choice')) return;
      const target = event.target.closest('[data-cms-select]');
      if (event.target.closest('a')) event.preventDefault();
      if (target) parent.postMessage({type: 'joo-select', id: target.dataset.cmsSelect}, location.origin);
    });
    return;
  }
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const path = location.pathname;
  const send = event => fetch('/api/cms?action=event', {
    method: 'POST', credentials: 'omit', keepalive: true,
    headers: {'Content-Type': 'application/json', 'X-Joo-CMS': '1'},
    body: JSON.stringify({path, event}),
  }).catch(() => {});
  send('view');
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const url = new URL(link.href);
    if (link.classList.contains('film-link')) send('video');
    else if (url.protocol === 'mailto:') send('email');
    else if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com') send('whatsapp');
    else if (url.hostname === 'www.instagram.com' || url.hostname === 'instagram.com') send('instagram');
  });
})();
