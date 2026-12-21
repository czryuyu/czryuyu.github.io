/* The case introduction and design reasoning, before the existing query walkthrough. */
(function (root) {
  'use strict';
  const screens = ['功能首页', '词书商店', '听力商店', '国际教育'];
  const files = ['home-clean', 'books', 'listening', 'international'];
  const functions = ['查词翻译', '背单词', '听力宝', '古诗文', '语法精讲', '听写', '语音助手', '口语陪练', '语音翻译', '生词本', '作文批改', '设置'];
  const img = (file, alt, cls = '') => `<img class="${cls}" src="${window.PortfolioImage('assets/'+file+'.png')}" alt="${alt}" draggable="false">`;
  // Structural sketches are native vectors, separate from the final device UI.
  function wireframe(type='list') {
    const rect=(x,y,w,h,cls='wf-block',r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${cls}"/>`;
    const line=(x,y,w)=>rect(x,y,w,4,'wf-line',2);
    const thumbnail=(x,y,w,h)=>rect(x,y,w,h,'wf-image')+`<path d="M${x} ${y}l${w} ${h}m0 -${h}l-${w} ${h}" class="wf-image-cross"/>`;
    const row=(x,y,w,withImage=false)=>rect(x,y,w,32,'wf-card')+(withImage?thumbnail(x+8,y+5,28,22):'')+line(x+(withImage?48:12),y+10,w*.32)+line(x+(withImage?48:12),y+20,w*.53);
    const labels={list:'列表','full-list':'全宽列表',grid:'网格',categories:'分类','two-columns':'双列目录'};
    let body='';
    if(type==='list')body=rect(24,42,64,108,'wf-rail')+[48,82,116].map((y,i)=>rect(34,y,44,24,i===0?'wf-selected':'wf-card')).join('')+[42,80,118].map(y=>row(104,y,512)).join('');
    if(type==='full-list')body=[42,80,118].map(y=>row(24,y,592)).join('');
    if(type==='grid')body=[24,224,424].map(x=>rect(x,42,192,108,'wf-card')+thumbnail(x+12,54,168,60)+line(x+12,126,92)+line(x+12,136,130)).join('');
    if(type==='categories')body=[42,80,118].map(y=>row(24,y,592,true)).join('');
    if(type==='two-columns')body=[24,328].map(x=>[42,80,118].map(y=>row(x,y,288)).join('')).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 172" width="640" height="172" role="img" aria-label="${labels[type]}结构线框示意"><rect width="640" height="172" fill="white"/><g class="wf-guides"><path d="M24 0V172M616 0V172M0 34H640M0 158H640"/><path d="M16 8H624M16 4V12M624 4V12" class="wf-dimension"/></g><g class="wf-header">${rect(24,22,8,4,'wf-dark',1)}${line(42,22,80)}</g>${body}<g class="wf-guides"><path d="M16 34h16M24 26v16M608 34h16M616 26v16M16 158h16M24 150v16M608 158h16M616 150v16" class="wf-cross"/></g></svg>`;
  }
  const pan = (file, alt, duration=28) => `<div class="g2-ui g2-auto-pan" tabindex="0" role="region" aria-label="${alt}，自动向左浏览" style="--pan-duration:${duration}s"><div class="g2-auto-pan-track">${img(file,alt)}${img(file,'','g2-pan-copy')}</div></div>`;
  const frame = (file, alt) => `<div class="g2-ui">${img(file, alt)}</div>`;
  function intro(scope, contribution = '') {
    return `<div class="g2-opening"><header class="case-header g2-hero"><p class="eyebrow">CASE 02 / LEARNING HARDWARE</p><h1 id="case-title" tabindex="-1">二代词典笔<br>让学习，<em>更进一步。</em></h1><p>从 Android 迁移到 Linux，功能和设备条件同时变化，需要重新组织学习路径。</p>${contribution}<button type="button" class="g2-explore" data-g2-anchor="case-background">探索这次升级 <span>↓</span></button><span class="g2-hero-index">GEN 01 <i>→</i> GEN 02</span></header><div class="g2-product-overview" data-g2-product>${img('gen2-product-overview','二代词典笔正面与背面原始产品图')}<span class="g2-product-note">更清晰的显示<br>更丰富的学习可能</span><span class="g2-product-tag">LINUX / GEN 02</span></div></div>
    <div class="g2-upgrade-strip" aria-label="探索四项升级">${[['01','屏幕更大','重新分配信息空间'],['02','分辨率更高','让内容表达更精细'],['03','系统升级','让复杂导航更直接'],['04','9 → 14','让能力增长有秩序']].map(([n,title,copy],i)=>`<button type="button" data-g2-focus="${i}"><small>${n} / UPGRADE</small><strong>${title}</strong><span>${copy}<i>↗</i></span></button>`).join('')}</div>
    <dl class="case-meta"><div><dt>项目领域</dt><dd>智能学习硬件 · Linux 设备端体验</dd></div><div><dt>本人工作范围</dt><dd>${scope}</dd></div></dl>
    <section class="g2-overview" aria-labelledby="g2-overview-title"><div><p class="eyebrow">A FIRST LOOK</p><h2 id="g2-overview-title">四屏之间，看见二代。</h2><p>功能、词书、听力与国际教育，各有自己的位置。先上下滑动，看看首页如何组织。</p></div><div class="g2-overview-stage g2-ui" data-g2-overview tabindex="0" role="region" aria-label="四屏首页总览，上下方向键或上下拖动切屏">${files.map((f,i)=>`<div class="g2-overview-slide" data-g2-slide="${i}"${i?' hidden':''}>${img('gen2-desktop-'+f,screens[i])}</div>`).join('')}</div><div class="g2-screen-tabs" role="group" aria-label="四屏总览">${screens.map((s,i)=>`<button type="button" data-g2-overview-tab="${i}" aria-pressed="${i===0}"><small>0${i+1}</small>${s}</button>`).join('')}</div><p class="g2-caption" data-g2-overview-caption aria-live="polite">01 / 功能首页 · 高频操作集中呈现，同类功能可横向浏览。</p><p class="g2-subtle">上下拖动看四屏 · 点击下方编号直接切换</p></section>`;
  }
  function background() {
    return `<section class="case-section" id="case-background"><p class="eyebrow">01 / FROM CHANGE TO STRATEGY</p><h2 data-case-heading tabindex="-1">从硬件升级，到体验重构</h2><p>变化首先是设计条件的变化。我把屏幕、显示能力、系统与功能范围逐项拆开，再决定哪些体验应该重新设计。</p><div class="g2-upgrade-grid" aria-label="升级与设计策略">
    <article class="g2-upgrade-card"><div class="g2-card-heading"><span>01</span><h3>屏幕更大，重新分配空间</h3></div><div class="g2-screen-comparison"><div><span>一代</span><div class="g2-gen1-outline"><i></i><i></i><i></i></div></div><span aria-hidden="true">↗</span><div><span>二代</span><div class="g2-gen2-outline"><i></i><i></i><i></i></div></div></div><p>让主要内容获得更充分的展示区域，重新安排标题、内容和就近操作的位置。</p><small>外观比例示意，非实际物理尺寸。</small></article>
    <article class="g2-upgrade-card"><div class="g2-card-heading"><span>02</span><h3>分辨率更高，书封不必写满</h3></div><div class="g2-cover-comparison"><div><span>一代 · 放大标题以便辨认</span>${img('gen2-cover-before-a','一代方形词书封面示例')}${img('gen2-cover-before-b','一代方形词书封面示例二')}</div><div><span>二代 · 留出更多内容层次</span>${img('gen2-cover-after-a','二代书籍式封面示例')}${img('gen2-cover-after-b','二代书籍式封面示例二')}</div></div><p>更清晰的显示让书名不必占满封面。保留可读性的同时，可以呈现更丰富的版式与内容层次。</p></article>
    <article class="g2-upgrade-card g2-system-card"><div class="g2-card-heading"><span>03</span><h3>系统与芯片升级，让导航更直接</h3></div><p>新的系统能力支持更丰富的导航组织。在查词中，将词典选择与词性定位拆成两级，让长内容可以快速到达。</p><div class="g2-navigation-demo"><div class="g2-ui g2-navigation-screen"><div class="g2-nav-content" data-g2-nav-content>${img('g2-source-oxford','double 牛津长释义原始界面')}</div><button type="button" class="g2-nav-trigger" data-g2-nav-toggle aria-expanded="false" aria-controls="g2-word-navigation">打开导航</button><div class="g2-word-navigation g2-source-navigation" id="g2-word-navigation" hidden>${img('g2-source-nav','二代两级快捷导航原始界面')}<div class="g2-nav-hotspots"><button type="button" data-g2-source-dict="0" aria-label="选择牛津高阶词典"></button><button type="button" data-g2-source-dict="1" aria-label="展开牛津内容导航"></button><button type="button" data-g2-source-jump="145" aria-label="定位词语辨析"></button><button type="button" data-g2-source-jump="224" aria-label="定位两倍释义"></button><button type="button" data-g2-source-jump="448" aria-label="定位成双释义"></button></div></div></div><p class="g2-caption" data-g2-nav-caption aria-live="polite">试试打开导航 → 查看词典分组 → 定位释义。</p></div><small>原始导航 UI · 可点击导航分组与内容，定位到对应释义。</small></article>
    <article class="g2-upgrade-card g2-growth-card"><div class="g2-card-heading"><span>04</span><h3>功能变多，先确定体验的骨架</h3></div><div class="g2-growth-number"><span>9</span><i>→</i><strong>14</strong></div><p>十二项基础功能进入主系统，国际教育新增精听跟读与自由练习。将操作、资源与学习任务分层，再决定它们在首页的位置。</p><a href="#case-architecture" data-g2-anchor="case-architecture">看看导航如何组织 ↓</a></article></div>
    <div class="g2-process"><span>我的推进路径</span><ol><li>梳理变化</li><li>重建架构</li><li>确认核心设计目标</li><li>交付落地</li></ol></div></section>`;
  }
  function architecture() {
    return `<section class="case-section" id="case-architecture"><p class="eyebrow">02 / INFORMATION ARCHITECTURE</p><h2 data-case-heading tabindex="-1">功能增长，入口保持清晰</h2><p>首页既要承接功能，也要承接内容。我的思考从“什么是操作，什么是资源”开始，将高频任务、已下载内容与新增学习场景分开组织。</p><div class="g2-architecture-tabs" role="tablist" aria-label="导航设计策略">${['操作入口','内容资源','新增学习任务'].map((s,i)=>`<button type="button" role="tab" id="g2-architecture-tab-${i}" data-g2-architecture="${i}" aria-selected="${i===0}" aria-controls="g2-architecture-panel" tabindex="${i===0?0:-1}">0${i+1} / ${s}</button>`).join('')}</div><div class="g2-architecture-panel" id="g2-architecture-panel" role="tabpanel" aria-labelledby="g2-architecture-tab-0" tabindex="0"></div><div class="g2-layer-principles"><div><small>层级策略 01</small><strong>任务放前面</strong><p>首屏聚焦高频学习场景，明确第一步做什么。</p></div><div><small>层级策略 02</small><strong>同类能力归组</strong><p>词书与听力各自承接商店入口和已下载资源。</p></div><div><small>层级策略 03</small><strong>操作放在内容附近</strong><p>在当前任务中完成选择，减少往返与页面跳转。</p></div></div></section>`;
  }
  function components() {
    return `<section class="case-section" id="case-components"><p class="eyebrow">03 / DESIGN LANGUAGE</p><div class="g2-section-lead"><h2 data-case-heading tabindex="-1">统一的规则，<br>容纳更多变化。</h2><p>从显示层级到列表、分类与目录，将共用的界面结构整理为组件。不同模块共享规则，也保留各自的内容节奏。</p></div>
    <div class="g2-system-foundation"><div class="g2-type-sample"><small>TYPOGRAPHY</small><strong class="g2-live-type"><span lang="zh-CN">学习</span> <span lang="en">Aa</span></strong><span>Noto Sans SC / Roboto</span><div class="g2-weight-options" role="group" aria-label="同时切换中英文字重"><button type="button" data-g2-weight="400" aria-pressed="true">Regular</button><button type="button" data-g2-weight="500" aria-pressed="false">Medium</button><button type="button" data-g2-weight="700" aria-pressed="false">Bold</button></div><span class="g2-weight-caption" aria-live="polite">Regular · 400 · 中英文同步</span><p>中文与英文字体、不同层级的字号与字重，共同建立阅读秩序。</p></div><div class="g2-palette"><small>DEVICE PALETTE</small>${[['000000','背景'],['25252C','内容层'],['32323F','浮层'],['0DE6A3','高亮'],['FD6100','强调']].map(([hex,label])=>`<button type="button" data-g2-color="${hex}" aria-label="查看${label}色 #${hex}" style="--swatch:#${hex}"><span></span><strong>${label}</strong><small>#${hex}</small></button>`).join('')}<p data-g2-color-note aria-live="polite">点击色块，看看它在设备 UI 中的用途。</p></div></div>
    <div class="g2-component-playground"><div class="g2-component-copy"><span class="g2-kicker">COMPONENT EXPLORER</span><h3>一套组件，<br>多种内容组织。</h3><p>切换线框结构，看看同一套组件如何组织列表、卡片与目录。</p><div class="g2-component-tabs" role="group" aria-label="选择二代组件结构">${[['列表','list'],['全宽列表','full-list'],['网格','grid'],['分类','categories'],['双列目录','two-columns']].map(([label,file],i)=>`<button type="button" data-g2-component="${file}" aria-pressed="${i===0}">${label}</button>`).join('')}</div></div><div class="g2-component-canvas"><div class="g2-ui g2-component-screen" data-g2-component-screen tabindex="0" role="region" aria-label="二代组件布局线框原型">${wireframe('list')}</div><p class="g2-caption" data-g2-component-caption aria-live="polite">01 / 列表 · 同类条目沿同一轴线排列。</p><span class="g2-component-source">结构示意 · 非最终视觉稿 · 640 × 172</span></div></div>
    <div class="g2-gallery-heading"><h3>让界面自己说话。</h3><div><button type="button" data-g2-gallery-shuffle>换一组界面 ↻</button><span>横向浏览 · 点击放大</span></div></div><div class="g2-screen-gallery" tabindex="0" role="region" aria-label="二代界面画廊，可横向滚动或拖动"></div><dialog class="g2-zoom-dialog" aria-labelledby="g2-zoom-title"><div class="g2-zoom-heading"><h3 id="g2-zoom-title"></h3><button type="button" data-g2-zoom-close aria-label="关闭界面预览">关闭 ×</button></div><div class="g2-ui g2-zoom-frame"></div><p>二代原始 UI · 保持 640 × 172 可视窗口比例</p></dialog></section>`;
  }
  function solution() {
    return `<section class="case-section" id="case-solution"><p class="eyebrow">04 / HARDWARE MEETS SOFTWARE</p><h2 data-case-heading tabindex="-1">触屏与实体键，共同完成交互</h2><p>在同一支笔上，触屏负责浏览、选择和内容操作；实体 Home 键负责高频返回与助手入口。两种方式相互配合，让用户在任务之间切换。</p><div class="g2-interaction-heading"><span>01 / TOUCH</span><h3>左右浏览，顶部下拉</h3><p>在屏幕中部左右拖动切换引导页；从顶部向下拖动，打开控制中心。</p></div><div class="g2-touch-demo"><div class="g2-ui" data-g2-touch tabindex="0" role="region" aria-label="触屏交互示范，左右方向键切换引导，PageDown 打开控制中心"></div><div class="g2-text-controls"><button type="button" data-g2-touch-prev>← 上一页</button><span data-g2-touch-label aria-live="polite"></span><button type="button" data-g2-touch-next>下一页 →</button><button type="button" data-g2-control>顶部下拉 ↓</button><button type="button" data-g2-control-close hidden>收起控制中心 ↑</button></div><p class="g2-subtle">引导页为原始 UI；控制中心内的 Wi-Fi、播放和亮度可点击体验。</p></div>
    <div class="g2-interaction-heading"><span>02 / HOME</span><h3>短按回首页，长按进入助手</h3><p>试试屏幕右侧的实体 Home 键。进入助手后，还需要点击麦克风开始说话，再次点击手动结束。</p></div><div class="g2-home-demo"><div class="g2-home-device"><div class="g2-ui" data-g2-home-screen></div><button type="button" class="pen-home" data-g2-home aria-label="示范 Home 键：短按回首页，长按进入助手；Shift 加 Enter 进入助手"><span></span></button><span class="g2-home-label">Home</span></div><div class="g2-text-controls"><button type="button" data-g2-home-task>回到学习任务</button><button type="button" data-g2-longpress>演示长按 Home</button><button type="button" data-g2-home-back hidden>返回上一层</button></div><p class="g2-caption" data-g2-home-caption aria-live="polite">当前是背单词任务。短按 Home，回到功能首页。</p><p class="g2-subtle">语音识别与 AI 处理期间，短按 Home 保持当前页，无额外反馈。语音过程为固定示例。</p></div></section>`;
  }
  function mount(host, signal) {
    const on = (node, type, fn, options = {}) => node?.addEventListener(type, fn, { ...options, signal });
    const q = s => host.querySelector(s);
    const qa = s => [...host.querySelectorAll(s)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let architectureRequest = 0;
    let desktop = 0, architectureTab = 0, touch = 1, control = false, wifi = true, playing = true, brightness = 80;
    let homeView = 'task', previousHome = 'task', homeTimer, responseTimer, held = false;
    const descriptions = ['高频操作集中呈现，同类功能可横向浏览。','商店入口与已下载词书放在一起。','听力资源独立呈现，连接下载与播放。','我的教材与自由练习，承接新增学习任务。'];
    function selectDesktop(index, delta = 1, offset = 0) {
      const old = q(`[data-g2-slide="${desktop}"]`);
      const nextIndex = (index + 4) % 4;
      const next = q(`[data-g2-slide="${nextIndex}"]`);
      const outgoing = next !== old && !reduced ? old.cloneNode(true) : null;
      desktop = nextIndex;
      qa('[data-g2-slide]').forEach(s => { s.hidden = s !== next; s.style.transform = ''; });
      if (!reduced && next !== old) next.animate([{ transform: `translateY(calc(${delta * 100}% + ${offset}px))` }, { transform: 'translateY(0)' }], { duration: 360, easing: 'cubic-bezier(.22,.72,.26,1)' });
      if(outgoing){outgoing.removeAttribute('data-g2-slide');outgoing.removeAttribute('hidden');outgoing.inert=true;outgoing.setAttribute('aria-hidden','true');outgoing.classList.add('g2-overview-outgoing');q('[data-g2-overview]').append(outgoing);outgoing.animate([{transform:`translateY(${offset}px)`},{transform:`translateY(${-delta*100}%)`}],{duration:360,easing:'cubic-bezier(.22,.72,.26,1)'}).finished.then(()=>outgoing.remove()).catch(()=>outgoing.remove());}
      qa('[data-g2-overview-tab]').forEach((b,i)=>b.setAttribute('aria-pressed', String(i===desktop)));
      q('[data-g2-overview-caption]').textContent = `0${desktop+1} / ${screens[desktop]} · ${descriptions[desktop]}`;
    }
    async function selectArchitecture(index) {
      const request = ++architectureRequest;
      architectureTab = index;
      qa('[data-g2-architecture]').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;});
      const content = [
        `<div><h3>十二项能力，先按任务归组</h3><p>将基础操作集中在功能首页，优先呈现查词、背词与听力，其他同类能力延续横向浏览。</p><div class="g2-function-list">${functions.map(n=>`<span>${n}</span>`).join('')}</div></div><div>${pan('g2-source-home','十二项功能完整原稿',32)}<p class="g2-subtle">自动向左浏览十二项功能 · 悬停或聚焦暂停</p></div>`,
        `<div><h3>商店入口 + 已下载资源</h3><p>把词书与听力放回各自的内容环境：前面是内容获取，后面是已下载资源，减少在功能列表里寻找内容。</p></div><div>${pan('g2-source-books','词书商店与已下载词书',30)}${pan('g2-source-listening','听力商店与已下载听力',45)}</div>`,
        `<div><h3>新的学习场景，独立承接</h3><p>国际教育新增精听跟读与自由练习。以“我的教材”和“自由练习”组织入口，避免继续叠加在基础功能中。</p></div><div>${frame('g2-source-international','国际教育的我的教材与自由练习，无鼠标原稿')}</div>`
      ];
      const nextPanel=document.createElement('div');nextPanel.innerHTML=content[index];
      await Promise.all([...nextPanel.querySelectorAll('img')].map(img=>img.decode().catch(()=>{})));
      if(signal.aborted||request!==architectureRequest)return;
      q('#g2-architecture-panel').replaceChildren(...nextPanel.childNodes);
      q('#g2-architecture-panel').setAttribute('aria-labelledby','g2-architecture-tab-'+index);
    }
    const touchFiles = ['gen2-guide-dictionary','gen2-guide-books','gen2-guide-listening'];
    function drawTouch(delta = 0) {
      const screen = q('[data-g2-touch]');
      screen.innerHTML = img(control?'gen2-control-original':touchFiles[touch],control?'控制中心原始 UI':`原始引导页：${['权威词典','权威词书','权威听力'][touch]}`)+(control?`<div class="g2-control-hotspots"><button type="button" data-g2-wifi aria-label="切换 Wi-Fi" aria-pressed="${wifi}"></button><button type="button" data-g2-play aria-label="${playing?'暂停':'播放'}演示"></button><input type="range" min="30" max="100" value="${brightness}" data-g2-brightness aria-label="调整演示屏幕亮度"></div>`:'');
      screen.style.filter=`brightness(${.6+brightness/250})`;
      if(delta&&!reduced)screen.firstElementChild.animate([{transform:`translateX(${delta*100}%)`},{transform:'translateX(0)'}],{duration:300,easing:'ease-out'});
      q('[data-g2-touch-label]').textContent=control?`控制中心 · Wi-Fi ${wifi?'开启':'关闭'} · ${playing?'播放中':'已暂停'}`:`0${touch+1} / ${['权威词典','权威词书','权威听力'][touch]}`;
      q('[data-g2-control-close]').hidden=!control;
      q('[data-g2-touch-prev]').disabled=control||touch===0;
      q('[data-g2-touch-next]').disabled=control||touch===2;
    }
    const busyHome=()=>['recognizing','thinking'].includes(homeView);
    function drawHome() {
      const screen=q('[data-g2-home-screen]');
      let copy;
      if(homeView==='task'){screen.innerHTML=img('g2-source-plan','背单词学习计划原始 UI');copy='当前是背单词任务。短按 Home，回到功能首页。';}
      else if(homeView==='desktop'){screen.innerHTML=img('gen2-desktop-home-clean','二代功能首页原始 UI');copy='已回到功能首页。长按 Home，进入语音助手。';}
      else if(homeView==='assistant'){screen.innerHTML=img('gen2-assistant-original','语音助手首页原始 UI')+'<button type="button" class="g2-mic-hotspot" data-g2-mic aria-label="点击麦克风开始说话"></button>';copy='已进入助手，还未收音。点击屏幕右下方麦克风开始。';}
      else {const labels={recording:'正在收音…',recognizing:'正在识别…',thinking:'AI 处理中…',answer:'better：更好的；更好地。'};screen.innerHTML=`<div class="g2-assistant-state"><small>语音状态示意</small><strong>${labels[homeView]}</strong>${homeView==='recording'?'<button type="button" data-g2-mic>结束说话</button>':homeView==='answer'?'<button type="button" data-g2-mic>再次提问</button>':'<span class="g2-loading" aria-hidden="true"></span>'}</div>`;copy=homeView==='recording'?'再次点击麦克风，手动结束收音。':homeView==='answer'?'固定回答示例。现在短按 Home，可回到功能首页。':'请稍候，当前为加载状态。';}
      q('[data-g2-home-caption]').textContent=copy;
      q('[data-g2-home-back]').hidden=!['assistant','recording','answer'].includes(homeView);
    }
    function home(short=true){if(busyHome())return;if(short)homeView='desktop';else{if(['assistant','recording','answer'].includes(homeView))return;previousHome=homeView;homeView='assistant';}drawHome();}
    function mic(){if(homeView==='assistant'||homeView==='answer'){homeView='recording';drawHome();}else if(homeView==='recording'){homeView='recognizing';drawHome();responseTimer=setTimeout(()=>{homeView='thinking';drawHome();responseTimer=setTimeout(()=>{homeView='answer';drawHome();},1400);},1000);}}
    on(host,'click',e=>{
      const b=e.target.closest('button,a');if(!b)return;
      if(b.hasAttribute('data-g2-overview-tab'))selectDesktop(Number(b.dataset.g2OverviewTab));
      if(b.hasAttribute('data-g2-architecture'))selectArchitecture(Number(b.dataset.g2Architecture));
      if(b.hasAttribute('data-g2-nav-toggle')){const panel=q('#g2-word-navigation');panel.hidden=!panel.hidden;b.setAttribute('aria-expanded',String(!panel.hidden));}
      if(b.hasAttribute('data-g2-touch-prev')||b.hasAttribute('data-g2-touch-next')){const delta=b.hasAttribute('data-g2-touch-next')?1:-1;touch=Math.max(0,Math.min(2,touch+delta));drawTouch(delta);}
      if(b.hasAttribute('data-g2-control')||b.hasAttribute('data-g2-control-close')){control=b.hasAttribute('data-g2-control');drawTouch();}
      if(b.hasAttribute('data-g2-wifi')){wifi=!wifi;drawTouch();}
      if(b.hasAttribute('data-g2-play')){playing=!playing;drawTouch();}
      if(b.hasAttribute('data-g2-home-task')&&!busyHome()){homeView='task';drawHome();}
      if(b.hasAttribute('data-g2-longpress'))home(false);
      if(b.hasAttribute('data-g2-home-back')&&!busyHome()){homeView=previousHome;drawHome();}
      if(b.hasAttribute('data-g2-mic'))mic();
      if(b.hasAttribute('data-g2-anchor')){e.preventDefault();q('#'+b.dataset.g2Anchor)?.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});}
    });
    on(q('[data-g2-touch]'),'input',e=>{if(e.target.matches('[data-g2-brightness]')){brightness=Number(e.target.value);q('[data-g2-touch]').style.filter=`brightness(${.6+brightness/250})`;}});
    on(q('.g2-architecture-tabs'),'keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const index=e.key==='Home'?0:e.key==='End'?2:(architectureTab+(e.key==='ArrowRight'?1:2))%3;selectArchitecture(index);q(`[data-g2-architecture="${index}"]`).focus();});
    const overview=q('[data-g2-overview]');let drag;
    on(overview,'pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};overview.setPointerCapture(e.pointerId);});
    on(overview,'pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dy=e.clientY-drag.y,delta=dy<0?1:-1;const next=q(`[data-g2-slide="${(desktop+delta+4)%4}"]`);qa('[data-g2-slide]').forEach(s=>s.hidden=s!==next&&s!==q(`[data-g2-slide="${desktop}"]`));q(`[data-g2-slide="${desktop}"]`).style.transform=`translateY(${dy}px)`;next.style.transform=`translateY(calc(${delta*100}% + ${dy}px))`;});
    const resetDrag=()=>{drag=null;qa('[data-g2-slide]').forEach((s,i)=>{s.hidden=i!==desktop;s.style.transform='';});};
    on(overview,'pointerup',e=>{if(!drag)return;const dy=e.clientY-drag.y,dx=e.clientX-drag.x;drag=null;if(Math.abs(dy)>24&&Math.abs(dy)>Math.abs(dx))selectDesktop(desktop+(dy<0?1:-1),dy<0?1:-1,dy);else resetDrag();});
    on(overview,'pointercancel',resetDrag);on(overview,'lostpointercapture',resetDrag);
    on(overview,'keydown',e=>{if(!['ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();selectDesktop(desktop+(e.key==='ArrowDown'?1:-1),e.key==='ArrowDown'?1:-1);});
    let touchDrag;
    const touchScreen=q('[data-g2-touch]');
    on(touchScreen,'pointerdown',e=>{if(e.button!==0||e.target.closest('button,input'))return;const r=touchScreen.getBoundingClientRect();touchDrag={x:e.clientX,y:e.clientY,id:e.pointerId,top:e.clientY-r.top<Math.max(12,r.height*.16)};touchScreen.setPointerCapture(e.pointerId);});
    on(touchScreen,'pointerup',e=>{if(!touchDrag)return;const d=touchDrag;touchDrag=null;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(d.top&&dy>24){control=true;drawTouch();}else if(control&&dy< -24){control=false;drawTouch();}else if(!control&&Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy)){const delta=dx<0?1:-1;touch=Math.max(0,Math.min(2,touch+delta));drawTouch(delta);}});
    on(touchScreen,'pointercancel',()=>{touchDrag=null;});
    on(touchScreen,'keydown',e=>{if(e.target!==touchScreen)return;if(['ArrowLeft','ArrowRight'].includes(e.key)&&!control){e.preventDefault();const delta=e.key==='ArrowRight'?1:-1;touch=Math.max(0,Math.min(2,touch+delta));drawTouch(delta);}if(e.key==='PageDown'){e.preventDefault();control=true;drawTouch();}if(e.key==='Escape'&&control){e.preventDefault();control=false;drawTouch();}});
    const homeButton=q('[data-g2-home]');
    on(homeButton,'pointerdown',e=>{if(e.button!==0)return;held=false;homeButton.setPointerCapture(e.pointerId);homeTimer=setTimeout(()=>{held=true;home(false);},600);});
    for(const type of ['pointerup','lostpointercapture'])on(homeButton,type,()=>clearTimeout(homeTimer));
    on(homeButton,'pointercancel',()=>{clearTimeout(homeTimer);held=true;});
    on(homeButton,'click',()=>{if(!held)home();held=false;});
    on(homeButton,'keydown',e=>{if(e.key==='Enter'&&e.shiftKey){e.preventDefault();home(false);}});
    signal.addEventListener('abort',()=>{clearTimeout(homeTimer);clearTimeout(responseTimer);},{once:true});
    selectArchitecture(0);drawTouch();drawHome();
    root.Gen2Editorial?.mount(host, signal);
  }
  const api={intro,background,architecture,components,solution,mount,wireframe};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.Gen2Prelude=api;
})(typeof window==='object'?window:globalThis);
