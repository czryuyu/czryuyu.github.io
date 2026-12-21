/* Dictionary pen case. UI frames retain their original aspect ratio; missing states are labelled. */
(function (root) {
  'use strict';
  const desktops = ['功能首页', '词书商店', '听力商店', '国际教育'];
  const desktopFiles = ['home', 'books', 'listening', 'international'];
  const busy = state => ['scanning', 'recognizing', 'thinking'].includes(state.view);
  const initial = () => ({ view: 'desktop', desktop: 0, trail: [], dictionary: 'english', playing: false, daily: 10, known: false, wifi: true, brightness: 80 });
  function transition(state, action) {
    if (busy(state) && ['HOME', 'BACK', 'ASSISTANT', 'CONTROL', 'OPEN', 'PAGE'].includes(action.type)) return state;
    const s = { ...state, trail: [...state.trail] };
    const open = view => { s.trail.push(s.view); s.view = view; };
    if (action.type === 'HOME') {
      if (busy(s)) return state;
      s.view = 'desktop'; s.desktop = 0; s.trail = []; s.playing = false;
    } else if (action.type === 'ASSISTANT') {
      if (busy(s)) return state;
      open('assistant'); s.playing = false;
    } else if (action.type === 'BACK') {
      if (busy(s)) return state;
      s.view = s.trail.pop() || 'desktop';
    } else if (action.type === 'PAGE' && s.view === 'desktop') {
      s.desktop = (s.desktop + action.delta + 4) % 4;
    } else if (action.type === 'CONTROL' && !busy(s)) open('control');
    else if (action.type === 'OPEN' && !busy(s)) open(action.view);
    else if (action.type === 'SCAN' && ['scan', 'scan-error'].includes(s.view)) {
      s.view = 'scanning'; s.dictionary = 'english';
    } else if (action.type === 'SCAN_RESULT' && s.view === 'scanning') s.view = action.failed ? 'scan-error' : 'definition';
    else if (action.type === 'MIC') {
      if (['assistant', 'answer'].includes(s.view)) s.view = 'recording';
      else if (s.view === 'recording') s.view = 'recognizing';
    } else if (action.type === 'RECOGNIZED' && s.view === 'recognizing') s.view = 'thinking';
    else if (action.type === 'ANSWER' && s.view === 'thinking') s.view = 'answer';
    else if (action.type === 'DICTIONARY') s.dictionary = action.value;
    else if (action.type === 'PLAY') s.playing = !s.playing;
    else if (action.type === 'DAILY') s.daily = Math.max(5, Math.min(100, Number(action.value) || 10));
    else if (action.type === 'KNOWN') s.known = Boolean(action.value);
    else if (action.type === 'WIFI') s.wifi = !s.wifi;
    else if (action.type === 'BRIGHTNESS') s.brightness = Number(action.value);
    return s;
  }
  const actionButton = (label, action, extra = '') => `<button type="button" data-pen-action="${action}" ${extra}>${label}</button>`;
  const placeholder = (title, copy) => `<div class="pen-placeholder"><span>界面占位 · 交互示意</span><strong>${title}</strong><p>${copy}</p></div>`;
  const screenImage = (file, alt, long = false) => `<div class="pen-screen-image${long ? ' is-long' : ''}"><img src="${window.PortfolioImage('assets/'+file+'.png')}" alt="${alt}" draggable="false"></div>`;
  const meta = {
    desktop: ['四屏桌面', '在屏幕中部向上拖动切换下一屏，向下拖动返回上一屏。顶部下拉打开控制中心。'],
    scan: ['扫描查词', '拖过下方英文，模拟笔尖扫过文字。扫描与键盘是两个独立入口。'],
    scanning: ['正在识别', '扫描动作结束后，设备显示识别反馈。'],
    'scan-error': ['扫描后重试', '原稿有“未扫描到有效内容，请重试”反馈，可以再次扫描。'],
    definition: ['分层阅读释义', '在屏幕内上下滚动长释义，点击词典选项切换英文／汉英内容。'],
    vocabulary: ['让计划引导学习', '先明确每日学习量，再进入单词学习与掌握检验。'],
    learning: ['单词学习', '结合原始界面体验掌握选择，再进入测试。'],
    test: ['掌握检验', '通过专项测试衔接学习反馈。此处使用固定示例。'],
    player: ['听力播放', '操作播放、字幕和设置，体验听力任务的连续路径。'],
    reading: ['逐句跟读', '开始和结束演示录音，再查看评分反馈。'],
    score: ['练习反馈', '查看跟读评分后，可以重练或返回播放。'],
    assistant: ['Home 与语音入口', '长按只负责进入助手；点麦克风开始，再点一次结束。使用固定问题演示，无需真实录音。'],
    recording: ['手动结束收音', '再次点击麦克风结束演示收音。'],
    recognizing: ['语音识别中', '正在识别演示问题。'],
    thinking: ['AI 处理中', '正在生成演示回答。'],
    answer: ['助手回答', '固定问答示例，可再次点击麦克风提问。'],
    control: ['顶部下拉', '无线网络和亮度在演示设备内生效。'],
    books: ['词书与内容', '商店与已下载资源分开，选择词书进入学习计划。'],
    listening: ['听力内容', '选择一段示例内容进入播放器。'],
    international: ['国际教育', '我的教材与自由练习分为两个入口。'],
    practice: ['自由练习', '保留练习入口与返回操作，详细界面待补充。'],
    keyboard: ['键盘输入入口', '点击屏幕字母或用电脑键盘输入 double，再点击 OK 查询。此处使用固定词条示范。'],
    settings: ['播放设置', '改变播放模式后返回播放器。']
  };
  function screenMarkup(s) {
    if (s.view === 'desktop') {
      const labels = [['查词翻译', '背单词', '听力宝'], ['词书商店', '小学英语核心短语', '四级词书', '初中英语'], ['听力商店', '海尼曼英语', '彩虹英语', '剑桥英语'], ['我的教材', '自由练习']][s.desktop];
      const targets = [['scan', 'vocabulary', 'player'], ['books', 'vocabulary', 'vocabulary', 'vocabulary'], ['listening', 'player', 'player', 'player'], ['international', 'practice']][s.desktop];
      return `<div class="pen-desktop"><img src="assets/gen2-desktop-${desktopFiles[s.desktop]}.png" alt="${desktops[s.desktop]}，从用户提供的首屏原型提取" draggable="false"><div class="pen-desktop-hotspots layout-${s.desktop}">${labels.map((label, i) => `<button type="button" data-pen-action="open" data-view="${targets[i]}" aria-label="${label}" title="${label}"></button>`).join('')}</div></div>`;
    }
    if (s.view === 'scan' || s.view === 'scan-error') return screenImage(s.view === 'scan-error' ? 'g2-source-scan-error' : 'g2-source-scan', s.view === 'scan-error' ? '未扫描到有效内容，请重试，原始界面' : '扫描与键盘双入口原始界面') + actionButton('键盘查词', 'open', 'data-view="keyboard" class="pen-keyboard pen-keyboard-hotspot" aria-label="键盘查词"');
    if (s.view === 'keyboard') return screenImage('g2-source-keyboard','英文键盘原始 UI') + `<input type="text" data-pen-query maxlength="48" autocomplete="off" spellcheck="false" aria-label="输入要查询的示例单词" placeholder="请输入查询内容" class="pen-query-input"><div class="pen-keyboard-row row-one">${'qwertyuiop'.split('').map(c=>actionButton(c,'key',`data-letter="${c}" aria-label="输入字母 ${c}"`)).join('')}</div><div class="pen-keyboard-row row-two">${'asdfghjkl'.split('').map(c=>actionButton(c,'key',`data-letter="${c}" aria-label="输入字母 ${c}"`)).join('')}</div><div class="pen-keyboard-row row-three">${'zxcvbnm'.split('').map(c=>actionButton(c,'key',`data-letter="${c}" aria-label="输入字母 ${c}"`)).join('')}</div>${actionButton('删除','key-delete','class="pen-key-delete" aria-label="删除最后一个字母"')}${actionButton('查询','key-search','class="pen-key-search" aria-label="查询输入内容"')}`;
    if (s.view === 'scanning') return placeholder('正在识别…', '扫描动画占位');
    if (s.view === 'definition') return s.dictionary === 'english' ? screenImage('g2-source-oxford', 'double 的英文释义原始界面', true) : placeholder('简明英汉 · double', '两倍；双的；成双的。词典切换界面占位');
    if (s.view === 'vocabulary') return screenImage('g2-source-plan', '学习计划原始界面') + `<div class="pen-inline-overlay"><span>计划交互示意</span><label>每日 <select data-pen-daily aria-label="每日学习词数">${[10,20,50].map(n => `<option${s.daily === n ? ' selected' : ''}>${n}</option>`).join('')}</select> 词</label>${actionButton('开始学习', 'open', 'data-view="learning"')}</div>`;
    if (s.view === 'learning') return screenImage('gen2-learning', '单词学习原始界面') + `<div class="pen-learning-hotspots">${actionButton('我不认识', 'unknown', 'aria-label="选择不认识这个词"')}${actionButton('我认识', 'known', 'aria-label="选择认识这个词"')}</div>`;
    if (s.view === 'test') return screenImage('gen2-test', '专项测试原始界面') + `<div class="pen-inline-overlay"><span>固定拼写练习示意</span><label>拼写 <input data-pen-spelling aria-label="填写示例单词 fantasy" autocomplete="off" placeholder="fantasy"></label>${actionButton('检查', 'check')}</div>`;
    if (s.view === 'player') return screenImage('gen2-player', '听力播放原始界面') + `<div class="pen-player-actions">${actionButton(s.playing ? '暂停' : '播放', 'play')}${actionButton('字幕', 'subtitle')}${actionButton('设置', 'open', 'data-view="settings"')}${actionButton('跟读', 'open', 'data-view="reading"')}</div>`;
    if (s.view === 'reading') return screenImage('gen2-reading', '逐句跟读原始界面') + `<div class="pen-inline-overlay"><span>录音交互示意</span>${actionButton('开始演示录音', 'read-record')}${actionButton('查看评分', 'open', 'data-view="score"')}</div>`;
    if (s.view === 'score') return screenImage('gen2-score', '评分反馈原始界面');
    if (['assistant','recording','recognizing','thinking','answer'].includes(s.view)) return placeholder({assistant:'语音助手',recording:'正在收音…',recognizing:'正在识别…',thinking:'正在处理…',answer:'better：更好的；更好地。'}[s.view], s.view === 'answer' ? '“better 是什么意思？”固定演示回答' : '试着问：“better 是什么意思？”') + (!busy(s) ? actionButton(s.view === 'recording' ? '■ 结束说话' : '● 点击麦克风说话', 'mic', 'class="pen-microphone"') : '');
    if (s.view === 'control') return `<div class="pen-control"><span>控制中心 · 界面占位</span>${actionButton('Wi-Fi '+(s.wifi ? '已开启' : '已关闭'), 'wifi')}<label>亮度 <input type="range" min="30" max="100" value="${s.brightness}" data-pen-brightness aria-label="演示屏幕亮度"></label></div>`;
    if (s.view === 'books') return placeholder('词书商店', '内容列表占位') + `<div class="pen-choice-row">${actionButton('小学英语核心短语', 'open', 'data-view="vocabulary"')}${actionButton('四级词书', 'open', 'data-view="vocabulary"')}</div>`;
    if (s.view === 'listening') return placeholder('听力商店', '内容列表占位') + `<div class="pen-choice-row">${actionButton('At the Market', 'open', 'data-view="player"')}</div>`;
    if (s.view === 'international') return placeholder('我的教材', '教材列表占位') + `<div class="pen-choice-row">${actionButton('进入精听跟读', 'open', 'data-view="reading"')}</div>`;
    if (s.view === 'settings') return placeholder('播放设置', '设置界面占位') + `<div class="pen-choice-row">${actionButton('顺序播放', 'mode')}${actionButton('单曲播放', 'mode')}</div>`;
    return placeholder(s.view === 'practice' ? '自由练习' : '键盘查词', '界面待补充，可以返回继续体验');
  }
  const prelude = typeof module === 'object' && module.exports ? require('./gen2-prelude.js') : root.Gen2Prelude;
  function render(scope, contribution = '') {
    const sections = [['background','从硬件升级，到体验重构'],['architecture','功能增长，入口保持清晰'],['components','建立二代的新组件与规范'],['solution','触屏与实体键，共同完成交互'],['experience','从查一个词，到持续学习'],['delivery','让设计在设备上成立']];
    return `<article class="gen2-case">${prelude.intro(scope, contribution)}
    <div class="case-reading"><div class="case-contents"><button type="button" class="case-chapters-toggle" aria-expanded="false" aria-controls="case-chapters">案例章节</button><nav id="case-chapters" class="case-nav" aria-label="案例章节">${sections.map(([id,title])=>`<button type="button" data-section="${id}">${title}</button>`).join('')}</nav></div><div class="case-body">
    ${prelude.background()}${prelude.architecture()}${prelude.components()}${prelude.solution()}
    <section class="case-section" id="case-experience"><h2 data-case-heading tabindex="-1">${sections[4][1]}</h2><div class="gen2-flow-story"><h3>扫描查词：从输入到阅读</h3><p>扫描与键盘分为两个入口。先用示例扫描进入释义，在有限屏幕里按层级浏览词典内容，并保留失败后重新扫描的恢复路径。</p><button type="button" data-gen2-jump="scan">体验扫描查词</button><section class="gen2-lab" aria-labelledby="gen2-lab-title"><div class="gen2-lab-heading"><p class="eyebrow">TRY THE EXPERIENCE</p><h2 id="gen2-lab-title">拿起这支笔，先查一个词。</h2><p>点屏幕入口、拖动切屏，或试试机身旁的 Home 键。</p></div><div class="pen-task-nav" role="group" aria-label="选择体验任务">${[['scan','扫描查词'],['vocabulary','背单词'],['player','听力跟读']].map(([view,label])=>actionButton(label,'open',`data-view="${view}"`)).join('')}</div><div class="pen-device"><div class="pen-top-edge" aria-hidden="true"></div><div class="pen-screen" tabindex="0" role="region" aria-label="二代词典笔演示屏幕，桌面用上下方向键切屏，PageDown 打开控制中心"></div><button type="button" class="pen-home" aria-label="Home：短按回首页，长按进入语音助手" title="短按回首页，长按进入语音助手"><span></span></button></div>
    <div class="pen-desktop-nav" role="group" aria-label="四屏桌面">${desktops.map((name,i)=>`<button type="button" data-pen-page="${i}" aria-label="切换到${name}">${name}</button>`).join('')}</div>
    <div class="pen-support"><div class="pen-scan-strip" hidden><span>按住并拖过英文，模拟扫描</span><button type="button" data-pen-scan aria-label="扫描示例单词 double，拖动或按 Enter">double</button><button type="button" data-pen-fail>体验扫描失败</button></div><div class="pen-context-actions"></div><div class="pen-state-copy" aria-live="polite"></div><p class="pen-feedback" role="status"></p></div><p class="pen-prototype-note">交互原型 · 界面来自二代独立源稿与切换原型，保持 640×172 可视比例。扫描、键盘、语音和评分使用固定示例；未补齐状态明确标注。</p></section><h3>词汇学习：从计划到掌握检验</h3><p>围绕每日学习量建立计划，连接单词学习、掌握选择和专项测试，让当前任务与后续检测有明确衔接。</p><button type="button" data-gen2-jump="vocabulary">体验背单词</button><h3>听力跟读：从听懂到开口</h3><p>将字幕、播放设置、逐句跟读与评分接成连续路径；语音助手则通过 Home 长按和屏幕麦克风分别完成进入与收音。</p><button type="button" data-gen2-jump="player">体验听力跟读</button></div></section>
    <section class="case-section" id="case-delivery"><h2 data-case-heading tabindex="-1">${sections[5][1]}</h2><p>围绕功能、操作路径、页面状态与 UI 还原分模块测试，记录问题、跟进修复并完成版本复测。</p><ol class="gen2-delivery"><li><b>模块测试</b><span>查词、词汇学习、听力等核心任务</span></li><li><b>记录与跟进</b><span>现象、触发条件、修复与遗留项</span></li><li><b>实机复测</b><span>核对路径、反馈与界面呈现</span></li></ol><div class="gen2-evidence-placeholder">实机验证图片／问题修改前后对照 · 待补充</div><h3>1000+ 词书封面的协同交付</h3><p>统筹内容分类、设计需求、进度与质量审核，推进设备端展示验收。封面视觉由设计团队完成。</p></section>
    </div></div><div class="case-footer"><button type="button" data-return>返回作品展廊</button><button type="button" data-next-project="headphones"><span>下一个案例</span><strong>智能学习耳机</strong></button></div></article>`;
  }
  function mount(host) {
    const lab = host.querySelector('.gen2-lab');
    if (!lab) return () => {};
    const screen = lab.querySelector('.pen-screen');
    const home = lab.querySelector('.pen-home');
    const controller = new AbortController();
    const signal = controller.signal;
    prelude.mount(host, signal);
    if (!lab.isConnected) return () => controller.abort();
    let state = initial(), timer, holdTimer, gesture = null, held = false, suppressClick = false, direction = 0, dragOffset = 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const report = text => { lab.querySelector('.pen-feedback').textContent = text; };
    function draw() {
      const previous = screen.innerHTML;
      const next = screenMarkup(state);
      if (previous !== next) {
        const oldFrame = direction ? screen.querySelector('.pen-desktop')?.cloneNode(true) : null;
        screen.innerHTML = next;
        if (direction && !reduced) {
          screen.querySelector('.pen-desktop')?.animate([{ transform:`translateY(calc(${direction*100}% + ${dragOffset}px))` }, { transform:'translateY(0)' }],{duration:320,easing:'cubic-bezier(.22,.72,.26,1)'});
          if(oldFrame){oldFrame.classList.add('pen-outgoing');oldFrame.inert=true;screen.append(oldFrame);oldFrame.animate([{transform:`translateY(${dragOffset}px)`},{transform:`translateY(${-direction*100}%)`}],{duration:320,easing:'cubic-bezier(.22,.72,.26,1)'}).finished.then(()=>oldFrame.remove()).catch(()=>oldFrame.remove());}
        }
      }
      direction = 0; dragOffset = 0;
      screen.style.touchAction = state.view === 'definition' ? 'pan-y' : 'none';
      screen.classList.remove('pen-subtitle-off');
      screen.style.filter = `brightness(${.6 + state.brightness/250})`;
      lab.querySelectorAll('[data-pen-page]').forEach(button => button.setAttribute('aria-pressed',String(state.view === 'desktop' && state.desktop === Number(button.dataset.penPage))));
      lab.querySelector('.pen-scan-strip').hidden = !['scan','scan-error'].includes(state.view);
      const info = meta[state.view] || meta.desktop;
      lab.querySelector('.pen-state-copy').innerHTML = `<strong>${state.view==='desktop'?desktops[state.desktop]:info[0]}</strong><p>${info[1]}</p>`;
      lab.querySelector('.pen-context-actions').innerHTML = state.view === 'definition' ? actionButton('牛津词典','dict-en','aria-pressed="'+(state.dictionary==='english')+'"')+actionButton('简明英汉','dict-zh','aria-pressed="'+(state.dictionary==='concise')+'"') : state.view === 'learning' ? actionButton('进入专项测试','open','data-view="test"') : state.view === 'score' ? actionButton('再练一次','open','data-view="reading"') : '';
      if (state.view !== 'desktop' && !busy(state)) lab.querySelector('.pen-context-actions').insertAdjacentHTML('beforeend', actionButton('返回上一层','back'));
    }
    function send(action) {
      const next = transition(state,action);
      if (next === state) return;
      clearTimeout(timer); state = next; report(''); draw();
      if (state.view==='scanning') timer=setTimeout(()=>send({type:'SCAN_RESULT',failed:Boolean(action.failed)}),800);
      if (state.view==='recognizing') timer=setTimeout(()=>send({type:'RECOGNIZED'}),1000);
      if (state.view==='thinking') timer=setTimeout(()=>send({type:'ANSWER'}),1400);
    }
    const jump = view => { if(busy(state))return;send({type:'OPEN',view}); lab.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'}); };
    host.addEventListener('click', event => {
      const button=event.target.closest('button');if(!button)return;
      if(button.hasAttribute('data-gen2-start'))return jump('scan');
      if(button.dataset.gen2Jump)return jump(button.dataset.gen2Jump);
      if(button.hasAttribute('data-pen-page')){if(busy(state))return;direction=1;state={...state,view:'desktop',desktop:Number(button.dataset.penPage),trail:[]};draw();return;}
      if(button.hasAttribute('data-pen-scan'))return send({type:'SCAN'});
      if(button.hasAttribute('data-pen-fail'))return send({type:'SCAN',failed:true});
      const action=button.dataset.penAction;if(!action)return;
      if(suppressClick){suppressClick=false;return;}
      if(action==='open')send({type:'OPEN',view:button.dataset.view});
      if(action==='back')send({type:'BACK'});
      if(action==='key'){const input=screen.querySelector('[data-pen-query]');if(input)input.value=(input.value+button.dataset.letter).slice(0,48);}
      if(action==='key-delete'){const input=screen.querySelector('[data-pen-query]');if(input)input.value=input.value.slice(0,-1);}
      if(action==='key-search'){const input=screen.querySelector('[data-pen-query]');if(input?.value.trim().toLowerCase()==='double')send({type:'OPEN',view:'definition'});else report('此原型使用 double 固定词条，请输入 double 体验。');}
      if(action==='mic')send({type:'MIC'});
      if(action==='play'){send({type:'PLAY'});report(state.playing?'演示播放中，音频待补充':'演示已暂停');}
      if(action==='subtitle'){report('字幕显示设置已切换（交互示意）');screen.classList.toggle('pen-subtitle-off');}
      if(action==='wifi')send({type:'WIFI'});
      if(action==='known'||action==='unknown'){send({type:'KNOWN',value:action==='known'});report(state.known?'已选择「我认识」，可继续专项测试。':'已选择「我不认识」，保留当前单词继续学习。');}
      if(action==='dict-en'||action==='dict-zh')send({type:'DICTIONARY',value:action==='dict-en'?'english':'concise'});
      if(action==='check'){const value=screen.querySelector('[data-pen-spelling]')?.value.trim().toLowerCase();report(value==='fantasy'?'拼写正确，完成本次示例练习。':'请再试一次，示例单词为 fantasy。');}
      if(action==='read-record'){const recording=button.dataset.recording==='true';button.dataset.recording=String(!recording);button.textContent=recording?'开始演示录音':'结束演示录音';report(recording?'演示录音结束，可以查看评分。':'正在演示录音，再次点击结束。');}
      if(action==='mode'){send({type:'BACK'});report('已选择'+button.textContent+'（演示设置）');}
      if(action==='demo-control'){send({type:'CONTROL'});lab.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});}
      if(action==='demo-assistant'){send({type:'ASSISTANT'});lab.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});}
    },{signal});
    lab.addEventListener('change',event=>{if(event.target.matches('[data-pen-daily]'))send({type:'DAILY',value:event.target.value});},{signal});
    lab.addEventListener('input',event=>{if(event.target.matches('[data-pen-brightness]')){state=transition(state,{type:'BRIGHTNESS',value:event.target.value});screen.style.filter=`brightness(${.6+state.brightness/250})`; }},{signal});
    screen.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      const box=screen.getBoundingClientRect();gesture={x:event.clientX,y:event.clientY,top:event.clientY-box.top<Math.max(12,box.height*.12),desktop:state.view==='desktop',pointer:event.pointerId};
    },{signal});
    screen.addEventListener('pointermove',event=>{
      if(!gesture||gesture.pointer!==event.pointerId)return;
      const dy=event.clientY-gesture.y;
      if((gesture.desktop||gesture.top)&&Math.abs(dy)>5&&!screen.hasPointerCapture(event.pointerId))screen.setPointerCapture(event.pointerId);
      if(gesture.desktop&&!gesture.top&&Math.abs(dy)>5){
        const offset=Math.max(-screen.clientHeight*.9,Math.min(screen.clientHeight*.9,dy));
        screen.querySelector('.pen-desktop')?.style.setProperty('transform',`translateY(${offset}px)`);
        const nextDirection=dy<0?1:-1;
        if(gesture.direction!==nextDirection){
          screen.querySelector('.pen-neighbor')?.remove();
          const wrapper=document.createElement('div');wrapper.innerHTML=screenMarkup({...state,desktop:(state.desktop+nextDirection+4)%4});
          const neighbor=wrapper.firstElementChild;neighbor.classList.add('pen-neighbor');neighbor.inert=true;neighbor.setAttribute('aria-hidden','true');screen.append(neighbor);gesture.direction=nextDirection;
        }
        screen.querySelector('.pen-neighbor')?.style.setProperty('transform',`translateY(calc(${nextDirection*100}% + ${offset}px))`);
      }
    },{signal});
    function finishGesture(event,cancelled=false){
      if(!gesture||gesture.pointer!==event.pointerId)return;
      const g=gesture;gesture=null;
      if(screen.hasPointerCapture(event.pointerId))screen.releasePointerCapture(event.pointerId);
      const dy=event.clientY-g.y,dx=event.clientX-g.x;
      screen.querySelector('.pen-neighbor')?.remove();
      const active=screen.querySelector('.pen-desktop');
      if(active&&!reduced&&(cancelled||Math.abs(dy)<24))active.animate([{transform:active.style.transform||'none'},{transform:'none'}],{duration:180,easing:'ease-out'});
      active?.style.removeProperty('transform');
      if(cancelled||Math.abs(dy)<24||Math.abs(dy)<Math.abs(dx))return;
      suppressClick=true;setTimeout(()=>{suppressClick=false;},0);
      if(g.top&&dy>0)send({type:'CONTROL'});
      else if(g.desktop){direction=dy<0?1:-1;dragOffset=Math.max(-screen.clientHeight*.9,Math.min(screen.clientHeight*.9,dy));send({type:'PAGE',delta:direction});}
    }
    screen.addEventListener('pointerup',event=>finishGesture(event),{signal});
    screen.addEventListener('pointercancel',event=>finishGesture(event,true),{signal});
    screen.addEventListener('lostpointercapture',()=>{gesture=null;screen.querySelector('.pen-neighbor')?.remove();screen.querySelector('.pen-desktop')?.style.removeProperty('transform');},{signal});
    screen.addEventListener('wheel',event=>{if(state.view==='desktop'&&Math.abs(event.deltaY)>10){event.preventDefault();if(!screen.dataset.wheeling){screen.dataset.wheeling='1';direction=event.deltaY>0?1:-1;send({type:'PAGE',delta:direction});setTimeout(()=>delete screen.dataset.wheeling,380);}}},{passive:false,signal});
    screen.addEventListener('keydown',event=>{if(event.target.matches('[data-pen-query]')&&event.key==='Enter'){event.preventDefault();screen.querySelector('[data-pen-action="key-search"]')?.click();return;}if(event.target!==screen)return;if(['ArrowDown','ArrowUp'].includes(event.key)&&state.view==='desktop'){event.preventDefault();direction=event.key==='ArrowDown'?1:-1;send({type:'PAGE',delta:direction});}if(event.key==='PageDown'){event.preventDefault();send({type:'CONTROL'});}},{signal});
    home.addEventListener('pointerdown',event=>{if(event.button!==0)return;held=false;home.setPointerCapture(event.pointerId);holdTimer=setTimeout(()=>{held=true;send({type:'ASSISTANT'});},600);},{signal});
    const cancelHold=()=>{clearTimeout(holdTimer);};
    home.addEventListener('pointerup',cancelHold,{signal});home.addEventListener('pointercancel',()=>{cancelHold();held=true;},{signal});home.addEventListener('lostpointercapture',cancelHold,{signal});
    home.addEventListener('click',()=>{if(!held)send({type:'HOME'});held=false;},{signal});
    home.addEventListener('keydown',event=>{if(event.key==='Enter'&&event.shiftKey){event.preventDefault();send({type:'ASSISTANT'});}},{signal});
    lab.querySelector('[data-pen-scan]').addEventListener('pointerdown',event=>{if(event.button!==0)return;event.currentTarget.setPointerCapture(event.pointerId);event.currentTarget.dataset.start=String(event.clientX);},{signal});
    lab.querySelector('[data-pen-scan]').addEventListener('pointerup',event=>{if(Math.abs(event.clientX-Number(event.currentTarget.dataset.start))>15)send({type:'SCAN'});},{signal});
    const observer=new MutationObserver(()=>{if(!host.isConnected)cleanup();});
    observer.observe(document.body,{childList:true,subtree:true});
    function cleanup(){controller.abort();clearTimeout(timer);clearTimeout(holdTimer);observer.disconnect();}
    draw(); return cleanup;
  }
  const api = {initial,transition,screenMarkup,render,mount};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.Gen2Case=api;
})(typeof window==='object'?window:globalThis);
