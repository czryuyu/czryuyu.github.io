// Artwork is extracted from the original portfolio. Product images remain concept proposals.
window.IPCase = (() => {
  const poses = [
    ['reading', '阅读小书人', '用阅读建立最直接的角色记忆。', '红色书本、黄色卫衣和堆叠的书籍，将角色与阅读场景联系起来。'],
    ['notes', '笔记小书人', '从阅读，延伸到记录。', '写字的动作与桌面道具，为笔记本、便签和文具提供场景线索。'],
    ['books', '书籍小书人', '把书带在身边。', '抱书与随行袋的组合，将阅读陪伴延伸到收纳和出行。'],
    ['focus', '专注小书人', '让角色进入学习的片刻。', '台灯、书本与书写姿态，共同构成专注的桌面场景。'],
    ['thinking', '思考小书人', '给思考一个可见的表情。', '托腮、问号与书本，补充阅读之外的情绪表达。'],
    ['learning', '学习小书人', '把好奇心留在日常。', '举手和翻书的动作，成为角色与学习用品之间的连接。']
  ];
  const heroScenes = [
    ['reading', '坐在书堆上阅读的小书人', '今天，读点什么？'],
    ['notes', '正在记录的小书人', '把灵感记下来。'],
    ['books', '抱着书出发的小书人', '带上书，出发！']
  ];
  const img = (name, alt, cls = '') => `<img class="${cls}" src="assets/ip-${name}.webp" alt="${alt}" loading="lazy" decoding="async">`;
  function intro() {
    return `<header class="case-header ip-intro"><p class="eyebrow">新东方 · 小书人 IP 衍生品</p><h1 id="case-title" tabindex="-1"><span>小书人 IP</span><span>衍生品系列</span></h1><p>把喜欢的阅读，<br>带进每一天。</p><div class="ip-intro-note">角色设计 / 生活灵感 / 产品开发</div><button type="button" class="ip-text-action" data-section="study">一起逛逛产品系列</button></header>`;
  }
  function hero() {
    return `<div class="ip-hero-art" aria-label="小书人阅读主题海报"><div class="ip-hero-word" aria-hidden="true">READ<br>WITH ME!</div><div class="ip-hero-circle"></div>${img('reading', '坐在书堆上阅读的小书人', 'ip-hero-reader')}<span class="ip-hero-bubble" aria-live="polite">今天，读点什么？</span>${img('sticker', '爱上阅读主题贴纸', 'ip-hero-sticker')}<span class="ip-hero-star" aria-hidden="true">✦</span><button type="button" class="ip-hero-switch" data-ip-hero-switch aria-label="切换小书人姿态">换个姿态 <span aria-hidden="true">↗</span></button><span class="ip-hero-caption">LITTLE READER / EVERYDAY COMPANION</span></div>`;
  }
  function summary() {
    return `<dl class="case-meta ip-summary"><div><dt>项目领域</dt><dd>品牌 IP 与衍生品设计</dd></div><div><dt>我的工作范围</dt><dd>角色规范 · 产品线规划<br>设计交付 · 效果验收与打样验证</dd></div></dl>`;
  }
  function product(item, category = 0) {
    const label = item.caption.replace('小书人 IP · ', '').replace('概念方案', '');
    const size = window.PORTFOLIO_ASSET_DIMENSIONS?.[item.src.split("/").pop()] || [800, 800];
    return `<figure class="ip-product" data-ip-category="${category}"><div class="ip-product-image"><img src="${item.src}" alt="${label}概念方案" width="${size[0]}" height="${size[1]}" loading="lazy" decoding="async" draggable="false"></div><figcaption>${label}</figcaption></figure>`;
  }
  function gallery(id, groups) {
    return `<div class="ip-gallery" data-ip-gallery><div class="ip-gallery-toolbar"><div class="ip-gallery-tabs" role="group" aria-label="筛选产品方向"><button type="button" data-ip-filter="all" aria-pressed="true" aria-controls="ip-rail-${id}">全部</button>${groups.map(([title], i) => `<button type="button" data-ip-filter="${i}" aria-pressed="false" aria-controls="ip-rail-${id}">${title}</button>`).join('')}</div></div><div id="ip-rail-${id}" class="ip-product-grid ip-product-rail" tabindex="0" role="region" aria-label="产品图片自动轮播，可使用方向键浏览">${groups.map(([,items],i)=>items.map(item=>product(item,i)).join('')).join('')}</div><div class="ip-gallery-bottom"><span data-ip-range role="status" aria-live="off"></span></div></div>`;
  }
  function detail(id, series) {
    if (id === 'background') return `<div class="ip-character-explorer"><div class="ip-character-stage">${img('reading', '阅读小书人', 'ip-active-pose')}</div><div class="ip-character-copy"><p class="ip-kicker">角色姿态</p><h3 data-ip-name>阅读小书人</h3><p class="ip-pose-lead" data-ip-lead>${poses[0][2]}</p><p data-ip-copy>${poses[0][3]}</p><div class="ip-pose-options" role="group" aria-label="查看六种角色姿态">${poses.map(([key, name], i) => `<button type="button" data-ip-pose="${i}" aria-pressed="${i === 0}">${name.replace('小书人', '')}</button>`).join('')}</div></div></div><div class="ip-asset-grid"><figure>${img('expressions', '小书人开心、专注、惊喜、思考、困惑与兴奋表情')}<figcaption>表情延展</figcaption></figure><figure>${img('props', '书本、铅笔、笔记本、眼镜、尺子、书包、书签和台灯')}<figcaption>学习道具</figcaption></figure></div>`;
    if (id === 'responsibility') return `<div class="ip-process">${[
      ['建立角色资产', '统一角色设定、姿态与视觉语言，为产品延展保留共同的识别。'],
      ['规划产品方向', '结合销售和用户反馈梳理需求，将学习、生活与礼赠场景对应到不同品类。'],
      ['设计沟通与验收', '对齐角色资产、产品形式与视觉效果，明确需求和设计交付标准。'],
      ['重点品类打样', '聚焦重点单品核对设计与生产标准，再逐步扩展品类。']
    ].map(([title, copy], i) => `<details${i === 0 ? ' open' : ''}><summary><span>0${i + 1}</span><h3>${title}</h3></summary><p>${copy}</p></details>`).join('')}</div>`;
    const items = series.filter(x => x.chapter === id);
    if (id === 'study') return gallery(id, [['记录与阅读',items.slice(0,4)],['桌面与收纳',items.slice(4,8)],['日常文具',items.slice(8)]]);
    if (id === 'lifestyle') return gallery(id, [['随行与出游',items.slice(0,4)],['户外与陪伴',items.slice(4,8)],['礼赠与包袋',items.slice(8)]]);
    if (id === 'delivery') return `<div class="ip-delivery"><div><h3>让角色、产品与生产标准对齐</h3><p>从角色资产规范开始，将产品形式、视觉效果和交付要求连起来；通过重点单品验证，再逐步扩展品类。</p><p class="ip-footnote">本页产品图为概念方案展示。实际打样与落地状态以真实项目记录为准。</p></div>${img('sticker', '爱上阅读主题的原稿贴纸')}</div>`;
    return '';
  }
  function handleClick(button, root) {
    if (!button.hasAttribute('data-ip-pose')) return;
    const [key, name, lead, copy] = poses[Number(button.dataset.ipPose)];
    const image = root.querySelector('.ip-active-pose');
    image.src = `assets/ip-${key}.webp`;
    image.alt = name;
    root.querySelector('[data-ip-name]').textContent = name;
    root.querySelector('[data-ip-lead]').textContent = lead;
    root.querySelector('[data-ip-copy]').textContent = copy;
    root.querySelectorAll('[data-ip-pose]').forEach(el => el.setAttribute('aria-pressed', String(el === button)));
  }
  function mount(root) {
    const controller = new AbortController(), cleanups = [];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = (el, type, fn, options = {}) => el.addEventListener(type, fn, {...options, signal:controller.signal});
    const heroSwitch = root.querySelector('[data-ip-hero-switch]');
    if (heroSwitch) {
      let scene = 0;
      on(heroSwitch, 'click', () => {
        scene = (scene + 1) % heroScenes.length;
        const [key, alt, bubble] = heroScenes[scene];
        const artwork = root.querySelector('.ip-hero-reader');
        artwork.src = `assets/ip-${key}.webp`;
        artwork.alt = alt;
        root.querySelector('.ip-hero-bubble').textContent = bubble;
        if (!reduced.matches) {
          artwork.animate([{opacity:.35,transform:'translateY(9px) rotate(2deg)'},{opacity:1,transform:'rotate(6deg)'}],{duration:300,easing:'ease-out'});
        }
      });
    }
    root.querySelectorAll('[data-ip-gallery]').forEach(gallery => {
      const rail = gallery.querySelector('.ip-product-rail');
      let pending = 0, drag = null, animation, inView = false, lastInteraction = 0;
      const cards = () => [...rail.querySelectorAll('.ip-product')].filter(el=>!el.hidden);
      const step = () => (cards()[0]?.getBoundingClientRect().width || 1) + (parseFloat(getComputedStyle(rail).columnGap) || 0);
      const update = () => {
        const items=cards(), size=step(), start=Math.min(items.length-1,Math.max(0,Math.round(rail.scrollLeft/size)*2));
        const visible=Math.max(1,Math.floor((rail.clientWidth+parseFloat(getComputedStyle(rail).columnGap))/size+.01))*2;
        const text=`自动浏览 · ${start+1}–${Math.min(items.length,start+visible)} / ${items.length} 件产品`;
        const status=gallery.querySelector('[data-ip-range]');
        if (status.textContent!==text) status.textContent=text;
      };
      const move = left => rail.scrollTo({left,behavior:reduced.matches?'instant':'smooth'});
      on(gallery, 'click', event => {
        const filter=event.target.closest('[data-ip-filter]');
        if (filter) {
          lastInteraction = Date.now();
          gallery.querySelectorAll('[data-ip-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===filter)));
          rail.querySelectorAll('.ip-product').forEach(el=>el.hidden=filter.dataset.ipFilter!=='all' && el.dataset.ipCategory!==filter.dataset.ipFilter);
          rail.scrollTo({left:0,behavior:'instant'});
          animation?.cancel();
          if (!reduced.matches) animation=rail.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'});
          update();
        }
      });
      on(rail, 'scroll', () => {
        if (!pending) pending=requestAnimationFrame(()=>{pending=0;update();});
      }, {passive:true});
      on(rail, 'keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        lastInteraction = Date.now();
        move(event.key==='Home'?0:event.key==='End'?rail.scrollWidth:rail.scrollLeft+(event.key==='ArrowRight'?1:-1)*step());
      });
      on(rail, 'dragstart', event => event.preventDefault());
      on(rail, 'pointerdown', event => {
        if (event.pointerType!=='mouse' || event.button!==0) return;
        lastInteraction = Date.now();
        drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:rail.scrollLeft,active:false};
      });
      on(rail, 'pointermove', event => {
        if (!drag || drag.id!==event.pointerId) return;
        const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
        if (!drag.active) {
          if (Math.abs(dy)>Math.abs(dx) && Math.abs(dy)>6) {drag=null;return;}
          if (Math.abs(dx)<6) return;
          drag.active=true;rail.setPointerCapture(event.pointerId);rail.classList.add('is-dragging');
        }
        event.preventDefault(); rail.scrollLeft=drag.left-dx;
      });
      const finish = event => {
        if (!drag || drag.id!==event.pointerId) return;
        const active=drag.active;drag=null;rail.classList.remove('is-dragging');
        if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
        if (active && event.type!=='pointercancel') move(Math.round(rail.scrollLeft/step())*step());
      };
      on(rail,'pointerup',finish);on(rail,'pointercancel',finish);
      on(rail,'pointerleave',event=>{if(drag&&!drag.active)drag=null;});
      on(rail,'touchstart',()=>{lastInteraction=Date.now();},{passive:true});
      const observer=new ResizeObserver(update);observer.observe(rail);update();
      const visibility=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;},{threshold:.25});
      visibility.observe(rail);
      const autoplay=setInterval(()=>{
        if (!inView || document.hidden || reduced.matches || drag || document.activeElement===rail || Date.now()-lastInteraction<3000) return;
        const items=cards(), size=step(), columns=Math.max(1,Math.floor((rail.clientWidth+parseFloat(getComputedStyle(rail).columnGap))/size+.01));
        const visible=columns*2;
        if (items.length<=visible) return;
        move(rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2 ? 0 : rail.scrollLeft+columns*size);
      },3000);
      cleanups.push(()=>{observer.disconnect();visibility.disconnect();clearInterval(autoplay);cancelAnimationFrame(pending);animation?.cancel();});
    });
    return () => {controller.abort();cleanups.forEach(fn=>fn());};
  }
  return {intro, hero, summary, detail, handleClick, mount};
})();
