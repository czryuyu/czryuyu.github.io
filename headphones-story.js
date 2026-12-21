// Two E2 interactions, the resource card and the actual app and packaging artwork.
window.HeadphonesStory = (() => {
  const img = (file, alt, cls='') => `<img class="${cls}" src="assets/${file}" alt="${alt}" decoding="async">`;

  const picture = ({file,title,alt}) => `<figure>${img(file,alt)}<figcaption>${title}</figcaption></figure>`;
  const cardSteps = [
    ['插入内存卡', '先把听力音频存入内存卡，再将卡插入耳机。'],
    ['拨动拨轮', '将拨轮拨到内存卡图标，切换到本地播放。'],
    ['确认播放', '听到卡里的音频，就能确认播放来源已切换。']
  ];
  const micSteps = [
    ['插入麦克风', '标志朝外，垂直插入 Type-C 接口。', '检查接入方向'],
    ['开启耳返', '插入后自动开启，跟读时听自己的声音是否清晰。', '耳返开启'],
    ['拔出麦克风', '拔出后，确认耳返自动关闭。', '耳返关闭']
  ];
  const flow = ['购买耳机','刮开兑换卡','扫码进小程序','输入兑换码','绑定账号领资源'];
  const icons = {
    card:'M5 21V8l5-5h9v18z M10 8v3m3-5v5m3-5v5',
    dial:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M7 12h10m-3-3 3 3-3 3',
    play:'M8 5v14l11-7z',
    mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z M5 11v1a7 7 0 0 0 14 0v-1M12 19v3',
    sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
    off:'M3 3l18 18M9 5a3 3 0 0 1 6 1v5m-6-1v2a3 3 0 0 0 5 2M5 11v1a7 7 0 0 0 12 5m2-5v-1M12 19v3'
  };
  const icon = name => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
  function intro(contribution = '') {
    return `<header class="case-header hp-intro">
      <p class="eyebrow">${icon('sound')} XDF-E2 · 新东方智能学习耳机</p>
      <h1 id="case-title" tabindex="-1">听见<span>反馈，</span><br>让操作有把握。</h1>
      <p>切换音源、插麦跟读，学生不用看屏幕，也能听出操作是否生效。</p>
      ${contribution}
      <button type="button" data-section="solution" class="hp-action">探索交互设计</button>
    </header>`;
  }
  function hero() {
    return `<figure class="hp-hero">
      <div class="hp-soundstage">
        <svg aria-hidden="true" viewBox="0 0 600 250" fill="none">${Array.from({length:14},(_,n)=>`<path d="M0 ${105+n*4} C90 ${125-n*10} 130 ${240+n*3} 235 ${120+n*2} S385 ${35+n*12} 435 ${90+n*5} S540 ${192-n*9} 600 ${112+n*3}"/>`).join('')}</svg>
        ${img('hp-angle.webp','新东方 XDF-E2 学习耳机侧面及麦克风','hp-current-view')}
      </div>
      <div class="hp-view-controls" role="group" aria-label="切换产品视角">
        <button type="button" data-hp-view="angle" aria-pressed="true">侧面视角</button>
        <button type="button" data-hp-view="front" aria-pressed="false">正面视角</button>
      </div>
    </figure>`;
  }
  function summary() {
    return `<dl class="hp-summary">
      <div><dt>适用人群</dt><dd>小初高中生</dd></div>
      <div><dt>我的工作</dt><dd>交互体验定义与验证<br>包装开发及上市协作</dd></div>
      <div><dt>体验场景</dt><dd>离线听力 · 插麦跟读</dd></div>
    </dl>`;
  }
  function challenge() {
    return `<div class="hp-editorial"><h3>戴上耳机后，<br>怎样知道<span>切对了？</span></h3>
      <div><p><strong>听力练习</strong>拨动拨轮后，播放的是手机里的音频，还是内存卡里的听力材料？</p>
      <p><strong>口语跟读</strong>插上麦克风，能不能马上听清自己的声音？</p></div></div>`;
  }
  function solution() {
    return `<div class="hp-lab-layout">
      <div class="hp-device-map">${img('hp-hero.webp','耳罩侧面的模式切换拨轮')}
        <button type="button" class="hp-hotspot" data-hp-dial aria-label="查看模式切换拨轮">＋</button>
      </div>
      <div class="hp-rule-panel"><p class="hp-kicker">内存卡模式</p><h3>从拨轮到<span>播放。</span></h3>
        <p>看图标选择音源，听内容确认切换。</p>
        <div class="hp-card-journey" role="group" aria-label="内存卡模式路径">
          ${cardSteps.map(([title],i)=>`<button type="button" data-hp-card="${i}" aria-pressed="${i===0}">${icon(['card','dial','play'][i])}${title}</button>`).join('')}
        </div>
        <p class="hp-stage-note" data-hp-card-copy aria-live="polite">${cardSteps[0][1]}</p>
      </div>
    </div>
    <div class="hp-light-reader"><h3>指示灯</h3><dl class="hp-light-list">
      <div><dt><i class="hp-light-dot hp-flash"></i>蓝灯快闪</dt><dd>未充电时：蓝牙搜索或配对中</dd><dd>接入充电时：正在充电</dd></div>
      <div><dt><i class="hp-light-dot hp-white"></i>白灯常亮</dt><dd>蓝牙已连接，正在使用</dd></div>
      <div><dt><i class="hp-light-dot"></i>蓝灯常亮</dt><dd>充电完成</dd></div>
    </dl></div>`;
  }
  function verification() {
    return `<div class="hp-mic-experience">
      <div class="hp-mic-visual">${img('hp-front.webp','XDF-E2 正面与可插拔麦克风')}
        <div class="hp-mic-state" aria-live="polite" data-hp-mic-state>${icon('mic')}${micSteps[0][2]}</div>
      </div>
      <div><p class="hp-kicker">插麦耳返</p><h3>一开口，<br>就能<span>听见自己。</span></h3>
        <div class="hp-mic-steps" role="group" aria-label="查看麦克风接入流程">
          ${micSteps.map(([title,copy],i)=>`<button type="button" data-hp-mic="${i}" aria-pressed="${i===0}">${icon(['mic','sound','off'][i])}<span>${title}</span><small>${copy}</small></button>`).join('')}
        </div>
        <details class="hp-exception"><summary>插上后没有耳返？</summary><p>检查插入方向和接口是否到位，再核对设备是否识别麦克风。记录异常，修复后用同一组动作复测。</p></details>
      </div>
    </div>`;
  }
  function usage(media) {
    return `<div class="hp-usage">
      <h3>用随盒兑换卡，<span>领取听力资源。</span></h3>
      <div class="hp-usage-scene">
        <div class="hp-kit">${img('hp-angle.webp','随盒附赠兑换卡的新东方学习耳机')}
          <div class="hp-voucher"><span>${icon('sound')} XDF-E2</span><strong>听力资源兑换卡</strong><div>兑换码 <b>•••• &nbsp;••••</b></div></div>
        </div>
        <div class="hp-app-gallery">${media.slice(0,4).map(picture).join('')}</div>
      </div>
      <ol class="hp-usage-flow" aria-label="听力资源领取路径">${flow.map((step,i)=>`<li data-hp-flow-step="${i}" ${i===0?'aria-current="step"':''}>
        <button type="button" data-hp-flow-select="${i}">${step}</button>
        ${i<flow.length-1?`<button type="button" class="hp-arrow" data-hp-flow-next="${i+1}" aria-label="下一步，${flow[i+1]}">→</button>`:''}
      </li>`).join('')}</ol>
    </div>`;
  }
  function delivery(media) {
    return `<div class="hp-pack-grid">${media.slice(4).map(picture).join('')}</div>`;
  }
  function detail(id,media) { return ({challenge,solution,verification,usage,delivery}[id] || (()=>''))(media); }
  function mount(root) {
    const q=s=>root.querySelector(s);
    const select=(key,value)=>root.querySelectorAll('['+key+']').forEach(button=>button.setAttribute('aria-pressed',String(button.getAttribute(key)===value)));
    function onClick(event) {
      const button=event.target.closest('button');
      if(!button||!root.contains(button))return;
      const {hpView,hpCard,hpMic}=button.dataset;
      const hpFlowNext=button.dataset.hpFlowNext ?? button.dataset.hpFlowSelect;
      if(hpView){
        const view=q('.hp-current-view');
        view.src='assets/hp-'+hpView+'.webp';
        view.alt='XDF-E2 耳机'+(hpView==='front'?'正面':'侧面')+'视角';
        select('data-hp-view',hpView);
      }
      if(button.hasAttribute('data-hp-dial')){
        const dial=q('[data-hp-card="1"]');
        dial.click();
        dial.focus({preventScroll:true});
      }
      if(hpCard!==undefined){
        select('data-hp-card',hpCard);
        q('[data-hp-card-copy]').textContent=cardSteps[hpCard][1];
      }
      if(hpMic!==undefined){
        select('data-hp-mic',hpMic);
        q('[data-hp-mic-state]').innerHTML=icon(['mic','sound','off'][hpMic])+micSteps[hpMic][2];
      }
      if(hpFlowNext!==undefined){
        q('[data-hp-flow-step][aria-current]')?.removeAttribute('aria-current');
        q('[data-hp-flow-step="'+hpFlowNext+'"]').setAttribute('aria-current','step');
      }
    }
    root.addEventListener('click',onClick);
    return ()=>root.removeEventListener('click',onClick);
  }
  return {intro,hero,summary,detail,mount};
})();
