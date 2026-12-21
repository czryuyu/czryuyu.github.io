(() => {
  const hero = document.querySelector('.home-hero');
  const layer = hero?.querySelector('.work-trail');
  if (!layer) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const intro = hero.querySelector('.home-hero-copy');
  const workIds = [
    'pen-gen2', 'little-reader', 'learning-headphones', 'hebei-map',
    'eink-ui', 'custom-platform', 'wudang', 'pen-gen1'
  ];
  const works = new Map(window.HOME_PORTFOLIO.works.map(work => [work.id, work]));
  const covers = workIds.map(id => works.get(id)?.src).filter(Boolean);
  if (!covers.length) return;

  const maxCards = 9;
  const sampleSpacing = 76;
  let nextCover = 0;
  let previous = null;

  function showCard(point, direction) {
    const image = document.createElement('img');
    const card = document.createElement('figure');
    card.className = 'work-trail-card';
    card.style.left = `${point.x}px`;
    card.style.top = `${point.y}px`;
    card.style.setProperty('--trail-x', `${direction.x * 24}px`);
    card.style.setProperty('--trail-y', `${direction.y * 24 - 12}px`);
    card.style.setProperty('--trail-angle', `${[-8, 5, -4, 8][nextCover % 4]}deg`);
    image.src = covers[nextCover % covers.length];
    image.alt = '';
    image.draggable = false;
    nextCover++;

    card.append(image);
    layer.append(card);
    if (layer.childElementCount > maxCards) layer.firstElementChild.remove();
    card.addEventListener('animationend', () => card.remove(), { once: true });
  }

  function clearTrail() {
    previous = null;
    layer.replaceChildren();
  }

  if (!motion.matches && matchMedia('(any-hover: hover)').matches) {
    covers.slice(0, 3).forEach(src => { new Image().src = src; });
  }

  hero.addEventListener('pointermove', event => {
    if (motion.matches || event.pointerType !== 'mouse' || event.buttons || document.querySelector('dialog[open]')) return;
    if (!event.movementX && !event.movementY) return;

    const copy = intro.getBoundingClientRect();
    if (event.clientX >= copy.left && event.clientX <= copy.right &&
        event.clientY >= copy.top && event.clientY <= copy.bottom) {
      previous = null;
      return;
    }

    const bounds = hero.getBoundingClientRect();
    const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    const dx = previous ? point.x - previous.x : event.movementX;
    const dy = previous ? point.y - previous.y : event.movementY;
    const distance = Math.hypot(dx, dy);
    if (previous && distance < sampleSpacing) return;
    showCard(point, { x: dx / distance, y: dy / distance });
    previous = point;
  }, { passive: true });

  hero.addEventListener('pointerleave', () => { previous = null; });
  motion.addEventListener('change', clearTrail);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTrail();
  });
})();
