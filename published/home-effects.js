(() => {
  'use strict';
  const PALETTE = [
    { petals: '#a985e5', inner: '#e5d9fa', center: '#f4c86c' },
    { petals: '#e6a5c8', inner: '#f6d7e7', center: '#e9bd69' },
    { petals: '#c4b0ec', inner: '#ece4fb', center: '#b186cf' },
    { petals: '#f0ce84', inner: '#faeac8', center: '#b98549' },
    { petals: '#f0e9f7', inner: '#ffffff', center: '#c399d5' }
  ];
  const randomBetween = (random, min, max) => min + random() * (max - min);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const easeOut = value => 1 - Math.pow(1 - clamp(value, 0, 1), 3);
  const FLOWER_GAP = 110;
  const FLOWER_INTERVAL = 160;
  const FLOWER_LIMIT = 10;
  const TRAIL_PAUSE = 650;

  function createFlower(x, y, now, random = Math.random, touch = false, trailScale = 1) {
    const height = randomBetween(random, 26, 58) * trailScale;
    return {
      x: x + randomBetween(random, -9, 9), y: y + randomBetween(random, -7, 7),
      height, bend: randomBetween(random, -15, 15) * trailScale,
      radius: 26 * trailScale,
      petals: [5, 6, 8, 10][Math.floor(random() * 4)],
      shape: Math.floor(random() * 3), rotation: random() * Math.PI * 2,
      palette: PALETTE[Math.floor(random() * PALETTE.length)],
      born: now, duration: touch ? 1200 : randomBetween(random, 1400, 1900),
      phase: random() * Math.PI * 2
    };
  }

  function drawFlower(context, flower, now, scrollY) {
    const age = now - flower.born;
    const grow = easeOut(age / 280);
    const bloom = easeOut((age - 40) / 440);
    const fade = clamp((flower.duration - age) / 550, 0, 1);
    const sway = Math.sin(age / 1050 + flower.phase) * 2.2 * bloom;
    const tipX = flower.x + sway, tipY = flower.y - scrollY;
    const rootX = flower.x + flower.bend, rootY = tipY + flower.height;
    if (rootY < -120 || tipY > context.canvas.clientHeight + 100) return;
    context.save();
    context.globalAlpha = .79 * fade;
    context.strokeStyle = '#8b9b87';
    context.lineWidth = 1.35;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(rootX, rootY);
    context.quadraticCurveTo(rootX - flower.bend * .7, rootY - flower.height * .45 * grow,
      rootX + (tipX - rootX) * grow, rootY - flower.height * grow);
    context.stroke();
    if (grow > .45) {
      context.save();
      context.translate(rootX - flower.bend * .3, rootY - flower.height * .37);
      context.rotate(flower.bend > 0 ? -.5 : .4);
      context.scale(grow, grow);
      context.fillStyle = '#a4b59b';
      context.beginPath();
      context.ellipse(-7, -3, 9, 3.5, -.4, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
    if (bloom > 0) {
      context.translate(tipX, tipY);
      context.scale(bloom, bloom);
      context.rotate(flower.rotation + Math.sin(age / 1600 + flower.phase) * .04);
      for (let index = 0; index < flower.petals; index++) {
        context.save();
        context.rotate(index / flower.petals * Math.PI * 2);
        context.fillStyle = flower.palette.petals;
        context.beginPath();
        const long = flower.radius * (flower.shape === 2 ? .66 : .57);
        const wide = flower.radius * (flower.shape === 0 ? .27 : flower.shape === 1 ? .4 : .2);
        context.ellipse(0, -flower.radius * .51, wide, long, 0, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = flower.palette.inner;
        context.globalAlpha *= .35;
        context.beginPath();
        context.ellipse(0, -flower.radius * .53, wide * .42, long * .7, -.13, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
      context.fillStyle = flower.palette.center;
      context.beginPath();
      context.arc(0, 0, flower.radius * .22, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#ffffff';
      context.globalAlpha *= .45;
      context.beginPath();
      context.arc(-flower.radius * .05, -flower.radius * .05, flower.radius * .06, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  class FlowerGarden {
    constructor(canvas, host = window) {
      this.canvas = canvas;
      this.host = host;
      this.context = canvas.getContext('2d');
      this.flowers = [];
      this.frame = 0;
      this.enabled = true;
      this.lastPoint = null;
      this.lastAt = -Infinity;
      this.motionPoint = null;
      this.motionAt = -Infinity;
      this.trailDistance = 0;
      this.trailZone = null;
      this.draw = this.draw.bind(this);
      this.resize = this.resize.bind(this);
      this.onMove = this.onMove.bind(this);
      this.onTouch = this.onTouch.bind(this);
      this.onScroll = this.onScroll.bind(this);
      this.onVisibility = this.onVisibility.bind(this);
      if (!this.context) return;
      this.resize();
      host.document.addEventListener('pointermove', this.onMove, { passive: true });
      host.document.addEventListener('pointerdown', this.onTouch, { passive: true });
      host.addEventListener('resize', this.resize, { passive: true });
      host.addEventListener('scroll', this.onScroll, { passive: true });
      host.document.addEventListener('visibilitychange', this.onVisibility);
    }

    resize() {
      if (!this.context) return;
      const ratio = Math.min(this.host.devicePixelRatio || 1, 2);
      const width = this.host.innerWidth, height = this.host.innerHeight;
      this.canvas.width = Math.round(width * ratio);
      this.canvas.height = Math.round(height * ratio);
      this.canvas.style.width = width + 'px';
      this.canvas.style.height = height + 'px';
      this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
      this.resetTrail();
      this.requestDraw();
    }

    allowed(event) {
      return this.enabled && !this.host.document.hidden &&
        Boolean(event.target?.closest?.('[data-flower-zone]')) &&
        !this.host.document.querySelector('dialog[open]') &&
        !event.target?.closest?.('a,button,input,textarea,select,dialog,.site-header,[data-no-bloom]');
    }

    onMove(event) {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      if (event.buttons || !this.allowed(event)) { this.resetTrail(); return; }
      this.plant(event, false);
    }

    onTouch(event) {
      if (event.pointerType === 'touch' && this.allowed(event)) this.plant(event, true);
    }

    plant(event, touch) {
      const now = this.host.performance.now();
      const x = event.clientX, y = event.clientY + this.host.scrollY;
      const zone = event.target.closest('[data-flower-zone]');
      if (zone !== this.trailZone || now - this.motionAt > TRAIL_PAUSE) this.resetTrail();
      this.trailZone = zone;
      if (this.motionPoint) this.trailDistance += Math.hypot(x - this.motionPoint.x, y - this.motionPoint.y);
      this.motionPoint = { x, y };
      this.motionAt = now;
      if (this.lastPoint && Math.hypot(x - this.lastPoint.x, y - this.lastPoint.y) < FLOWER_GAP) return;
      if (now - this.lastAt < FLOWER_INTERVAL) return;
      this.lastPoint = { x, y };
      this.lastAt = now;
      // A continuous stroke starts small and grows with the travelled distance.
      const trailScale = touch ? .65 : .42 + .58 * clamp(this.trailDistance / 520, 0, 1);
      const flower = createFlower(x, y, now, Math.random, touch, trailScale);
      flower.zone = zone;
      this.flowers.push(flower);
      if (this.flowers.length > FLOWER_LIMIT) this.flowers.splice(0, this.flowers.length - FLOWER_LIMIT);
      this.requestDraw();
    }

    requestDraw() {
      if (!this.context || this.frame || this.host.document.hidden) return;
      this.frame = this.host.requestAnimationFrame(this.draw);
    }

    draw(now) {
      this.frame = 0;
      this.context.clearRect(0, 0, this.host.innerWidth, this.host.innerHeight);
      if (!this.enabled) return;
      this.flowers = this.flowers.filter(flower => now - flower.born < flower.duration);
      const boundsByZone = new Map();
      for (const flower of this.flowers) {
        if (flower.zone.isConnected === false) continue;
        if (!boundsByZone.has(flower.zone)) boundsByZone.set(flower.zone, flower.zone.getBoundingClientRect());
        const bounds = boundsByZone.get(flower.zone);
        if (bounds.bottom <= 0 || bounds.top >= this.host.innerHeight) continue;
        // Clip the entire stem and petals, so they cannot spill into the work sections.
        this.context.save();
        this.context.beginPath();
        this.context.rect(bounds.left, bounds.top, bounds.width, bounds.height);
        this.context.clip();
        drawFlower(this.context, flower, now, this.host.scrollY);
        this.context.restore();
      }
      if (this.flowers.length) this.requestDraw();
    }

    resetTrail() {
      this.lastPoint = null;
      this.motionPoint = null;
      this.motionAt = -Infinity;
      this.trailDistance = 0;
      this.trailZone = null;
    }

    onScroll() { this.resetTrail(); this.requestDraw(); }

    onVisibility() {
      if (this.host.document.hidden) {
        if (this.frame) this.host.cancelAnimationFrame(this.frame);
        this.frame = 0;
        this.resetTrail();
      } else { this.requestDraw(); }
    }

    clear() {
      this.flowers.length = 0;
      this.resetTrail();
      this.lastAt = -Infinity;
      if (this.frame) this.host.cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.context?.clearRect(0, 0, this.host.innerWidth, this.host.innerHeight);
    }

    setEnabled(value) { this.enabled = value; if (!value) this.clear(); }

    destroy() {
      this.clear();
      this.host.document.removeEventListener('pointermove', this.onMove);
      this.host.document.removeEventListener('pointerdown', this.onTouch);
      this.host.document.removeEventListener('visibilitychange', this.onVisibility);
      this.host.removeEventListener('resize', this.resize);
      this.host.removeEventListener('scroll', this.onScroll);
    }
  }

  function initHomeEffects() {
    if (document.body.dataset.page !== 'home') return;
    const canvas = document.getElementById('flower-canvas');
    const welcome = document.getElementById('welcome-dialog');
    const replay = document.getElementById('replay-welcome');
    const toggle = document.getElementById('toggle-flowers');
    const skip = document.getElementById('skip-welcome');
    if (!canvas || !welcome || !replay || !toggle || !skip) return;
    const garden = new FlowerGarden(canvas);
    const controls = document.getElementById('home-playbar');
    if (controls) controls.hidden = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let chosenEnabled = true;
    let autoTimer = 0, closingTimer = 0, returnFocus = null;
    let closing = false;
    const sessionKey = 'czr-welcome-v1';
    try { chosenEnabled = sessionStorage.getItem('czr-flowers') !== 'off'; } catch {}

    function syncPreference() {
      const enabled = chosenEnabled && !reduced.matches && Boolean(garden.context);
      garden.setEnabled(enabled);
      toggle.setAttribute('aria-pressed', String(enabled));
      toggle.textContent = !garden.context ? '小花：暂不可用' : reduced.matches ? '小花：静态模式' : enabled ? '小花：开' : '小花：关';
      toggle.disabled = reduced.matches || !garden.context;
      replay.disabled = reduced.matches || typeof welcome.showModal !== 'function';
      if (reduced.matches && welcome.open) finishWelcome(true);
    }

    function finishWelcome(immediate = false) {
      clearTimeout(autoTimer);
      clearTimeout(closingTimer);
      if (!welcome.open) return;
      closing = true;
      document.documentElement.dataset.welcome = 'leaving';
      const close = () => {
        if (welcome.open) welcome.close();
        document.body.classList.remove('welcome-active');
        document.documentElement.dataset.welcome = 'ready';
        closing = false;
        const target = returnFocus || document.getElementById('home-title');
        target?.focus({ preventScroll: true });
        returnFocus = null;
      };
      if (immediate || reduced.matches) close();
      else closingTimer = window.setTimeout(close, 620);
    }

    function startWelcome(fromButton = false) {
      if (welcome.open) return;
      if (reduced.matches || typeof welcome.showModal !== 'function') {
        document.documentElement.dataset.welcome = 'ready';
        return;
      }
      garden.clear();
      returnFocus = fromButton ? replay : null;
      closing = false;
      document.documentElement.dataset.welcome = 'playing';
      document.body.style.setProperty('--welcome-scrollbar-width', Math.max(0, window.innerWidth - document.documentElement.clientWidth) + 'px');
      document.body.classList.add('welcome-active');
      try { welcome.showModal(); } catch {
        document.body.classList.remove('welcome-active');
        document.documentElement.dataset.welcome = 'ready';
        return;
      }
      try { sessionStorage.setItem(sessionKey, 'yes'); } catch {}
      autoTimer = window.setTimeout(() => finishWelcome(), 1300);
    }

    replay.addEventListener('click', () => startWelcome(true));
    skip.addEventListener('click', () => finishWelcome(true));
    welcome.addEventListener('cancel', event => { event.preventDefault(); finishWelcome(true); });
    welcome.addEventListener('close', () => {
      clearTimeout(autoTimer);
      clearTimeout(closingTimer);
      closing = false;
      document.body.classList.remove('welcome-active');
      document.documentElement.dataset.welcome = 'ready';
    });
    // A keyboard user can leave the visual introduction immediately.
    welcome.addEventListener('keydown', event => {
      if (closing && event.key === 'Enter') finishWelcome(true);
    });
    toggle.addEventListener('click', () => {
      chosenEnabled = !chosenEnabled;
      try { sessionStorage.setItem('czr-flowers', chosenEnabled ? 'on' : 'off'); } catch {}
      syncPreference();
    });
    reduced.addEventListener('change', syncPreference);
    window.addEventListener('pagehide', () => {
      clearTimeout(autoTimer);
      clearTimeout(closingTimer);
      if (welcome.open) welcome.close();
      document.body.classList.remove('welcome-active');
      garden.clear();
    });
    window.addEventListener('pageshow', () => {
      if (!welcome.open) document.documentElement.dataset.welcome = 'ready';
      syncPreference();
    });
    syncPreference();
    let played = false;
    try { played = sessionStorage.getItem(sessionKey) === 'yes'; } catch {}
    const hasDestination = location.hash || new URL(location.href).searchParams.has('project') ||
      new URL(location.href).searchParams.has('category');
    if (!played && !hasDestination) startWelcome();
    else document.documentElement.dataset.welcome = 'ready';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FlowerGarden, createFlower, initHomeEffects };
  } else { initHomeEffects(); }
})();
