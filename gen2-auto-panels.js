(function(root){
 'use strict';
 function mount(host,signal){
  const nav=host.querySelector('.g2-navigation-demo'),panel=host.querySelector('#g2-architecture-panel');if(!nav||!panel)return;
  nav.innerHTML='<div class="g2-ui g2-auto-nav"><div class="g2-auto-nav-reading"><img src="assets/g2-source-oxford.webp" alt="double 原始长释义"></div><div class="g2-auto-nav-menu" hidden><img src="assets/g2-source-nav.png" alt="二代两级导航自动展开"></div><span class="g2-auto-nav-pointer" aria-hidden="true"></span></div><div class="g2-auto-nav-tools"><span class="g2-auto-nav-caption" aria-live="off">查看词条 → 自动打开导航</span><button type="button" data-g2-auto-nav-pause aria-pressed="false">暂停演示</button></div>';
  const note=nav.parentElement.querySelector(':scope > small');if(note)note.textContent='自动演示：展开导航、查看层级、定位释义。';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');let step=0,paused=false,visible=false,timer;
  const stage=nav.querySelector('.g2-auto-nav'),reading=nav.querySelector('.g2-auto-nav-reading'),menu=nav.querySelector('.g2-auto-nav-menu'),caption=nav.querySelector('.g2-auto-nav-caption'),button=nav.querySelector('[data-g2-auto-nav-pause]');
  const captions=['查看词条 → 自动打开导航','一级导航：词典与功能分组','二级导航：定位具体内容','到达「成双」释义，继续阅读','返回词头，开始下一次演示'];
  function draw(){stage.dataset.step=String(step);menu.hidden=![1,2].includes(step);menu.firstElementChild.src=window.PortfolioImage('assets/g2-source-nav'+(step===2?'-alt':'')+'.png');reading.scrollTop=step===3?448/640*reading.clientWidth:0;caption.textContent=reduce.matches?'两级导航 · 静态展示':captions[step];}
  function sync(){clearInterval(timer);const stop=paused||reduce.matches||!visible||document.hidden;stage.classList.toggle('is-stopped',stop);button.textContent=paused?'播放演示':'暂停演示';button.setAttribute('aria-pressed',String(paused));button.disabled=reduce.matches;if(reduce.matches){step=1;draw();}if(!stop)timer=setInterval(()=>{step=(step+1)%5;draw();},1500);host.classList.toggle('g2-panels-page-hidden',document.hidden);}
  button.addEventListener('click',()=>{paused=!paused;sync();},{signal});reduce.addEventListener('change',sync,{signal});document.addEventListener('visibilitychange',sync,{signal});
  const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.target===nav){visible=e.isIntersecting;sync();}else e.target.classList.toggle('g2-pan-offscreen',!e.isIntersecting);}},{threshold:0});observer.observe(nav);
  function watchPans(){panel.querySelectorAll('.g2-auto-pan').forEach(el=>observer.observe(el));panel.querySelectorAll('.g2-pan-copy').forEach(el=>el.setAttribute('aria-hidden','true'));}
  const changes=new MutationObserver(watchPans);changes.observe(panel,{childList:true});watchPans();draw();sync();
  signal.addEventListener('abort',()=>{clearInterval(timer);observer.disconnect();changes.disconnect();host.classList.remove('g2-panels-page-hidden');},{once:true});
 }
 const api={mount};if(typeof module==='object'&&module.exports)module.exports=api;else root.Gen2AutoPanels=api;
})(typeof window==='object'?window:globalThis);
