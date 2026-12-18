(function(root){
 'use strict';
 const gallery=[
  ['g2-source-scan','查词翻译 / 扫描与键盘入口'],['g2-source-plan','背单词 / 学习计划'],['g2-source-player','听力宝 / 播放'],['gen2-assistant-original','语音助手 / 首页'],['g2-source-keyboard','查词翻译 / 键盘输入'],['gen2-control-original','系统 / 控制中心'],
  ['g2-source-nav','查词翻译 / 两级导航'],['g2-source-player-settings','听力宝 / 侧滑设置'],['gen2-learning','背单词 / 单词学习'],['gen2-reading','听力宝 / 逐句跟读'],['gen2-score','听力宝 / 评分反馈'],['g2-source-international','国际教育 / 学习入口']
 ];
 const img=(file,alt)=>`<img src="${window.PortfolioImage('assets/'+file+'.png')}" alt="${alt}" draggable="false">`;
 function mount(host,signal){
  const q=s=>host.querySelector(s),qa=s=>[...host.querySelectorAll(s)];
  const on=(el,type,fn,opts={})=>el?.addEventListener(type,fn,{...opts,signal});
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const scroll=el=>el?.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'center'});
  let batch=0,lastOpener,frame,drag,preventGalleryClick=false;
  const cards=qa('.g2-upgrade-card');
  cards.forEach((card,i)=>{card.dataset.g2StrategyCard=String(i);const h=card.querySelector('.g2-card-heading h3');const title=h.textContent;h.innerHTML=`<button type="button" data-g2-strategy="${i}" aria-pressed="${i===0}">${title}<span aria-hidden="true">↗</span></button>`;});
  function focusCard(index,move=false){cards.forEach((card,i)=>{card.classList.toggle('is-focused',i===index);card.querySelector('[data-g2-strategy]')?.setAttribute('aria-pressed',String(i===index));});qa('[data-g2-focus]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));if(move)scroll(cards[index]);}
  focusCard(0);
  const comparison=q('.g2-screen-comparison');
  comparison?.insertAdjacentHTML('afterend','<label class="g2-size-control">拖动，看看空间变化 <input type="range" min="0" max="100" value="100" data-g2-size aria-label="演示屏幕空间升级"><span>升级后</span></label>');
  on(q('[data-g2-size]'),'input',e=>{const n=Number(e.target.value)/100;q('.g2-gen2-outline').style.setProperty('--screen-growth',.68+n*.32);e.target.nextElementSibling.textContent=n>.65?'升级后':n<.3?'比较中':'空间展开中';});
  function drawGallery(){q('.g2-screen-gallery').innerHTML=gallery.slice(batch*6,batch*6+6).map(([file,title],i)=>`<button type="button" class="g2-gallery-card" data-g2-zoom="${batch*6+i}" aria-label="放大${title}"><span class="g2-gallery-index">${String(batch*6+i+1).padStart(2,'0')}</span><div class="g2-ui">${img(file,title)}</div><span class="g2-gallery-card-label">${title}<i>↗</i></span></button>`).join('');q('.g2-screen-gallery').scrollLeft=0;}
  drawGallery();
  const dialog=q('.g2-zoom-dialog');
  function closeZoom(){if(dialog.open)dialog.close();lastOpener?.focus({preventScroll:true});}
  function showZoom(index,opener){const [file,title]=gallery[index];lastOpener=opener;q('#g2-zoom-title').textContent=title;q('.g2-zoom-frame').innerHTML=img(file,title);dialog.showModal();q('[data-g2-zoom-close]').focus();}
  on(dialog,'cancel',e=>{e.preventDefault();e.stopPropagation();closeZoom();});
  on(dialog,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeZoom();}});
  on(dialog,'click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)closeZoom();}});
  on(host,'click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-g2-focus'))focusCard(Number(b.dataset.g2Focus),true);
   if(b.hasAttribute('data-g2-strategy'))focusCard(Number(b.dataset.g2Strategy));
   if(b.hasAttribute('data-g2-component')){
    const file=b.dataset.g2Component;const labels={list:'列表 · 同类条目沿同一轴线排列。','full-list':'全宽列表 · 内容获得更充分的横向空间。',grid:'网格 · 同级内容并列呈现。',categories:'分类 · 用图文结构组织内容分组。','two-columns':'双列目录 · 在同一屏中并列浏览条目。'};
    qa('[data-g2-component]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    q('[data-g2-component-screen]').innerHTML=root.Gen2Prelude.wireframe(file);q('[data-g2-component-screen]').scrollTop=0;
    q('[data-g2-component-caption]').textContent=`0${qa('[data-g2-component]').indexOf(b)+1} / ${labels[file]}`;
    if(!motion.matches)q('[data-g2-component-screen]').animate([{opacity:.5,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:250,easing:'ease-out'});
   }
   if(b.hasAttribute('data-g2-weight')){const weight=b.dataset.g2Weight;q('.g2-live-type').style.setProperty('--g2-type-weight',weight);qa('[data-g2-weight]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));q('.g2-weight-caption').textContent=b.textContent+' · '+weight+' · 中英文同步';}
   if(b.hasAttribute('data-g2-color')){const labels={'000000':'黑色背景，承托内容并保持视觉聚焦。','25252C':'内容层，用于列表、卡片等基本容器。','32323F':'更高一级的界面层次，区分浮层与背景。','0DE6A3':'高亮色，用于当前选中项与关键信息。','FD6100':'强调色，为重要操作和提示提供识别。'};q('[data-g2-color-note]').textContent=labels[b.dataset.g2Color];qa('[data-g2-color]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}
   if(b.hasAttribute('data-g2-gallery-shuffle')){batch=1-batch;drawGallery();}
   if(b.hasAttribute('data-g2-zoom'))showZoom(Number(b.dataset.g2Zoom),b);
   if(b.hasAttribute('data-g2-zoom-close'))closeZoom();
   if(b.hasAttribute('data-g2-nav-toggle')){b.textContent=q('#g2-word-navigation').hidden?'打开导航':'关闭导航';}
   if(b.hasAttribute('data-g2-source-dict')){const alternate=b.dataset.g2SourceDict==='1';q('#g2-word-navigation > img').src='assets/g2-source-nav'+(alternate?'-alt':'')+'.png';q('[data-g2-nav-caption]').textContent=alternate?'已展开内容导航，点击右侧项目定位释义。':'词典分组与内容层级同时可见。';}
   if(b.hasAttribute('data-g2-source-jump')){const content=q('[data-g2-nav-content]');content.scrollTo({top:Number(b.dataset.g2SourceJump)/640*content.clientWidth,behavior:motion.matches?'instant':'smooth'});q('#g2-word-navigation').hidden=true;q('[data-g2-nav-toggle]').setAttribute('aria-expanded','false');q('[data-g2-nav-toggle]').textContent='打开导航';q('[data-g2-nav-caption]').textContent='已定位原稿释义：'+({'145':'词语辨析','224':'两倍','448':'成双'}[b.dataset.g2SourceJump]);}
  });
  const strip=q('.g2-screen-gallery');
  on(strip,'pointerdown',e=>{if(e.button!==0||e.pointerType!=='mouse')return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:strip.scrollLeft,moved:false};});
  on(strip,'pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)){drag.moved=true;strip.setPointerCapture(e.pointerId);strip.classList.add('is-dragging');}if(drag.moved){e.preventDefault();strip.scrollLeft=drag.left-dx;}});
  const endDrag=()=>{if(drag?.moved)preventGalleryClick=true;drag=null;strip.classList.remove('is-dragging');};
  on(strip,'pointerup',endDrag);on(strip,'pointercancel',endDrag);on(strip,'lostpointercapture',endDrag);
  on(strip,'click',e=>{if(preventGalleryClick){preventGalleryClick=false;if(e.detail>0){e.preventDefault();e.stopPropagation();}}},{capture:true});
  on(strip,'pointerdown',()=>{preventGalleryClick=false;});
  const product=q('[data-g2-product]');
  on(product,'pointermove',e=>{if(e.pointerType==='touch'||motion.matches)return;const r=product.getBoundingClientRect();cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{product.style.setProperty('--product-x',((e.clientX-r.x)/r.width-.5)*10+'deg');product.style.setProperty('--product-y',((e.clientY-r.y)/r.height-.5)*-8+'deg');});});
  on(product,'pointerleave',()=>{cancelAnimationFrame(frame);product.style.setProperty('--product-x','0deg');product.style.setProperty('--product-y','0deg');});
  const revealTargets=qa('.g2-section-lead,.g2-upgrade-card,.g2-architecture-panel,.g2-component-playground,.g2-system-foundation,.g2-interaction-heading,.gen2-delivery');
  let observer;
  if('IntersectionObserver' in root){observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('g2-entered');observer.unobserve(entry.target);}}),{rootMargin:'0px 0px -30px 0px',threshold:.08});revealTargets.forEach(el=>{el.classList.add('g2-reveal');observer.observe(el);});}
  function reduceChanged(){if(motion.matches){observer?.disconnect();revealTargets.forEach(el=>el.classList.add('g2-entered'));product.style.setProperty('--product-x','0deg');product.style.setProperty('--product-y','0deg');}}
  on(motion,'change',reduceChanged);reduceChanged();
  signal.addEventListener('abort',()=>{observer?.disconnect();cancelAnimationFrame(frame);if(dialog.open)dialog.close();},{once:true});
  root.Gen2MotionStory?.mount(host,signal);
  root.Gen2AutoPanels?.mount(host,signal);
  root.Gen2Revision?.mount(host,signal);
 }
 const api={mount};if(typeof module==='object'&&module.exports)module.exports=api;else root.Gen2Editorial=api;
})(typeof window==='object'?window:globalThis);
