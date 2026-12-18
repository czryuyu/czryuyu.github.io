window.ShanxiCase = (() => {
  const base = 'assets/shanxi/';
  const image = (name, alt, eager = false) => `<img src="${window.PortfolioImage(base+name+'.png')}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" draggable="false">`;
  const seasons = [
    ['xuankong', '悬空寺', '樱花', '春日的轻盈，衬托悬空楼阁的层叠轮廓。'],
    ['yingxian', '应县木塔', '春日桃花', '以绿色与桃花，展开木塔的春日景象。'],
    ['pingyao', '平遥古城', '荷花', '蓝绿水色与荷花，围绕古城建筑铺陈。'],
    ['jinci', '晋祠', '银杏叶', '金黄与橙色，把银杏融入建筑的秋意。']
  ];
  const handles = [
    ['winter', '应县木塔', '寒冬腊梅'], ['saltlake', '运城盐湖', '山水与滑动趣味'],
    ['merchant', '晋商', '人物与地域文化'], ['noodles', '山西面食', '面食与祥云提手']
  ];
  const scene = (name, alt) => `<figure class="sx-scene"><div class="sx-scene-art ${name === 'season-scene' ? 'sx-season-scene' : ''}">${image(name, alt)}</div><figcaption>${alt}</figcaption></figure>`;
  function hero() { return `<figure class="case-hero-image sx-hero">${image('season-scene', '山西季节系列包装场景：悬空寺、晋祠、平遥古城与应县木塔', true)}</figure>`; }
  function sections() {
    return `<section class="case-section sx-overview" id="case-background"><h2 data-case-heading tabindex="-1">把山西风物，装进旅途记忆</h2><p>从古建筑到地方生活，以地域主题组织包装视觉。季节系列用花叶连接景观，异形系列把提手与画面结合，形成两种不同的陈列面貌。</p><div class="sx-intro-grid"><div><h3>季节系列</h3><p>建筑 × 花叶<br>四款方形包装，共用系列视觉。</p><button type="button" data-section="seasons">浏览季节系列</button></div><div><h3>异形包装</h3><p>地域 × 轮廓<br>提手融入画面，适合线下销售场景。</p><button type="button" data-section="handles">浏览异形包装</button></div></div></section>
    <section class="case-section" id="case-seasons"><h2 data-case-heading tabindex="-1">一座建筑，一季风景</h2><p>悬空寺与樱花、应县木塔与桃花、平遥古城与荷花、晋祠与银杏。让同一套包装语言，在四个主题中呈现各自的色彩与景致。</p>${scene('season-scene', '季节系列 · 四款包装的组合陈列')}<div class="sx-season-grid">${seasons.map(([file, title, motif, copy]) => `<figure class="sx-season sx-${file}"><div class="sx-season-art">${image(file, title + '与' + motif + '主题包装')}</div><figcaption><span>${motif}</span><h3>${title}</h3><p>${copy}</p></figcaption></figure>`).join('')}</div></section>
    <section class="case-section" id="case-handles"><h2 data-case-heading tabindex="-1">让包装轮廓，也成为风景</h2><p>将提手融入装饰轮廓，让包装既能提拿，也能在陈列中保留完整的主题画面。木塔、盐湖、晋商与面食，延展出更多山西风物。</p>${scene('handle-scene', '异形包装系列 · 提手式包装组合场景')}<div class="sx-handle-grid">${handles.map(([file, title, motif]) => `<figure><div class="sx-handle-art sx-${file}"><div class="sx-cutout">${image(file, title + '异形提手包装')}</div></div><figcaption><h3>${title}</h3><span>${motif}</span></figcaption></figure>`).join('')}</div><p class="sx-endnote">方形系列以色彩建立统一感，异形系列以轮廓拓展表现力。两组包装共同呈现山西的建筑、自然与日常文化。</p></section>`;
  }
  function mount(root) {
    const enabled = matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const targets = [...root.querySelectorAll('.sx-hero, .sx-scene-art, .sx-season-art, .sx-handle-art')];
    const controller = new AbortController();
    const reset = node => {
      node.classList.remove('sx-hovering');
      ['--sx-rx', '--sx-ry', '--sx-px', '--sx-py'].forEach(key => node.style.removeProperty(key));
    };
    const resetAll = () => targets.forEach(reset);
    for (const node of targets) {
      node.classList.add('sx-motion');
      node.addEventListener('pointermove', event => {
        if (!enabled.matches || reduced.matches || event.pointerType !== 'mouse') return;
        const box = node.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
        const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
        const tilt = node.classList.contains('sx-handle-art') ? 5 : 3;
        node.style.setProperty('--sx-rx', ((.5 - y) * tilt).toFixed(2) + 'deg');
        node.style.setProperty('--sx-ry', ((x - .5) * tilt).toFixed(2) + 'deg');
        node.style.setProperty('--sx-px', (x * 100).toFixed(1) + '%');
        node.style.setProperty('--sx-py', (y * 100).toFixed(1) + '%');
        node.classList.add('sx-hovering');
      }, { signal: controller.signal });
      for (const type of ['pointerleave', 'pointercancel']) node.addEventListener(type, () => reset(node), { signal: controller.signal });
    }
    enabled.addEventListener('change', resetAll, { signal: controller.signal });
    reduced.addEventListener('change', resetAll, { signal: controller.signal });
    window.addEventListener('blur', resetAll, { signal: controller.signal });
    return () => { controller.abort(); resetAll(); targets.forEach(node => node.classList.remove('sx-motion')); };
  }
  return { hero, sections, mount };
})();
