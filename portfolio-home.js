(() => {
  'use strict';
  const data = window.HOME_PORTFOLIO;
  const gallery = document.querySelector('#home-gallery');
  if (!data || !gallery) return;
  const track = document.querySelector('#gallery-track');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  const storageKey = 'czr-gallery-v3';
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}'); } catch { /* Storage is optional. */ }
  if (!saved || typeof saved !== 'object') saved = {};
  const defaultWorks = data.categories.filter(item => item.id !== 'all')
    .flatMap(item => data.works.filter(work => work.category === item.id));
  let shuffledIds = null;
  let category = 'all';
  let view = 'reel';
  let selected = data.works[0].id;
  let drag = null;
  let suppressClickUntil = 0;
  let dragFrame = 0;
  let profileTrigger = null;
  let profileClosing = false;
  const profile = document.querySelector('#profile-dialog');
  const reelControls = document.querySelector('.reel-bottom');
  const playbackButton = document.querySelector('#reel-playback');
  const reelDelay = 3000;
  let playbackPaused = saved.playbackPaused === true;
  let reelTimer = 0;
  let reelInView = false;
  let hoveredCover = null;
  let lastCoverPointer = null;

  function visibleWorks() {
    const works = defaultWorks.filter(work => category === 'all' || work.category === category);
    if (!shuffledIds) return works;
    const byId = new Map(works.map(work => [work.id, work]));
    return shuffledIds.map(id => byId.get(id)).filter(Boolean);
  }

  function readAddress() {
    const url = new URL(location.href);
    const params = url.searchParams;
    const requested = params.get('category');
    const nextCategory = data.categories.some(item => item.id === requested) ? requested : 'all';
    if (nextCategory !== category) shuffledIds = null;
    category = nextCategory;
    view = params.get('view') === 'grid' ? 'grid' : 'reel';
    selected = params.get('item') || visibleWorks()[0].id;
    if (!visibleWorks().some(work => work.id === selected)) selected = visibleWorks()[0].id;
    const staleCategory = params.has('category') && params.get('category') !== category;
    const staleItem = params.has('item') && params.get('item') !== selected;
    if (staleCategory) params.set('category', category);
    if (staleItem) params.set('item', selected);
    if (staleCategory || staleItem) history.replaceState(history.state, '', url);
  }

  function persist(updateAddress = true) {
    saved = { playbackPaused, scrollY: window.scrollY };
    try { sessionStorage.setItem(storageKey, JSON.stringify(saved)); } catch { /* Browsing remains available. */ }
    if (!updateAddress) return;
    const url = new URL(location.href);
    url.searchParams.set('category', category);
    url.searchParams.set('view', view);
    url.searchParams.set('item', selected);
    history.replaceState(history.state, '', url);
  }

  document.querySelector('.home-filters').innerHTML = data.categories.map(item => {
    const count = data.works.filter(work => !work.empty && (item.id === 'all' || work.category === item.id)).length;
    return `<button type="button" data-gallery-filter="${item.id}" aria-pressed="false">${item.label}<span>${count}</span></button>`;
  }).join('');

  track.innerHTML = data.works.map(work => `<article class="gallery-card${work.src ? ' has-image' : ''}" data-work="${work.id}" style="--slot-ratio:${work.ratio}">
    <button class="gallery-card-button" type="button" aria-label="${work.empty ? '查看待补充占位' : `查看${work.title}`}">
      <span class="gallery-card-title">${work.title}</span>
      <span class="work-slot" role="img" aria-label="${work.alt}">${work.src ? `<img src="${work.src}" alt="" loading="lazy" decoding="async" fetchpriority="low" draggable="false">` : `<span class="slot-tag">${work.tag}</span><span class="slot-frame" aria-hidden="true"></span><span class="slot-purpose">${work.purpose}</span><span class="slot-note">图片占位 · 后续替换</span>`}<span class="card-open-label" aria-hidden="true">${work.empty ? '待补充' : '查看案例'}</span></span>
      <span class="gallery-card-meta">${work.subtitle}</span>
    </button>
  </article>`).join('');

  function positionCards(fraction = 0) {
    const works = visibleWorks();
    const index = works.findIndex(work => work.id === selected);
    const compact = gallery.clientWidth < 700;
    const cardWidth = Math.min(compact ? gallery.clientWidth * .78 : gallery.clientWidth * .44, 640);
    const step = cardWidth * (compact ? .83 : .87);
    gallery.style.setProperty('--reel-width', `${cardWidth}px`);
    track.querySelectorAll('.gallery-card').forEach(card => {
      const position = works.findIndex(work => work.id === card.dataset.work);
      const active = position === index;
      card.hidden = position < 0;
      card.classList.toggle('is-active', active);
      if (position < 0) return;
      card.style.order = position;
      const button = card.querySelector('button');
      button.tabIndex = view === 'grid' || active ? 0 : -1;
      button.setAttribute('aria-label', works[position].empty ? `${works[position].title}，暂无案例` : `查看${works[position].title}`);
      if (view === 'grid') {
        card.style.transform = '';
        card.style.zIndex = '';
        card.style.opacity = '';
        card.style.pointerEvents = '';
        return;
      }
      const cover = card.querySelector('.work-slot img');
      if (cover && (active || position === (index + 1) % works.length)) {
        cover.fetchPriority = active ? 'auto' : 'low';
        cover.loading = 'eager';
      }
      const offset = position - index + fraction;
      const distance = Math.abs(offset);
      const depth = Math.min(distance, 3);
      const tilt = Math.max(-38, Math.min(38, -offset * 32));
      const scale = Math.max(.57, 1 - depth * .17);
      card.style.transform = `translateX(calc(-50% + ${offset * step}px)) translateZ(${-depth * 90}px) rotateY(${tilt}deg) scale(${scale})`;
      card.style.zIndex = String(100 - Math.round(distance * 10));
      card.style.opacity = distance > 2.8 ? '0' : '1';
      card.style.pointerEvents = distance > 2.8 ? 'none' : '';
      card.style.setProperty('--card-depth', Math.min(1, distance).toFixed(2));
    });
  }

  function render(animate = false, announce = true) {
    const previous = new Map();
    if (animate && !reduced.matches) track.querySelectorAll('.gallery-card:not([hidden])').forEach(card => previous.set(card.dataset.work, card.getBoundingClientRect()));
    gallery.classList.toggle('is-reel', view === 'reel');
    gallery.classList.toggle('is-grid', view === 'grid');
    reelControls.hidden = view !== 'reel';
    document.querySelectorAll('[data-gallery-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.galleryFilter === category)));
    document.querySelectorAll('[data-gallery-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.galleryView === view)));
    positionCards();
    const works = visibleWorks();
    const index = works.findIndex(work => work.id === selected);
    document.querySelector('#reel-position').textContent = `${index + 1} / ${works.length} · ${data.categories.find(item => item.id === works[index].category).label}`;
    document.querySelector('#reel-previous').disabled = works.length < 2;
    document.querySelector('#reel-next').disabled = works.length < 2;
    playbackButton.hidden = view !== 'reel';
    playbackButton.disabled = works.length < 2 || reduced.matches;
    playbackButton.textContent = playbackPaused || reduced.matches ? '自动播放' : '暂停播放';
    if (announce) document.querySelector('#gallery-status').textContent = `${data.categories.find(item => item.id === category).label}，当前为${works[index].title}。`;
    syncReelPlayback();
    if (animate && !reduced.matches) track.querySelectorAll('.gallery-card:not([hidden])').forEach(card => {
      const from = previous.get(card.dataset.work);
      const to = card.getBoundingClientRect();
      if (from && to.width && to.height) card.animate([
        { translate: `${from.left - to.left}px ${from.top - to.top}px`, scale: `${from.width / to.width} ${from.height / to.height}`, opacity: .6 },
        { translate: '0 0', scale: '1 1', opacity: 1 }
      ], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
      else card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 });
    });
  }

  function selectWork(id, automatic = false) {
    selected = id;
    render(false, !automatic);
    if (!automatic) persist();
  }

  function step(direction, automatic = false) {
    const works = visibleWorks();
    if (works.length < 2) return;
    const index = works.findIndex(work => work.id === selected) + direction;
    const wraps = index < 0 || index >= works.length;
    if (wraps) gallery.classList.add('is-wrapping');
    selectWork(works[(index + works.length) % works.length].id, automatic);
    if (wraps) {
      void track.offsetWidth;
      gallery.classList.remove('is-wrapping');
      if (!reduced.matches) track.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
    }
  }

  function canPlayReel() {
    return view === 'reel' && !playbackPaused && !reduced.matches && reelInView && !document.hidden &&
      !drag && !hoveredCover && !gallery.matches(':focus-visible') && !gallery.querySelector(':focus-visible') &&
      !reelControls.querySelector(':focus-visible') &&
      !document.body.classList.contains('case-view') && !document.querySelector('dialog[open]') && visibleWorks().length > 1;
  }

  function syncReelPlayback() {
    clearTimeout(reelTimer);
    if (!canPlayReel()) return;
    reelTimer = setTimeout(() => {
      if (canPlayReel()) step(1, true);
    }, reelDelay);
  }

  new IntersectionObserver(([entry]) => {
    reelInView = entry.isIntersecting && entry.intersectionRatio >= .35;
    syncReelPlayback();
  }, { threshold: .35 }).observe(gallery);
  function setHoveredCover(cover) {
    if (hoveredCover === cover) return;
    hoveredCover = cover;
    syncReelPlayback();
  }

  // A stationary cursor can end up over a cover as the page scrolls underneath it.
  // Only a real mouse movement onto the artwork should stop the playback.
  gallery.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || view !== 'reel' || drag) return;
    const point = [event.clientX, event.clientY];
    if (lastCoverPointer && point.every((value, index) => value === lastCoverPointer[index])) return;
    lastCoverPointer = point;
    if (event.movementX === 0 && event.movementY === 0) return;
    setHoveredCover(event.target.closest('.work-slot'));
  });
  gallery.addEventListener('pointerout', event => {
    if (hoveredCover && !hoveredCover.contains(event.relatedTarget)) setHoveredCover(null);
  });
  gallery.addEventListener('pointerleave', () => { lastCoverPointer = null; setHoveredCover(null); });
  window.addEventListener('scroll', () => setHoveredCover(null), { passive: true });
  for (const target of [gallery, reelControls]) {
    target.addEventListener('focusin', syncReelPlayback);
    target.addEventListener('focusout', () => queueMicrotask(syncReelPlayback));
  }
  playbackButton.addEventListener('click', () => {
    playbackPaused = !playbackPaused;
    hoveredCover = null;
    persist(false);
    render();
  });
  reduced.addEventListener('change', () => render(false, false));
  document.addEventListener('visibilitychange', syncReelPlayback);
  window.addEventListener('pageshow', syncReelPlayback);

  document.querySelector('.home-filters').addEventListener('click', event => {
    const button = event.target.closest('[data-gallery-filter]');
    if (!button) return;
    category = button.dataset.galleryFilter;
    shuffledIds = null;
    selected = visibleWorks()[0].id;
    render(true);
    persist();
  });
  document.querySelectorAll('[data-gallery-view]').forEach(button => button.addEventListener('click', () => {
    view = button.dataset.galleryView;
    render(true);
    persist();
  }));
  document.querySelector('#shuffle-gallery').addEventListener('click', () => {
    const ids = visibleWorks().map(work => work.id);
    for (let index = ids.length - 1; index > 0; index--) {
      const random = Math.floor(Math.random() * (index + 1));
      [ids[index], ids[random]] = [ids[random], ids[index]];
    }
    if (ids.length < 2) return;
    if (ids.every((id, index) => id === visibleWorks()[index].id)) ids.push(ids.shift());
    shuffledIds = ids;
    selected = ids[0];
    render(true);
  });
  track.addEventListener('click', event => {
    if (performance.now() < suppressClickUntil) return;
    const card = event.target.closest('[data-work]');
    if (!card) return;
    const work = data.works.find(item => item.id === card.dataset.work);
    if (selected !== work.id) selectWork(work.id);
    else persist();
    if (work.empty) {
      document.querySelector('#gallery-status').textContent = `${work.title}，案例内容待补充。`;
      return;
    }
    openProject(work.project, card.querySelector('button'), work.chapter);
  });
  document.querySelector('#reel-previous').addEventListener('click', () => step(-1));
  document.querySelector('#reel-next').addEventListener('click', () => step(1));
  gallery.addEventListener('keydown', event => {
    if (view !== 'reel' || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
    if (event.target.closest('.gallery-card-button')) {
      track.querySelector('.is-active .gallery-card-button')?.focus({ preventScroll: true });
    }
  });

  gallery.addEventListener('pointerdown', event => {
    if (view !== 'reel' || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, offset: 0, active: false };
  });
  gallery.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) {
      const card = event.target.closest?.('[data-work]');
      const pen = card && ['pen-gen1', 'pen-gen2'].includes(card.dataset.work) ? card.querySelector('.work-slot') : null;
      gallery.querySelectorAll('[data-work^="pen-gen"] .work-slot').forEach(slot => {
        if (slot !== pen) { slot.style.removeProperty('--pen-rotate-y'); slot.style.removeProperty('--pen-rotate-x'); slot.style.removeProperty('--pen-shift'); }
      });
      if (pen && event.pointerType === 'mouse' && !reduced.matches) {
        const box = pen.getBoundingClientRect();
        const x = Math.max(-.5, Math.min(.5, (event.clientX - box.left) / box.width - .5));
        const y = Math.max(-.5, Math.min(.5, (event.clientY - box.top) / box.height - .5));
        pen.style.setProperty('--pen-rotate-y', `${(x * 12).toFixed(2)}deg`);
        pen.style.setProperty('--pen-rotate-x', `${(-y * 7).toFixed(2)}deg`);
        pen.style.setProperty('--pen-shift', `${(x * 8).toFixed(2)}px`);
      }
      return;
    }
    const x = event.clientX - drag.x;
    const y = event.clientY - drag.y;
    if (!drag.active && Math.abs(y) > Math.abs(x) && Math.abs(y) > 6) {
      drag = null;
      if (gallery.hasPointerCapture(event.pointerId)) gallery.releasePointerCapture(event.pointerId);
      return;
    }
    if (!drag.active && Math.abs(x) > 10) {
      drag.active = true;
      if (event.pointerType !== 'mouse' && !gallery.hasPointerCapture(event.pointerId)) gallery.setPointerCapture(event.pointerId);
      gallery.classList.add('is-dragging');
    }
    if (!drag.active) return;
    event.preventDefault?.();
    drag.offset = x;
    if (!dragFrame) dragFrame = requestAnimationFrame(() => {
      dragFrame = 0;
      if (drag) positionCards(drag.offset / (parseFloat(gallery.style.getPropertyValue('--reel-width')) * (gallery.clientWidth < 700 ? .83 : .87)));
    });
  });
  function finishDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const finished = drag;
    drag = null;
    cancelAnimationFrame(dragFrame);
    dragFrame = 0;
    gallery.classList.remove('is-dragging');
    if (gallery.hasPointerCapture(event.pointerId)) gallery.releasePointerCapture(event.pointerId);
    if (finished.active) {
      suppressClickUntil = performance.now() + 300;
      const offset = event.clientX - finished.x;
      if (event.type !== 'pointercancel' && Math.abs(offset) > 35) {
        const works = visibleWorks();
        const current = works.findIndex(work => work.id === selected);
        const cardWidth = parseFloat(gallery.style.getPropertyValue('--reel-width'));
        const spacing = cardWidth * (gallery.clientWidth < 700 ? .83 : .87);
        const count = Math.max(1, Math.round(Math.abs(offset) / spacing));
        const target = works[Math.max(0, Math.min(works.length - 1, current + (offset > 0 ? -count : count)))];
        if (target && target.id !== selected) selectWork(target.id);
      }
      positionCards();
    }
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(name => gallery.addEventListener(name, finishDrag));
  gallery.addEventListener('dragstart', event => event.preventDefault());
  gallery.addEventListener('pointerdown', syncReelPlayback);
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    gallery.addEventListener(name, syncReelPlayback);
  }
  for (const name of ['pointerup', 'pointercancel']) {
    window.addEventListener(name, event => {
      if (!drag || drag.id !== event.pointerId) return;
      finishDrag(event);
      syncReelPlayback();
    });
  }
  gallery.addEventListener('pointerleave', () => gallery.querySelectorAll('[data-work^="pen-gen"] .work-slot').forEach(slot => {
    slot.style.removeProperty('--pen-rotate-y');
    slot.style.removeProperty('--pen-rotate-x');
    slot.style.removeProperty('--pen-shift');
  }));
  new ResizeObserver(() => positionCards()).observe(gallery);

  document.querySelector('.drawer-introduction').textContent = data.profile.introduction;
  const portrait = document.createElement('img');
  portrait.src = data.profile.heroPortrait.src;
  portrait.alt = data.profile.heroPortrait.alt;
  portrait.width = 922;
  portrait.height = 1152;
  document.querySelector('.portrait-photo').append(portrait);
  document.querySelector('.drawer-portrait-image').src = data.profile.portrait.src;
  document.querySelectorAll('.portrait-flower').forEach(flower => {
    flower.addEventListener('click', () => {
      flower.setAttribute('aria-pressed', String(flower.getAttribute('aria-pressed') === 'false'));
    });
  });
  const hero = document.querySelector('.home-intro');
  let heroPointerFrame = 0;
  function resetHeroPointer() {
    cancelAnimationFrame(heroPointerFrame);
    hero.style.setProperty('--hero-px', '0px');
    hero.style.setProperty('--hero-py', '0px');
    hero.style.setProperty('--hero-rx', '0deg');
    hero.style.setProperty('--hero-ry', '0deg');
  }
  hero.addEventListener('pointermove', event => {
    if (reduced.matches || coarse.matches || event.pointerType !== 'mouse' || event.buttons || document.querySelector('dialog[open]')) return;
    const box = hero.getBoundingClientRect();
    const x = Math.max(-.5, Math.min(.5, (event.clientX - box.left) / box.width - .5));
    const y = Math.max(-.5, Math.min(.5, (event.clientY - box.top) / box.height - .5));
    cancelAnimationFrame(heroPointerFrame);
    heroPointerFrame = requestAnimationFrame(() => {
      hero.style.setProperty('--hero-px', x * 42 + 'px');
      hero.style.setProperty('--hero-py', y * 29 + 'px');
      hero.style.setProperty('--hero-rx', y * -10 + 'deg');
      hero.style.setProperty('--hero-ry', x * 12 + 'deg');
    });
  }, { passive: true });
  hero.addEventListener('pointerleave', resetHeroPointer);
  reduced.addEventListener('change', resetHeroPointer);
  document.addEventListener('visibilitychange', () => { if (document.hidden) resetHeroPointer(); });

  const career = [...data.career].reverse();
  const timeline = document.querySelector('.career-timeline');
  let careerIndex = career.length - 1;
  let careerAnimation = null;
  let careerGesture = null;
  let careerClickSuppressedUntil = 0;
  const careerSection = timeline.parentElement;
  timeline.remove();
  const careerExplorer = document.createElement('div');
  careerExplorer.className = 'career-explorer';
  careerExplorer.innerHTML = `<div class="career-track" role="tablist" aria-label="职业生涯时间轴">
      <div class="career-line" aria-hidden="true"><i></i></div>
      ${career.map((job, index) => `<button type="button" role="tab" id="career-tab-${index}" aria-controls="career-detail" aria-selected="false" data-career-index="${index}"><span class="career-node" aria-hidden="true"></span><span class="career-year">${job.period.slice(0, 4)}</span><span class="career-node-role">${job.role}</span></button>`).join('')}
    </div>
    <div id="career-detail" class="career-detail" role="tabpanel" tabindex="0"><div class="career-detail-main"><p class="career-detail-period"></p><h4></h4><p class="career-detail-role"></p></div><img class="career-detail-flower" src="assets/home-flowers/lilac.png" alt="" width="64" height="64"></div>
    <div class="career-navigation"><button type="button" data-career-step="-1" aria-label="上一段职业经历">上一段</button><span class="career-position" aria-live="polite"></span><button type="button" data-career-step="1" aria-label="下一段职业经历">下一段</button></div>`;
  careerSection.append(careerExplorer);

  function selectCareer(index, focus = false) {
    const nextIndex = Math.max(0, Math.min(career.length - 1, index));
    const changed = nextIndex !== careerIndex;
    const direction = nextIndex > careerIndex ? 1 : -1;
    careerIndex = nextIndex;
    const job = career[careerIndex];
    careerExplorer.querySelectorAll('[data-career-index]').forEach((button, position) => {
      button.setAttribute('aria-selected', String(position === careerIndex));
      button.tabIndex = position === careerIndex ? 0 : -1;
      button.classList.toggle('is-completed', position < careerIndex);
    });
    careerExplorer.style.setProperty('--career-progress', `${careerIndex / (career.length - 1) * 100}%`);
    const panel = careerExplorer.querySelector('#career-detail');
    panel.setAttribute('aria-labelledby', `career-tab-${careerIndex}`);
    panel.querySelector('.career-detail-period').textContent = job.period;
    panel.querySelector('h4').textContent = job.company;
    panel.querySelector('.career-detail-role').textContent = job.role;
    const careerFlower = panel.querySelector('.career-detail-flower');
    if (careerFlower) careerFlower.src = 'assets/home-flowers/' + ['lilac.png', 'periwinkle.png', 'buttercup.png', 'coral.png'][careerIndex];
    careerExplorer.querySelector('.career-position').textContent = `${careerIndex + 1} / ${career.length}`;
    careerExplorer.querySelector('[data-career-step="-1"]').disabled = careerIndex === 0;
    careerExplorer.querySelector('[data-career-step="1"]').disabled = careerIndex === career.length - 1;
    careerAnimation?.cancel();
    if (changed && !reduced.matches) careerAnimation = panel.animate([
      { opacity: .2, transform: `translateX(${direction * 20}px)` },
      { opacity: 1, transform: 'translateX(0)' }
    ], { duration: 300, easing: 'cubic-bezier(.2,.7,.2,1)' });
    if (focus) careerExplorer.querySelector(`#career-tab-${careerIndex}`).focus({ preventScroll: true });
  }
  careerExplorer.addEventListener('pointerover', event => {
    const node = event.target.closest('[data-career-index]');
    if (node && event.pointerType === 'mouse' && !event.buttons) selectCareer(Number(node.dataset.careerIndex));
  });
  careerExplorer.addEventListener('click', event => {
    if (performance.now() < careerClickSuppressedUntil) return;
    const node = event.target.closest('[data-career-index]');
    const stepButton = event.target.closest('[data-career-step]');
    if (node) selectCareer(Number(node.dataset.careerIndex));
    if (stepButton) selectCareer(careerIndex + Number(stepButton.dataset.careerStep));
  });
  careerExplorer.addEventListener('keydown', event => {
    const commands = { ArrowLeft: careerIndex - 1, ArrowRight: careerIndex + 1, Home: 0, End: career.length - 1 };
    if (!(event.key in commands)) return;
    event.preventDefault();
    selectCareer(commands[event.key], true);
  });
  careerExplorer.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('[data-career-step]')) return;
    careerGesture = { id: event.pointerId, x: event.clientX, y: event.clientY, offset: 0, horizontal: false };
  });
  careerExplorer.addEventListener('pointermove', event => {
    if (!careerGesture || event.pointerId !== careerGesture.id) return;
    const x = event.clientX - careerGesture.x;
    const y = event.clientY - careerGesture.y;
    if (!careerGesture.horizontal && Math.abs(y) > Math.abs(x) && Math.abs(y) > 8) { careerGesture = null; return; }
    if (!careerGesture.horizontal && Math.abs(x) > 8) {
      careerGesture.horizontal = true;
      careerExplorer.setPointerCapture(event.pointerId);
    }
    careerGesture.offset = x;
  });
  function finishCareerGesture(event) {
    if (!careerGesture || event.pointerId !== careerGesture.id) return;
    const gesture = careerGesture;
    careerGesture = null;
    if (careerExplorer.hasPointerCapture(event.pointerId)) careerExplorer.releasePointerCapture(event.pointerId);
    if (gesture.horizontal) {
      careerClickSuppressedUntil = performance.now() + 300;
      if (event.type !== 'pointercancel' && Math.abs(gesture.offset) > 45) selectCareer(careerIndex + (gesture.offset < 0 ? 1 : -1));
    }
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(name => careerExplorer.addEventListener(name, finishCareerGesture));
  selectCareer(careerIndex);

  // Split only text nodes so existing emphasis and line breaks stay intact.
  document.querySelectorAll('#home-title, #contact-title').forEach(heading => {
    heading.setAttribute('aria-label', heading.textContent);
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      [...node.textContent].forEach((letter, index) => {
        const span = document.createElement('span');
        span.className = 'interactive-letter';
        span.textContent = letter;
        span.setAttribute('aria-hidden', 'true');
        span.style.setProperty('--letter-turn', `${index % 2 ? 6 : -6}deg`);
        fragment.append(span);
      });
      node.replaceWith(fragment);
    });
    heading.addEventListener('pointerdown', event => {
      const letter = event.target.closest('.interactive-letter');
      if (!letter || event.pointerType === 'mouse') return;
      letter.classList.add('is-touched');
      setTimeout(() => letter.classList.remove('is-touched'), 650);
    });
  });
  document.querySelector('.strength-list').innerHTML = data.strengths.map(skill => `<button type="button" data-skill-project="${skill.project}" data-skill-chapter="${skill.chapter}"><span class="strength-top"><img src="assets/home-flowers/${skill.flower}" alt="" width="40" height="40"><b aria-hidden="true">↗</b></span><span class="strength-copy"><strong>${skill.title}</strong><span>${skill.copy}</span></span></button>`).join('');

  const profileEntrances = hero.querySelectorAll('.home-secondary, .profile-preview');
  const highlightProfile = () => hero.classList.add('is-profile-linked');
  const clearProfileHighlight = () => hero.classList.remove('is-profile-linked');
  for (const entrance of profileEntrances) {
    entrance.addEventListener('pointerenter', highlightProfile);
    entrance.addEventListener('pointerleave', clearProfileHighlight);
    entrance.addEventListener('focus', highlightProfile);
    entrance.addEventListener('blur', clearProfileHighlight);
  }

  function openProfile(trigger) {
    if (profile.open) return;
    clearProfileHighlight();
    profileTrigger = trigger;
    profileClosing = false;
    profile.classList.remove('is-closing');
    profile.showModal();
    syncReelPlayback();
    profile.scrollTop = 0;
    syncBodyLock();
    document.querySelector('#close-profile').focus({ preventScroll: true });
  }
  function closeProfile(after) {
    if (!profile.open || profileClosing) return;
    profileClosing = true;
    profile.classList.add('is-closing');
    setTimeout(() => {
      profile.close();
      syncReelPlayback();
      profile.classList.remove('is-closing');
      profileClosing = false;
      syncBodyLock();
      profileTrigger?.focus({ preventScroll: true });
      after?.();
    }, reduced.matches ? 0 : 350);
  }
  document.querySelectorAll('[data-profile-open]').forEach(button => button.addEventListener('click', () => openProfile(button)));
  document.querySelector('#close-profile').addEventListener('click', () => closeProfile());
  profile.addEventListener('cancel', event => { event.preventDefault(); closeProfile(); });
  let backdropDown = false;
  function outsideProfile(event) {
    const bounds = profile.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right;
  }
  profile.addEventListener('pointerdown', event => { backdropDown = event.target === profile && outsideProfile(event); });
  profile.addEventListener('click', event => {
    if (backdropDown && outsideProfile(event)) closeProfile();
    backdropDown = false;
    const skill = event.target.closest('[data-skill-project]');
    if (skill) closeProfile(() => openProject(skill.dataset.skillProject, profileTrigger, skill.dataset.skillChapter));
  });
  document.querySelector('.drawer-contact').addEventListener('click', event => {
    event.preventDefault();
    closeProfile(() => document.querySelector('#contact').scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' }));
  });

  const flowers = new Set();
  const trailPattern = ['flower', 'petal', 'flower', 'flower', 'leaf'];
  const trailArt = { flower: data.flowers, ...data.flowerTrailAccents };
  let trailIndex = 0;
  let previousPoint = null;
  let previousZone = null;
  function clearFlowers() {
    flowers.forEach(flower => flower.remove());
    flowers.clear();
    previousPoint = null;
    previousZone = null;
  }
  document.querySelectorAll('.bloom-zone').forEach(zone => {
    const layer = zone.querySelector('.flower-layer');
    for (let index = 0; index < 3; index++) {
      const flower = document.createElement('img');
      flower.src = data.flowers[index];
      flower.alt = '';
      flower.className = `static-flower static-flower-${index}`;
      layer.append(flower);
    }
    zone.addEventListener('pointermove', event => {
      if (reduced.matches || coarse.matches || event.pointerType !== 'mouse' || event.buttons || document.querySelector('dialog[open]')) return;
      if (event.target.closest('a,button,input,.hero-skills,.portrait-vignette')) { previousPoint = null; return; }
      const bounds = zone.getBoundingClientRect();
      const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      if (previousZone === zone && previousPoint && Math.hypot(point.x - previousPoint.x, point.y - previousPoint.y) < 55) return;
      previousPoint = point;
      previousZone = zone;
      const kind = trailPattern[trailIndex];
      trailIndex = (trailIndex + 1) % trailPattern.length;
      const accent = kind !== 'flower';
      const art = trailArt[kind];
      const flower = document.createElement('img');
      flower.alt = '';
      flower.src = art[Math.floor(Math.random() * art.length)];
      flower.className = 'bloom-flower';
      flower.dataset.trailKind = kind;
      const size = accent ? 13 + Math.random() * 12 : 24 + Math.random() * 40;
      const offset = accent ? Math.random() * 24 - 12 : 0;
      const drift = (Math.random() * 25 - 12) * (accent ? 2 : 1);
      flower.style.width = `${size}px`;
      flower.style.left = `${point.x + offset}px`;
      flower.style.top = `${point.y}px`;
      flower.style.setProperty('--turn', `${Math.random() * 60 - 30}deg`);
      flower.style.setProperty('--drift', `${drift}px`);
      flower.style.animationDuration = `${1100 + Math.random() * 500}ms`;
      layer.append(flower);
      flowers.add(flower);
      if (flowers.size > 16) { const oldest = flowers.values().next().value; oldest.remove(); flowers.delete(oldest); }
      flower.addEventListener('animationend', () => { flowers.delete(flower); flower.remove(); }, { once: true });
    }, { passive: true });
    zone.addEventListener('pointerleave', () => { previousPoint = null; previousZone = null; });
  });
  reduced.addEventListener('change', clearFlowers);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearFlowers(); });
  window.addEventListener('pagehide', () => { clearTimeout(reelTimer); persist(false); clearFlowers(); });
  window.addEventListener('popstate', () => { readAddress(); render(); });
  readAddress();
  render();
  if (!new URL(location.href).searchParams.has('project') && saved.scrollY && new URL(location.href).searchParams.has('item')) {
    requestAnimationFrame(() => window.scrollTo({ top: saved.scrollY, behavior: 'instant' }));
  }
})();
