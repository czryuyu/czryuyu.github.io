(function(root){
 'use strict';
 // A curated closing gallery: mixed tasks, contrasting layouts and original screen exports.
 // No new graphics, category tabs, captions on individual tiles or detail viewer.
 const rows=[
  [
   ['g2-source-scan','扫描查词'],['rev-ai-talk','英语对话'],['rev-listen-list','听单管理'],
   ['g2-source-keyboard','键盘输入'],['g2-source-nav','释义导航'],['rev-writing-start','写作指导入口'],
   ['gen2-test','学习测试'],['rev-settings-wifi','Wi-Fi 连接'],['g2-atlas-poetry','古诗文释义']
  ],
  [
   ['gen2-learning','单词新学'],['g2-atlas-dictionary-order','词典顺序'],['rev-listen-ab','AB 复读'],
   ['gen2-assistant-original','语音助手首页'],['g2-source-plan','学习计划'],['rev-listen-score','跟读评分'],
   ['rev-writing-result','批改结果'],['rev-settings-storage','空间清理'],['g2-atlas-recite','古诗词背诵']
  ],
  [
   ['g2-atlas-history','查词历史'],['g2-atlas-phonics','自然拼读'],['rev-listen-player','听力播放'],
   ['rev-ai-start','口语陪练入口'],['rev-listen-download','资源下载'],['rev-ai-record','语音录入'],
   ['rev-state-battery','电量提示'],['g2-source-scan-error','识别失败'],['rev-overview-hand','握笔方向']
  ]
 ];
 const clamp=(value,low=0,high=1)=>Math.min(high,Math.max(low,value));
 function rowProgress(progress,index){
  const p=clamp(progress);
  if(index===1)return 1-clamp((p-.035)/.965);
  if(index===2)return clamp(p/.94);
  return p;
 }
 function markup(){
  return `<p class="eyebrow">12 / SCREEN COLLECTION</p>
   <div class="rev-atlas-heading"><h2 data-case-heading tabindex="-1">界面总览</h2><p>滚动页面，或拖动界面，探索更多设计。</p></div>
   <div class="rev-atlas-scroll-track">
    <div class="rev-atlas-stage" role="region" aria-label="二代词典笔原始界面展示">
     ${rows.map((row,i)=>`<div class="rev-atlas-row" data-atlas-row="${i}" tabindex="0" role="group" aria-label="界面墙第${i+1}排，可横向拖动或使用方向键浏览"><div class="rev-atlas-strip">${row.map(([file,title])=>`<div class="rev-atlas-tile"><img src="${window.PortfolioImage('assets/'+file+'.png')}" alt="${title}" width="640" height="172" loading="lazy" decoding="async" draggable="false" data-atlas-screen></div>`).join('')}</div></div>`).join('')}
    </div>
   </div>`;
 }
 function mount(host,signal){
  const section=host.querySelector('#case-overview');if(!section)return;
  section.innerHTML=markup();
  const track=section.querySelector('.rev-atlas-scroll-track'),stage=section.querySelector('.rev-atlas-stage');
  const strips=[...stage.querySelectorAll('[data-atlas-row]')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const dragStates=new Map();
  let frame=0,previous=null,resizePending=true;
  const maxScroll=row=>Math.max(0,row.scrollWidth-row.clientWidth);
  const write=(row,value)=>{row.scrollLeft=clamp(value,0,maxScroll(row));};
  function progress(){
   const travel=Math.max(1,track.offsetHeight-stage.offsetHeight);
   const top=parseFloat(getComputedStyle(stage).top)||0;
   return clamp((top-track.getBoundingClientRect().top)/travel);
  }
  function update(){
   frame=0;
   if(signal.aborted)return;
   if(reduce.matches){previous=null;resizePending=true;return;}
   const p=progress(),values=strips.map((_,i)=>rowProgress(p,i));
   strips.forEach((row,index)=>{
    // Vertical scrolling moves alternate rows in opposite directions. A subsequent
    // scroll continues from the user's manual drag instead of snapping back.
    if(dragStates.get(row)?.active)return;
    const distance=maxScroll(row);
    if(previous===null||resizePending)write(row,values[index]*distance);
    else if(p!==previous.p)write(row,row.scrollLeft+(values[index]-previous.values[index])*distance);
   });
   previous={p,values};resizePending=false;
  }
  function requestUpdate(){if(!frame)frame=requestAnimationFrame(update);}
  function onResize(){resizePending=true;requestUpdate();}
  window.addEventListener('scroll',requestUpdate,{passive:true,signal});
  // The case also supports its original dialog route in addition to the full-page route.
  document.addEventListener('scroll',requestUpdate,{passive:true,capture:true,signal});
  window.addEventListener('resize',onResize,{passive:true,signal});
  reduce.addEventListener('change',onResize,{signal});
  const observer=new ResizeObserver(onResize);observer.observe(stage);
  for(const row of strips){
   const state={active:false,pointer:null,x:0,start:0};dragStates.set(row,state);
   row.addEventListener('pointerdown',e=>{
    // Leave touch scrolling native so vertical page gestures are never intercepted.
    if(e.pointerType==='touch'||e.button!==0)return;
    state.pointer=e.pointerId;state.x=e.clientX;state.start=row.scrollLeft;state.active=false;
   },{signal});
   row.addEventListener('pointermove',e=>{
    if(state.pointer!==e.pointerId)return;
    const delta=e.clientX-state.x;
    if(!state.active&&Math.abs(delta)<4)return;
    if(!state.active){state.active=true;row.setPointerCapture(e.pointerId);row.classList.add('is-dragging');}
    e.preventDefault();write(row,state.start-delta);
   },{signal});
   function stop(e){
    if(state.pointer!==e.pointerId)return;
    if(row.hasPointerCapture(e.pointerId))row.releasePointerCapture(e.pointerId);
    state.pointer=null;state.active=false;row.classList.remove('is-dragging');
   }
   row.addEventListener('pointerup',stop,{signal});row.addEventListener('pointercancel',stop,{signal});
   row.addEventListener('lostpointercapture',stop,{signal});
   row.addEventListener('pointerleave',e=>{if(!state.active)stop(e);},{signal});
   row.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Home')write(row,0);
    else if(e.key==='End')write(row,maxScroll(row));
    else row.scrollBy({left:(e.key==='ArrowLeft'?-1:1)*row.clientWidth*.72,behavior:reduce.matches?'auto':'smooth'});
   },{signal});
  }
  signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);observer.disconnect();},{once:true});
  requestUpdate();
 }
 const api={mount,markup,rows,rowProgress};if(typeof module==='object'&&module.exports)module.exports=api;else root.Gen2Atlas=api;
})(typeof window==='object'?window:globalThis);
