(function(root){
 'use strict';
 const image=(f,a)=>`<img src="${window.PortfolioImage('assets/'+f+'.png')}" alt="${a}" draggable="false">`;
 const screen=(f,a)=>`<div class="g2-ui rev-screen">${image(f,a)}</div>`;
 // Original book covers supplied as independent exports. Interleave colors and content types;
 // all 24 are represented exactly once in the continuous shelf.
 const bookCovers=[
  [4,'TOEFL 直通托福学科2000词'],[10,'英语三年级上册'],[5,'彩虹兔 我的第一个图书馆'],
  [24,'英语必修第一册'],[13,'快乐英语 第三册'],[2,'TOEFL Junior 标准词汇表'],
  [21,'哈利·波特与魔法石'],[8,'POP A to Z 配套词书'],[16,'英语三年级上册 广东版'],
  [23,'英语一年级上册 北京版'],[11,'英语三年级上册 北师大版'],[9,'英语一年级上册 牛津上海版'],
  [18,'纳尼亚传奇 魔法师的侄子'],[19,'英语八年级下册'],[15,'英语一年级上册 冀教版'],
  [6,'英语五年级上册'],[3,'KET 核心词汇'],[14,'英语三年级上册 冀教版'],
  [7,'英语一年级上册 人教一起'],[22,'英语四年级下册'],[20,'粉色词书封面'],
  [12,'英语一年级上册 北师大版'],[17,'英语三年级下册'],[1,'英语四年级下册 辽师大版']
 ];
 const bookFile=id=>'gen2-book-cover-'+String(id).padStart(2,'0')+'.png';
 const bookClamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const bookOffset=(index,position,count=bookCovers.length)=>((index-position+count/2)%count+count)%count-count/2;
 const bookScale=distance=>{const a=Math.abs(distance);return 1.10+.29*Math.exp(-a*a*.9)-Math.min(a*.04,.24);};
 function bookShelfHTML(){
  return `<div class="rev-book-shelf" aria-label="代表性词书封面">
   <div class="rev-book-scene" tabindex="0" role="region" aria-label="词书封面弧形书架，可左右拖动或使用方向键浏览">
    ${bookCovers.map(([id,title],i)=>`<button type="button" class="rev-book-card" data-book-index="${i}" tabindex="-1" aria-label="${title}"><img src="${window.PortfolioImage('assets/'+bookFile(id))}" loading="lazy" width="111" height="140" alt="${title}" draggable="false" decoding="async"></button>`).join('')}
   </div>
   <div class="rev-book-controls"><span>左右拖动浏览封面</span><button type="button" data-book-pause aria-pressed="false">暂停自动浏览</button></div>
  </div>`;
 }
 function mountBookShelf(host,signal){
  const shelf=host.querySelector('.rev-book-shelf');if(!shelf)return;
  const scene=shelf.querySelector('.rev-book-scene'),cards=[...scene.querySelectorAll('[data-book-index]')],pause=shelf.querySelector('[data-book-pause]');
  const count=cards.length,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let pos=4,target=null,spread=reduced.matches?1:.2,visible=false,hover=false,focused=false,stopped=false,frame=0,last=0,idleUntil=0,drag=null,suppressClickUntil=0;
  function spacing(){return bookClamp((cards[0]?.offsetWidth||111)*.86,52,96);}
  function paint(){
   const w=scene.clientWidth,step=spacing();
   if(!w)return;
   const reach=(w/2)/step+1.05;
   cards.forEach((card,index)=>{
    const d=bookOffset(index,pos,count),a=Math.abs(d);
    const show=a<reach;
    card.style.visibility=show?'visible':'hidden';
    card.setAttribute('aria-hidden',String(!show));
    card.style.pointerEvents=show?'':'none';
    if(!show)return;
    const x=d*step*spread,y=Math.min(86,Math.pow(a,1.65)*4.5)*spread;
    const angle=bookClamp(d*2.8,-17,17)*spread;
    const scale=bookScale(d);
    const opacity=bookClamp((reach-a)/.7,0,1);
    card.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,0) rotate(${angle}deg) scale(${scale})`;
    card.style.zIndex=String(100-Math.round(a*8));
    card.style.opacity=String(opacity);
   });
  }
  function schedule(){if(!frame&&visible&&!document.hidden&&!signal.aborted)frame=requestAnimationFrame(tick);}
  function tick(now){
   frame=0;if(signal.aborted||!visible||document.hidden){last=0;return;}
   const dt=last?Math.min(40,now-last):16;last=now;
   if(reduced.matches)spread=1;
   else if(spread<1)spread=Math.min(1,spread+dt/650);
   if(target!==null){
    if(reduced.matches||Math.abs(target-pos)<.012){pos=target;target=null;}
    else pos+=(target-pos)*(1-Math.exp(-dt/130));
   }else if(!reduced.matches&&!stopped&&!hover&&!focused&&!drag&&now>=idleUntil&&spread===1)pos+=dt*.00025;
   paint();
   if(spread<1||target!==null||(!reduced.matches&&!stopped&&!hover&&!focused&&!drag))schedule();
   else last=0;
  }
  function moveTo(value){
   target=reduced.matches?null:value;
   if(reduced.matches){pos=value;paint();}
   idleUntil=performance.now()+2200;schedule();
  }
  function syncMotion(){
   pause.hidden=reduced.matches;
   pause.textContent=stopped?'继续自动浏览':'暂停自动浏览';
   pause.setAttribute('aria-pressed',String(stopped));
   if(reduced.matches){spread=1;if(target!==null){pos=target;target=null;}paint();}
   schedule();
  }
  const observer=new IntersectionObserver(entries=>{
   visible=entries.some(e=>e.isIntersecting);
   if(visible){paint();schedule();}
   else{cancelAnimationFrame(frame);frame=0;last=0;}
  },{threshold:.12});
  observer.observe(scene);
  const resize=new ResizeObserver(paint);resize.observe(scene);
  scene.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true;},{signal});
  scene.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hover=false;schedule();}if(drag&&!drag.active)drag=null;},{signal});
  scene.addEventListener('focusin',()=>{focused=true;},{signal});
  scene.addEventListener('focusout',e=>{if(!scene.contains(e.relatedTarget)){focused=false;schedule();}},{signal});
  scene.addEventListener('pointerdown',e=>{
   if(e.button!==0||drag)return;
   target=null;drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,origin:pos,active:false,prev:e.clientX,time:performance.now(),velocity:0};
  },{signal});
  scene.addEventListener('pointermove',e=>{
   if(!drag||drag.pointer!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.active){
    if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy))return;
    drag.active=true;scene.setPointerCapture(e.pointerId);scene.classList.add('is-dragging');
   }
   e.preventDefault();
   const now=performance.now(),elapsed=Math.max(16,now-drag.time);
   drag.velocity=-(e.clientX-drag.prev)/spacing()/elapsed;
   drag.prev=e.clientX;drag.time=now;
   pos=drag.origin-dx/spacing();paint();
  },{signal});
  function finish(e){
   if(!drag||drag.pointer!==e.pointerId)return;
   const previous=drag;drag=null;scene.classList.remove('is-dragging');
   if(scene.hasPointerCapture(e.pointerId))scene.releasePointerCapture(e.pointerId);
   if(previous.active){
    suppressClickUntil=performance.now()+350;
    const velocity=e.type==='pointercancel'||performance.now()-previous.time>100?0:previous.velocity;
    moveTo(Math.round(pos+bookClamp(velocity*125,-2.5,2.5)));
   }else schedule();
  }
  scene.addEventListener('pointerup',finish,{signal});scene.addEventListener('pointercancel',finish,{signal});scene.addEventListener('lostpointercapture',finish,{signal});
  scene.addEventListener('click',e=>{
   if(performance.now()<suppressClickUntil)return;
   const card=e.target.closest('[data-book-index]');if(card)moveTo(Math.round(pos+bookOffset(Number(card.dataset.bookIndex),pos,count)));
  },{signal});
  scene.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();
   if(e.key==='Home')moveTo(pos+bookOffset(0,pos,count));
   else if(e.key==='End')moveTo(pos+bookOffset(count-1,pos,count));
   else moveTo(Math.round(target??pos)+(e.key==='ArrowLeft'?-1:1));
  },{signal});
  pause.addEventListener('click',()=>{stopped=!stopped;syncMotion();},{signal});
  reduced.addEventListener('change',syncMotion,{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;last=0;}else schedule();},{signal});
  signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();},{once:true});
  syncMotion();paint();
 }
 const groups=[
 ['listening','07 / LISTENING','听力宝｜从听懂，到开口。','用内容获取、播放理解和逐句跟读，串起完整的听力任务。',[
 ['内容获取与管理','从分类、听单到下载，让资源有明确归属。',['rev-listen-store','rev-listen-list','rev-listen-download']],
 ['播放与理解','配合字幕阅读，按需切换播放模式和设置。',['rev-listen-player','rev-listen-ab','rev-listen-settings']],
 ['跟读与反馈','逐句跟读并录音，通过评分了解练习表现。',['rev-listen-read','rev-listen-score']]]],
 ['ai','09 / AI LEARNING','AI 学习｜让输入有回应。','示例问法、对话难度与批改分类，为不同学习任务提供起点。',[
 ['语音助手','示例问法帮助发起问题；点击麦克风开始，手动结束。',['gen2-assistant-original','rev-ai-record']],
 ['口语陪练','按学习阶段选择难度，再进行英语对话。',['rev-ai-start','rev-ai-talk']],
 ['写作指导','从扫描输入到分类批改，逐层呈现批改结果。',['rev-writing-start','rev-writing-loading','rev-writing-result']]]],
 ['feedback','10 / SYSTEM FEEDBACK','状态反馈｜让等待与异常可理解。','区分内容状态、联网条件与设备限制，让用户知道当前发生了什么。',[
 ['等待与空内容','加载与没有收藏是两种状态，分别说明。',['rev-state-loading','rev-state-empty']],
 ['网络条件','需要联网与网络不佳，给出相应说明。',['rev-state-network','rev-state-error']],
 ['设备限制','存储与电量会影响使用，及时呈现设备状态。',['rev-state-storage','rev-state-battery']]]],
 ['settings','11 / PREFERENCES','设置｜连接、偏好与维护。','从设备连接到阅读和扫描习惯，将共用设置集中管理。',[
 ['连接与显示','连接 Wi-Fi、开启蓝牙，调节音量与屏幕亮度。',['rev-settings-all','rev-settings-wifi','rev-settings-bluetooth','rev-settings-volume','rev-settings-brightness']],
 ['扫描与维护','多行扫描开启后，抬笔两秒内可继续扫描下一行；空间清理呈现各类内容占用。',['rev-settings-multiline','rev-settings-storage']]]]
 ];
 function moduleHTML(g){
  if(g[0]==='ai')return `<section class="case-section rev-module rev-ai-expanded" id="case-ai"><p class="eyebrow">08 / AI LEARNING</p><div class="g2-section-lead"><h2 data-case-heading tabindex="-1">${g[2]}</h2><p>${g[3]}</p></div><div class="rev-ai-cards">${g[4].map((c,i)=>`<article class="rev-ai-card"><div><small>0${i+1}</small><h3>${c[0]}</h3><p>${c[1]}</p></div><div class="g2-ui rev-ai-window"><img data-ai-card="${i}" data-g2-media-slot="ai-${['assistant','speaking','writing'][i]}" src="assets/${c[2][0]}.png" alt="AI 学习 · ${c[0]}演示"></div></article>`).join('')}</div><div class="rev-module-controls"><button type="button" data-media-pause hidden aria-pressed="false">暂停动图</button></div></section>`;
  if(['listening','feedback'].includes(g[0]))return `<section class="case-section rev-module rev-listening-single rev-${g[0]}-single" id="case-${g[0]}"><p class="eyebrow">${g[1]}</p><div class="g2-section-lead"><h2 data-case-heading tabindex="-1">${g[2]}</h2><p>${g[3]}</p></div><div class="rev-module-tabs" role="group" aria-label="${g[2]}展示分类">${g[4].map((c,i)=>`<button type="button" data-rev-module="${g[0]}" data-rev-category="${i}" aria-pressed="${i===0}">${c[0]}</button>`).join('')}</div><div class="rev-module-stage" data-rev-stage="${g[0]}"><div class="rev-module-copy"></div><div class="rev-module-visual"></div></div><div class="rev-module-controls"><button type="button" data-media-pause hidden aria-pressed="false">暂停动图</button></div></section>`;
  if(g[0]==='settings')return `<section class="case-section rev-module rev-settings-bento" id="case-settings"><p class="eyebrow">10 / PREFERENCES</p><div class="g2-section-lead"><h2 data-case-heading tabindex="-1">${g[2]}</h2><p>将连接、阅读偏好与设备维护放在一起，查看不同设置的界面。</p></div><div class="rev-settings-grid">${[['all','设置总览','连接与常用偏好'],['wifi','Wi-Fi','选择与连接网络'],['bluetooth','蓝牙','管理设备连接'],['volume','音量','调节播放音量'],['brightness','亮度','调整屏幕显示'],['multiline','多行扫描','抬笔两秒内继续扫描下一行'],['storage','空间清理','查看各类内容的空间占用']].map(([f,t,copy])=>`<article class="rev-setting-card rev-setting-${f}"><div><h3>${t}</h3><p>${copy}</p></div><div class="g2-ui rev-setting-window"><img data-g2-media-slot="rev-settings-${f}" src="assets/rev-settings-${f}.png" alt="设置 · ${t}原始界面" loading="lazy"></div></article>`).join('')}</div><div class="rev-module-controls"><button type="button" data-media-pause hidden aria-pressed="false">暂停动图</button></div></section>`;
  return `<section class="case-section rev-module" id="case-${g[0]}"><p class="eyebrow">${g[1]}</p><div class="g2-section-lead"><h2 data-case-heading tabindex="-1">${g[2]}</h2><p>${g[3]}</p></div><div class="rev-module-tabs" role="group" aria-label="${g[2]}展示分类">${g[4].map((c,i)=>`<button type="button" data-rev-module="${g[0]}" data-rev-category="${i}" aria-pressed="${i===0}">${c[0]}</button>`).join('')}</div><div class="rev-module-stage" data-rev-stage="${g[0]}"><div class="rev-module-copy"></div><div class="rev-module-visual"></div></div><div class="rev-module-controls"><span data-rev-progress="${g[0]}"></span><button type="button" data-rev-cycle="${g[0]}">下一张 →</button><button type="button" data-rev-pause="${g[0]}" aria-pressed="false">暂停演示</button></div></section>`;}
 function mount(host,signal){
  const q=s=>host.querySelector(s),qa=s=>[...host.querySelectorAll(s)];const reduced=matchMedia('(prefers-reduced-motion: reduce)');let topTimer;
  // Clean source desktop strips are shown at their original screen height.
  const clean=['gen2-desktop-home-clean','g2-source-books','g2-source-listening','g2-source-international'];qa('[data-g2-slide]').forEach((s,i)=>{const img=s.querySelector('img');img.src=window.PortfolioImage('assets/'+clean[i]+'.png');img.classList.add('rev-clean-desktop');});
  q('.g2-overview .g2-caption')?.setAttribute('hidden','');q('.g2-overview .g2-subtle')?.setAttribute('hidden','');
  q('.g2-screen-comparison')?.classList.add('rev-sketch');q('.g2-cover-comparison')?.classList.add('rev-sketch-covers');
  const component=q('#case-components');component.insertAdjacentHTML('beforeend',`<div class="rev-elements"><div class="g2-section-lead"><h3>让小元素，带上情绪。</h3><p>评分表情、小书人和古诗背景，服务于不同的学习场景。</p></div><div class="rev-moods">${[[1,'继续努力'],[2,'正向反馈'],[3,'持续加油'],[4,'看见进步'],[5,'做得真棒'],[7,'评分星星'],[8,'低分星星']].map(([n,label])=>`<figure><span class="rev-mood-art${n>5?' is-star':''}"><img src="assets/rev-mood-v2-still-${n}.png" data-rev-mood="${n}" alt="${label}原始动效" width="${n>5?234:226}" height="200" draggable="false"></span><figcaption>${label}</figcaption></figure>`).join('')}</div><button type="button" class="rev-mascot-toggle" data-rev-mood-pause aria-pressed="false">暂停表情动效</button><div class="rev-element-grid"><div><h4>AI 功能里的小书人</h4><div class="rev-mascots">${['招手','倾听','回应'].map((label,i)=>`<figure><img src="assets/rev-mascot-still-${i+1}.png" data-rev-mascot="${i+1}" alt="小书人${label}原始动效" width="140" height="140" loading="lazy"><figcaption>${label}</figcaption></figure>`).join('')}</div><button type="button" class="rev-mascot-toggle" data-rev-mascot-pause aria-pressed="false">暂停小书人动效</button></div><div class="rev-poem-gallery"><div class="rev-poem-heading"><h4>古诗文里的背景卡片</h4><span>植物意境 · 古诗文背景</span></div><div class="rev-poem-bgs" tabindex="0" aria-label="古诗文背景卡片，可横向浏览">${[1,2,3,4].map(n=>`<figure><div><img src="assets/rev-poem-original-${n}.${n===1?'jpg':'png'}" alt="${['兰','竹','菊','荷'][n-1]} · 古诗文背景原始设计" loading="lazy"></div><figcaption><span>${['兰','竹','菊','荷'][n-1]}</span>古诗文背景</figcaption></figure>`).join('')}</div></div></div><div class="rev-icon-spec"><div class="rev-icon-heading"><span>UI ICONS / 通用操作图标</span><span>38 × 38 · 浅灰底 / 深色线条</span></div><div class="rev-icons-window" tabindex="0" aria-label="图标小元素自动浏览"><div class="rev-icons-track">${[0,1].map((_,i)=>`<div${i?' aria-hidden="true"':''}>${[1,2].map(n=>`<img src="assets/rev-icons-light-${n}.svg" alt="浅灰底通用图标第${n}组" draggable="false">`).join('')}</div>`).join('')}</div></div></div><p class="g2-subtle">悬停或聚焦图标，可暂停浏览。</p></div>`);
  let moodsVisible=false,moodsPaused=false;
  function syncMoods(){const playing=moodsVisible&&!moodsPaused&&!reduced.matches&&!document.hidden&&!signal.aborted;qa('[data-rev-mood]').forEach(img=>{const n=img.dataset.revMood,src=window.PortfolioImage('assets/rev-mood-v2-'+(playing?'':'still-')+n+(playing?'.gif':'.png'));if(img.getAttribute('src')!==src)img.src=src;});const b=q('[data-rev-mood-pause]');if(b){b.disabled=reduced.matches;b.textContent=reduced.matches?'已跟随系统减少动态效果':moodsPaused?'播放表情动效':'暂停表情动效';b.setAttribute('aria-pressed',String(moodsPaused));}}
  const moodObserver=new IntersectionObserver(entries=>{moodsVisible=entries[0].isIntersecting;syncMoods();},{threshold:.1});moodObserver.observe(q('.rev-moods'));q('[data-rev-mood-pause]').addEventListener('click',()=>{moodsPaused=!moodsPaused;syncMoods();},{signal});document.addEventListener('visibilitychange',syncMoods,{signal});reduced.addEventListener('change',syncMoods,{signal});syncMoods();
  let mascotsVisible=false,mascotsPaused=false;
  function syncMascots(){const playing=mascotsVisible&&!mascotsPaused&&!reduced.matches&&!document.hidden;qa('[data-rev-mascot]').forEach(img=>{const n=img.dataset.revMascot,src=window.PortfolioImage('assets/rev-mascot-'+(playing?n+'.gif':'still-'+n+'.png'));if(img.getAttribute('src')!==src)img.src=src;});const b=q('[data-rev-mascot-pause]');b.disabled=reduced.matches;b.textContent=reduced.matches?'已跟随系统减少动态效果':mascotsPaused?'播放小书人动效':'暂停小书人动效';b.setAttribute('aria-pressed',String(mascotsPaused));}
  const mascotObserver=new IntersectionObserver(entries=>{mascotsVisible=entries[0].isIntersecting;syncMascots();},{threshold:.1});mascotObserver.observe(q('.rev-mascots'));q('[data-rev-mascot-pause]').addEventListener('click',()=>{mascotsPaused=!mascotsPaused;syncMascots();},{signal});document.addEventListener('visibilitychange',syncMascots,{signal});reduced.addEventListener('change',syncMascots,{signal});
  const oldHome=q('.ms-home');oldHome.classList.add('rev-home-layout');oldHome.querySelector('.ms-product-photo').style.transform='none';oldHome.querySelector('.ms-side-label').textContent='侧面 Home 键';
  // Keep the screen, frame and text as distinct layers so the original keyboard states remain visible.
  const keyboard=q('.ms-keyboard-scene');keyboard.querySelector('.g2-ui').insertAdjacentHTML('beforeend',image('rev-keyboard-filled','输入后出现联想词，OK 键高亮'));keyboard.dataset.filled='false';keyboard.insertAdjacentHTML('beforeend','<span class="rev-disabled-ok">OK</span>');
  const typed=q('[data-ms-typed]');const typingWatch=new MutationObserver(()=>keyboard.dataset.filled=String(typed.textContent.length>0));typingWatch.observe(typed,{childList:true,characterData:true,subtree:true});
  const reader=q('.ms-shared-result .ms-auto-scroll');reader.querySelector('img').src='assets/rev-oxford.webp';reader.insertAdjacentHTML('beforeend','<button type="button" data-rev-top aria-label="返回词条首行">TOP ↑</button>');
  function top(){clearTimeout(topTimer);reader.classList.add('rev-reader-top');reader.scrollTop=0;topTimer=setTimeout(()=>reader.classList.remove('rev-reader-top'),4500);}
  q('[data-rev-top]').addEventListener('pointerdown',top,{signal});q('[data-rev-top]').addEventListener('click',top,{signal});
  // New sections use independent exported UI assets, never portfolio slide screenshots.
  const delivery=q('#case-delivery');delivery.insertAdjacentHTML('beforebegin',groups.map(moduleHTML).join('')+`<section class="case-section" id="case-overview"><p class="eyebrow">12 / MORE SCREENS</p><div class="g2-section-lead"><h2 data-case-heading tabindex="-1">更多任务，共用同一套秩序。</h2><p>从生词本、语法精讲到握笔方向，延续一致的内容与操作层级。</p></div><div class="rev-more-screens">${[['rev-overview-vocab','生词本管理'],['rev-overview-grammar','语法精讲'],['rev-overview-hand','握笔方向']].map(([f,t])=>`<figure>${screen(f,t)}<figcaption>${t}</figcaption></figure>`).join('')}</div></section>`);
  delivery.innerHTML=`<p class="eyebrow">13 / COLLABORATION & VALIDATION</p><h2 data-case-heading tabindex="-1">从设计协同，到设备落地。</h2><div class="rev-cover-lead"><strong>1000<span>+</span></strong><div><h3>词书封面资产的协同交付</h3><p>覆盖教材同步、商业英语、外国名著等内容。本人负责分类与需求统筹、设计协同、进度跟进、质量审核及设备端展示验收。</p><small>代表性封面样例 · 封面视觉由设计团队完成</small></div></div>${bookShelfHTML()}<ol class="rev-collaboration">${['资料整理','明确需求','设计协同','修订交付','设备验收'].map(t=>`<li>${t}</li>`).join('')}</ol><div class="rev-validation"><h3>测试验收，让问题形成闭环。</h3><div class="rev-validation-steps" role="group" aria-label="查看测试验收步骤">${['分模块测试','记录问题','研发跟进','新版复测'].map((t,i)=>`<button type="button" data-rev-validation="${i}" aria-pressed="${i===0}"><small>0${i+1}</small>${t}</button>`).join('')}</div><p data-rev-validation-copy>围绕查词、背单词、听力，核对核心功能、操作路径、页面状态与 UI 还原。</p><div class="rev-real-case"><span>落地案例 / 扫描识别</span><h4>从未识别的生僻字，到更完整的识别范围。</h4><p>围绕扫描中的识别问题，记录现象与触发条件，和研发持续跟进；扩展多音字、俗语与地名等情况，再在新版中复测。</p></div></div>`;
  const nav=q('.case-nav');for(const g of [...groups,['overview','','界面总览']]){const b=document.createElement('button');b.type='button';b.dataset.section=g[0];b.textContent=g[2].split('｜')[0];nav.insertBefore(b,nav.querySelector('[data-section="delivery"]'));}
  root.Gen2Atlas?.mount(host,signal,groups);
  mountBookShelf(host,signal);
  const states=new Map(groups.map(g=>[g[0],{category:0,index:0,paused:false,visible:false,generation:0}]));
  function draw(id){
   if(id==='ai'||id==='settings')return;
   const g=groups.find(g=>g[0]===id),state=states.get(id),i=state.category,c=g[4][i],stage=q('[data-rev-stage="'+id+'"]');
   stage.querySelector('.rev-module-copy').innerHTML=`<small>0${i+1}</small><h3>${c[0]}</h3><p>${c[1]}</p>`;
   const suffix=id==='listening'?['content','playback','practice'][i]:['content','network','device'][i];
   stage.querySelector('.rev-module-visual').innerHTML=`<div class="g2-ui rev-screen"><img data-g2-media-slot="${id}-${suffix}" src="assets/${c[2][0]}.png" alt="${id==='listening'?'听力宝':'状态反馈'} · ${c[0]}演示"></div>`;
   qa('[data-rev-module="'+id+'"]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  }
  const validation=['围绕查词、背单词、听力，核对核心功能、操作路径、页面状态与 UI 还原。','记录问题现象与触发条件，让研发能够复现。','反馈问题、跟踪修复版本，持续对接研发与设计。','在新版中确认修正与遗留项，完成实机复测。'];
  host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.revModule){const s=states.get(b.dataset.revModule);s.category=Number(b.dataset.revCategory);s.index=0;draw(b.dataset.revModule);}if(b.dataset.revCycle){const id=b.dataset.revCycle,s=states.get(id),g=groups.find(g=>g[0]===id);s.index=(s.index+1)%(id==='ai'?6:g[4][s.category][2].length);draw(id);}if(b.dataset.revPause){const s=states.get(b.dataset.revPause);s.paused=!s.paused;b.textContent=s.paused?'播放演示':'暂停演示';b.setAttribute('aria-pressed',String(s.paused));}if(b.hasAttribute('data-rev-validation')){qa('[data-rev-validation]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));q('[data-rev-validation-copy]').textContent=validation[Number(b.dataset.revValidation)];}},{signal});
  const observer=new IntersectionObserver(entries=>{for(const e of entries){const id=e.target.id.replace('case-','');if(states.has(id))states.get(id).visible=e.isIntersecting;}},{threshold:.05});groups.forEach(g=>{draw(g[0]);observer.observe(q('#case-'+g[0]));});
  root.Gen2Media?.mount(host,signal);

  signal.addEventListener('abort',()=>{clearTimeout(topTimer);typingWatch.disconnect();observer.disconnect();moodObserver.disconnect();moodsVisible=false;syncMoods();mascotObserver.disconnect();mascotsVisible=false;syncMascots();},{once:true});
 }
 const api={mount,bookCovers,bookFile,bookOffset,bookScale,bookShelfHTML};if(typeof module==='object'&&module.exports)module.exports=api;else root.Gen2Revision=api;
})(typeof window==='object'?window:globalThis);

