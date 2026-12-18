/* Original supplied artwork only. Detail sheets deliberately do not use the zoom viewer. */
(function () {
  'use strict';
  const base = 'assets/xdf/';
  const names = {
    'hero-cover': '新东方智能硬件产品主视觉', 'pen-pack': '一代词典笔 · 红色包装与产品', pen: '一代词典笔 · 产品渲染',
    'grey-pack': 'XDF-E2 灰色款 · 绿白包装', 'grey-front': 'XDF-E2 灰色款 · 正面', 'grey-side': 'XDF-E2 灰色款 · 侧面',
    'mint-pack': 'XDF-E2 青色款 · 红金包装', 'mint-front': 'XDF-E2 青色款 · 正面', 'mint-side': 'XDF-E2 青色款 · 侧面',
    'echo-pack': 'XDF-GET Echo · 包装设计效果示意', echo: 'XDF-GET Echo · 产品渲染'
  };
  const chapters = [['overview','项目概览'],['pen','一代词典笔'],['e2','学习耳机'],['echo','国际教育定制版']];
  function visual(id, cls = '', caption = true) {
    return `<figure class="xdf-figure ${cls}"><button type="button" class="xdf-image" data-image="${id}" aria-label="放大查看${names[id]}"><img src="${window.PortfolioImage(base+(id==='echo-pack'?'echo-pack-display':id)+'.png')}" alt="${names[id]}" loading="${id === 'hero-cover' ? 'eager' : 'lazy'}" decoding="async"></button>${caption ? `<figcaption>${names[id]}</figcaption>` : ''}</figure>`;
  }
  const heading = (en, title, note = '') => `<div class="xdf-heading"><p class="xdf-label">${en}</p><h2 data-case-heading tabindex="-1">${title}</h2>${note ? `<p>${note}</p>` : ''}</div>`;
  function details(kind) {
    return `<div class="xdf-detail-heading"><div><p class="xdf-label">E-COMMERCE DESIGN</p><h3>电商视觉</h3></div><span>左右滑动查看</span></div><div class="xdf-detail-grid" role="region" aria-label="${kind === 'pen' ? '词典笔' : '学习耳机'}电商详情页精选画面" tabindex="0">${[1,2,3,4,5].map(i => `<figure><img src="${window.PortfolioImage(base+kind+'-detail-'+i+'.jpg')}" alt="${kind === 'pen' ? '词典笔' : '学习耳机'}电商详情页连续画面 ${i}" loading="lazy" decoding="async"></figure>`).join('')}</div>`;
  }
  function render() {
    return `<div class="case-share-status" role="status"></div>
    <div class="case-split-lead xdf-opening"><header class="case-header"><p class="eyebrow">PACKAGING & E-COMMERCE DESIGN</p><h1 id="case-title" tabindex="-1">新东方<span>智能硬件包装<br>与电商视觉设计</span></h1><p>New Oriental — Packaging & E-commerce Design</p></header><div class="xdf-hero" aria-label="新东方智能硬件产品主视觉">${visual('hero-cover','xdf-hero-image',false)}</div></div>
    <div class="case-reading"><div class="case-contents"><button type="button" class="case-chapters-toggle" aria-expanded="false" aria-controls="case-chapters">案例章节</button><nav id="case-chapters" class="case-nav" aria-label="案例章节">${chapters.map(([id,title])=>`<button type="button" data-section="${id}">${title}</button>`).join('')}</nav></div><div class="case-body">
    <section id="case-overview" class="case-section xdf-overview">${heading('PROJECT OVERVIEW','项目概览')}<dl class="xdf-meta"><div><dt>项目名称</dt><dd>新东方 · 智能硬件包装与电商视觉设计</dd></div><div><dt>品牌</dt><dd>新东方 / New Oriental</dd></div><div><dt>设计类别</dt><dd>包装视觉 · 电商详情页</dd></div><div><dt>个人职责</dt><dd>四套包装设计 · 两套电商详情页设计</dd></div></dl></section>
    <section id="case-pen" class="case-section xdf-pen">${heading('DICTIONARY PEN','一代词典笔','新东方 × 商务印书馆')}<div class="xdf-pen-stage">${visual('pen-pack','xdf-pen-main')}${visual('pen','xdf-pen-product')}</div>${details('pen')}</section>
    <section id="case-e2" class="case-section xdf-e2">${heading('XDF-E2 / LEARNING HEADPHONES','学习耳机','一款产品，两种配色。')}<div class="xdf-e2-stage"><div class="xdf-stage-word">XDF-E2<small>LEARNING HEADPHONES</small></div>${visual('grey-front','xdf-grey-front',false)}${visual('mint-front','xdf-mint-front',false)}<span class="xdf-stage-caption">灰白 / 青色</span></div><div class="xdf-variant"><div class="xdf-variant-title"><h3>灰白色</h3><p>绿白包装</p></div>${visual('grey-pack','xdf-package')}${visual('grey-side','xdf-side')}</div><div class="xdf-variant xdf-red"><div class="xdf-variant-title"><h3>青色</h3><p>红金包装</p></div>${visual('mint-pack','xdf-package')}${visual('mint-side','xdf-side')}</div>${details('e2')}</section>
    <section id="case-echo" class="case-section xdf-echo">${heading('XDF-GET ECHO / INTERNATIONAL EDUCATION','国际教育定制版','新东方国际教育定制版听口专用耳机 · 包装设计')}<div class="xdf-echo-layout">${visual('echo-pack','xdf-echo-package')}${visual('echo','xdf-echo-product')}</div></section>
    </div></div><div class="case-footer"><button type="button" data-return>返回作品廊</button></div>`;
  }
  window.XDFCase = {
    configure(projects, media, sectionIds) {
      projects['xdf-packaging'] = {title:'新东方 · 智能硬件包装与电商视觉设计',type:'包装视觉 · 电商设计',intro:'New Oriental — Packaging & E-commerce Design',scope:'包装设计 · 电商详情页设计',sections:chapters.map(x=>[x[1],''])};
      sectionIds['xdf-packaging'] = chapters.map(x=>x[0]);
      media['xdf-packaging'] = Object.entries(names).map(([id,caption])=>({id,caption,src:window.PortfolioImage(base+(id === 'echo-pack' ? 'echo-pack-display' : id)+'.png')}));
    },
    mount(host) {
      host.innerHTML = render();
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('xdf-visible');observer.unobserve(e.target);}}),{threshold:.06});
      if (!reduced.matches) host.querySelectorAll('.xdf-figure,.xdf-detail-grid,.xdf-heading').forEach(el=>{el.classList.add('xdf-reveal');observer.observe(el);});
      const stage=host.querySelector('.xdf-e2-stage');
      let frame;
      const move=()=>{if(reduced.matches)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=stage.getBoundingClientRect();const offset=Math.max(-10,Math.min(10,(innerHeight/2-r.top-r.height/2)*.025));stage.style.setProperty('--xdf-drift',offset+'px');});};
      window.addEventListener('scroll',move,{passive:true});
      return ()=>{observer.disconnect();window.removeEventListener('scroll',move);cancelAnimationFrame(frame);};
    }
  };
})();
