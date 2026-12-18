window.Gen1Case = (() => {
  const contexts = [
    { title: '用户场景与痛点', note: '聚焦学生与家长，梳理查词和跟读场景，并收集同类产品操作卡顿、交互繁琐的问题。' },
    { title: '功能与硬件约束', note: '明确查词翻译、背单词和听力宝三类任务。设备只有电源键和音量键，浏览与选择主要由触屏承担。' },
    { title: '设计策略', note: '把高频功能放在首屏，减少页面层级，并统一触控、实体按键和系统状态的反馈。' }
  ];
  const modes = [
    { name: '基础工具', src: 'gen1-home-tools-hd.png', width: 2486, alt: '查词翻译、语法分析、语音助手、古诗词、生词本、历史记录和设置', intro: '高频工具聚合在同一屏，自动浏览完整功能。' },
    { name: '背单词', src: 'gen1-home-words-hd.png', width: 2978, alt: '背单词入口和已下载词书', intro: '背单词入口与已下载词书在同一屏。' },
    { name: '听力宝', src: 'gen1-home-listening-hd.png', width: 3084, alt: '听力宝入口和已下载听力内容', intro: '听力宝入口与已下载内容在同一屏。' }
  ];
  const delivery = [
    ['研发沟通', '对齐功能入口、触控行为与按键分工，明确需在设备端实现的状态。'],
    ['核心路径测试', '按查词、单词学习和听力播放的任务顺序检查页面衔接。'],
    ['实机还原检查', '核对界面信息、手势引导、按钮层级和反馈是否与设计一致。'],
    ['问题复测', '把发现的问题带回版本迭代，再次验证修正后的操作路径。']
  ];
  const buttonGroup = (items, attribute, selected = 0) => items.map((item, index) => `<button type="button" ${attribute}="${index}" aria-pressed="${index === selected}">${String(index + 1).padStart(2, '0')} <span>${Array.isArray(item) ? item[0] : item.name || item.title}</span></button>`).join('');

  const fontWeights = [['常规', 400], ['中等', 500], ['粗体', 700]];
  const specColors = [
    ['图标灰', '#A3A2B2'], ['背景色', '#191920'], ['高亮绿', '#00CDAD'],
    ['蓝色', '#006AEA'], ['橙色', '#FF5C00']
  ];
  const iconNames = [
    '同步', '删除', '声音', '打印', '收藏', '音频', '文本', '下载', '声音',
    '切换', '确认', '时间', '停止', '设置', '文件夹', '无线网络', '蓝牙',
    '音量', '亮度', '清理', '完成', '下载', '帮助', '退格', '大写', '链接'
  ];

  function iconRow(offset, reverse = false) {
    const icons = iconNames.slice(offset, offset + 13).map((name, index) =>
      `<img src="assets/gen1-figma-icon-${offset + index + 1}.png" alt="${name}" width="40" height="40" loading="lazy" draggable="false">`
    ).join('');
    return `<div class="g1-icon-window${reverse ? ' g1-icon-reverse' : ''}" tabindex="0" role="region" aria-label="${reverse ? '第二排系统图标' : '第一排系统图标'}"><div class="g1-icon-track"><div>${icons}</div><div aria-hidden="true">${icons}</div></div></div>`;
  }

  function componentLab() {
    return `<section class="case-section g1-section" id="case-components">
      <h2 data-case-heading tabindex="-1">设计组件规范</h2>
      <div class="g1-spec-grid">
        <div class="g1-spec-card">
          <div class="g1-spec-heading"><h3>字体</h3><div class="g1-spec-weights" role="group" aria-label="试用字体字重">
            ${fontWeights.map(([name, weight], i) => `<button type="button" data-g1-weight="${weight}" aria-pressed="${i === 2}">${name}</button>`).join('')}
          </div></div>
          <div class="g1-spec-type" id="g1-spec-type">
            <div><small>Noto Sans SC</small><strong lang="zh-CN">查词翻译</strong></div>
            <div><small>Roboto</small><strong lang="en">Dictionary Pen</strong></div>
          </div>
        </div>
        <div class="g1-spec-card">
          <div class="g1-spec-heading"><h3>色彩</h3><output id="g1-spec-color-name">高亮绿 · #00CDAD</output></div>
          <div class="g1-spec-color-preview" id="g1-spec-color-preview"><i aria-hidden="true"></i><span>设备端色彩预览</span></div>
          <div class="g1-spec-swatches" role="group" aria-label="试用原稿色彩">
            ${specColors.map(([name, color], i) => `<button type="button" data-g1-swatch="${i}" aria-pressed="${i === 2}" style="--swatch:${color}" aria-label="${name} ${color}"></button>`).join('')}
          </div>
        </div>
      </div>
      <div class="g1-icon-library">
        <div class="g1-spec-heading"><h3>系统图标</h3></div>
        ${iconRow(0)}${iconRow(13, true)}
      </div>
    </section>`;
  }
  const deliveryDetail = index => `<span>交付环节 ${String(index + 1).padStart(2, '0')} / 04</span><h3>${delivery[index][0]}</h3><p>${delivery[index][1]}</p>`;


  function hero() {
    return '<figure class="g1-product"><img src="assets/dictionary-product.webp" width="649" height="601" alt="一代词典笔及新东方商务印书馆包装" fetchpriority="high"></figure>';
  }

  function earlySections() {
    return `<section class="case-section g1-section" id="case-background">
      <div class="g1-background">
        <div class="g1-background-story">
          <h2 data-case-heading tabindex="-1">项目背景</h2>
          <p class="g1-background-intro">为学生提供更权威、更全面的学习内容。</p>
          <div class="g1-resource-pillars"><strong>权威词典</strong><strong>新东方词书</strong><strong>听力资源</strong></div>
          <p class="g1-background-description">公司与商务印书馆合作，结合新东方多年积累的词书和听力内容，规划初代入门词典笔。</p>
        </div>
        <div class="g1-background-work"><h3>我的核心工作</h3><ul><li>竞品研究与功能规划</li><li>交互体验与 UI 视觉设计</li><li>研发协同、实机验收及包装物料</li></ul></div>
      </div>
    </section>
    <section class="case-section g1-section" id="case-challenge">
      <h2 data-case-heading tabindex="-1">约束与策略</h2>
      <div class="g1-strategy">
        ${contexts.map(({title, note}, index) => '<article class="g1-note-card"><button type="button" class="g1-note-trigger" data-g1-note="' + index + '" aria-expanded="false" aria-controls="g1-note-body-' + index + '"><span class="g1-note-title">' + title + '</span><span class="g1-note-lead">' + [ '从学生与家长的查词、跟读任务出发。', '电源与音量按键，小屏触控承接浏览与选择。', '高频功能前置，让每次操作得到明确反馈。' ][index] + '</span><span class="g1-note-action" aria-hidden="true">查看思路 <b>＋</b></span></button><div class="g1-note-body" id="g1-note-body-' + index + '" aria-hidden="true"><div><p>' + note + '</p></div></div></article>').join('')}
      </div>
    </section>
    ${componentLab()}
    <section class="case-section g1-section" id="case-architecture">
      <h2 data-case-heading tabindex="-1">三屏信息架构</h2>
      <div class="g1-architecture">
        <div class="g1-mode-tabs" role="group" aria-label="选择词典笔首页">
          ${modes.map(({name}, index) => `<button type="button" data-g1-mode="${index}" aria-pressed="${index === 0}">${name}</button>`).join('')}
        </div>
        <div class="g1-mode-stage">
          <div class="g1-device-shell">
            <div class="g1-pen-portrait"><img src="assets/gen1-device-transparent.webp" alt="" loading="lazy" draggable="false"></div>
            <div class="g1-device-viewport" role="region" aria-label="词典笔屏幕，自动横向浏览">
              <div class="g1-device-strip" data-mode="0"><img id="g1-device-screen" src="assets/${modes[0].src}" width="${modes[0].width}" height="536" alt="${modes[0].alt}" loading="lazy" draggable="false"><img id="g1-device-contrast" src="assets/${modes[0].src}" alt="" aria-hidden="true" loading="lazy" draggable="false"></div>
            </div>
          </div>
        </div>
        <div class="g1-mode-foot">
          <p><strong id="g1-mode-name">${modes[0].name}</strong><span id="g1-mode-intro">${modes[0].intro}</span></p>
        </div>
      </div>
    </section>`;
  }


  const taskScreens = [
    { name: '查词翻译', copy: '扫描与键盘双入口，让查询自然走向词条理解。' },
    { name: '背单词', copy: '从词书资源进入新学、复习和听写，围绕同一本词书继续学习。' },
    { name: '听力宝', copy: '从分级资源选择内容，在播放过程中查看字幕与进度。' }
  ];
  const controlStates = [
    ['Wi-Fi 与蓝牙连接', 'control-connected', 'control-connected'],
    ['初始状态', 'control-idle', 'control'],
    ['有学习状态时', 'control-learning', 'control-learning']
  ];
  const taskPaths = [
    [['扫描入口', 'lookup'], ['键盘查询', 'keyboard'], ['查询结果', 'result']],
    [['学习首页', 'vocabulary'], ['词书商店', 'store']],
    [['听力首页', 'listening'], ['分级资源', 'library'], ['字幕播放', 'player']]
  ];
  const taskHotspots = {
    '0:0': [['0:2', '扫描查询', 2, 28, 63, 64], ['0:1', '键盘查询', 73, 30, 25, 58]],
    '0:1': [['0:2', '确认查询', 85, 78, 14, 21]],
    '1:0': [['1:1', '打开词书商店', 2, 22, 31, 74]],
    '2:0': [['2:1', '打开听力商店', 2, 22, 31, 74], ['2:2', '打开播放', 59, 60, 14, 30]],
    '2:1': [['2:2', '播放所选内容', 2, 23, 94, 58]]
  };
  function hotspots(task, step) {
    return (taskHotspots[task + ':' + step] || []).map(([target, name, x, y, w, h]) =>
      '<button class="g1-ui-hotspot" type="button" data-g1-path="' + target + '" aria-label="' + name + '" style="left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + h + '%"></button>').join('');
  }
  function taskExplorer(index) {
    const path = taskPaths[index];
    return '<div class="g1-task-explorer"><div role="group" aria-label="' + taskScreens[index].name + '界面路径">' +
      path.map(([name], step) => '<button type="button" data-g1-path="' + index + ':' + step + '" aria-pressed="' + (step === 0) + '">' + name + '</button>').join('') +
      '</div><div class="g1-ui-frame"><img id="g1-path-' + index + '" src="assets/gen1-source-' + path[0][1] + '.png" alt="' + path[0][0] + '" width="800" height="268" loading="lazy"><div id="g1-hotspots-' + index + '">' + hotspots(index, 0) + '</div></div></div>';
  }
  function screenCard(title, asset) {
    return '<figure class="g1-work-card"><div class="g1-ui-frame"><img src="assets/gen1-source-' + asset + '.png" alt="' + title + '" width="800" height="268" loading="lazy"></div><figcaption>' + title + '</figcaption></figure>';
  }
  function motionSlot(key, title, preview, motionTitle = title) {
    return '<figure class="g1-work-card"><div class="g1-ui-frame" data-g1-media="' + key + '" data-label="' + motionTitle + '"><img src="assets/gen1-source-' + preview + '.png" alt="' + title + '静态预览" width="800" height="268" loading="lazy"><span class="g1-motion-label">动图待补充</span></div><figcaption>' + title + '</figcaption></figure>';
  }
  function taskSections() {
    const heading = ({ name, copy }) => `<header><h3>${name}</h3><p>${copy}</p></header>`;
    return `<section class="case-section g1-section" id="case-experience">
      <h2 data-case-heading tabindex="-1">核心任务</h2>
      <div class="g1-task-navigation" role="group" aria-label="跳转到核心任务">
        ${taskScreens.map(({ name }, i) => `<button type="button" data-g1-focus="${i}">${name}</button>`).join('')}
      </div>
      <article class="g1-task-story g1-lookup-story" id="g1-story-0">
        ${heading(taskScreens[0])}
        <div class="g1-lookup-comparison">
          ${taskExplorer(0)}
          ${motionSlot('lookup', '词条结果', 'result', '查词过程')}
        </div>
      </article>
      <article class="g1-task-story g1-learning-story" id="g1-story-1">
        ${heading(taskScreens[1])}
        <div class="g1-learning-board">
          ${taskExplorer(1)}
          <div class="g1-learning-previews">
            ${motionSlot('learning', '资源下载', 'learning')}
            ${motionSlot('dictation', '资源选择', 'dictation')}
          </div>
        </div>
      </article>
      <article class="g1-task-story g1-listening-story" id="g1-story-2">
        ${heading(taskScreens[2])}
        <div class="g1-listening-layout">
          <div class="g1-listening-player">
            ${taskExplorer(2)}
            ${screenCard('播放器与进度控制', 'player-controls')}
          </div>
          <div class="g1-listening-previews">
            ${motionSlot('library', '分级资源浏览', 'library')}
            ${motionSlot('player', '字幕跟随播放', 'player')}
          </div>
        </div>
      </article>
    </section>`;
  }
  function systemSection() {
    return `<section class="case-section g1-section" id="case-system">
      <div class="g1-control-layout">
        <div class="g1-control-sidebar">
          <h2 data-case-heading tabindex="-1">控制中心</h2>
          <p>把播放、词书进度与连接状态放在一起，学习过程中随时确认设备状态。</p>
          <div class="g1-control-tabs" role="group" aria-label="选择控制中心状态">
            ${controlStates.map(([name], i) => `<button type="button" data-g1-control="${i}" aria-pressed="${i === 0}">${name}</button>`).join('')}
          </div>
        </div>
        <div class="g1-control-display">
          ${controlStates.map(([title, key, preview], i) =>
            `<div class="g1-control-panel"${i ? ' hidden' : ''}>${motionSlot(key, title, preview)}</div>`
          ).join('')}
        </div>
      </div>
    </section>`;
  }
  const overviewAssets = [
    ['notebook', '生词本 · 单词'], ['print-list', '打印单词列表'], ['assistant', '语音助手'],
    ['sentences', '生词本 · 句子'], ['settings', '多行扫描设置'], ['wifi', '无线网络'],
    ['print', '打印设备连接'], ['brightness', '屏幕亮度'], ['assistant-response', '语音助手对话'],
    ['volume', '音量设置'], ['bluetooth', '蓝牙连接'], ['orientation', '握笔方向'],
    ['keyboard', '键盘查询'], ['store', '词书商店'], ['learning', '单词学习'],
    ['lookup', '扫描查词'], ['library', '分级听力'], ['dictation', '听写选择'],
    ['result', '词条详情'], ['vocabulary', '学习计划'], ['listening', '听力播放'],
    ['player', '字幕'], ['control', '控制中心'], ['control-learning', '学习状态']
  ];
  function reviewColumns(count) {
    return Array.from({ length: count }, (_, column) => {
      const tiles = overviewAssets.filter((_, index) => index % count === column).map(([asset, title]) => {
        const filename = 'gen1-source-' + asset + '.png';
        const src = 'assets/' + filename;
        return '<figure class="g1-review-tile" tabindex="0" aria-label="' + title + '"><div class="g1-ui-frame"><img src="' + src +
          '" data-g1-asset="' + filename + '" data-original-src="' + src + '" alt="' + title +
          '" width="800" height="268" loading="lazy" draggable="false"></div><figcaption>' + title + '</figcaption></figure>';
      }).join('');
      return '<div class="g1-review-column"><div class="g1-review-track"><div class="g1-review-group">' + tiles + '</div><div class="g1-review-group" aria-hidden="true" inert>' + tiles + '</div></div></div>';
    }).join('');
  }
  function overviewSection() {
    return '<section class="case-section g1-section" id="case-overview"><h2 data-case-heading tabindex="-1">整体画面审阅</h2><div class="g1-review-wall" data-columns="3" tabindex="0" role="region" aria-label="设计界面总览">' + reviewColumns(3) + '</div></section>';
  }
  function mediaEditor() {
    if (typeof location === 'undefined' || !new URL(location.href).searchParams.has('edit-media')) return '';
    return window.Gen1Media.editor();
  }
  function sections() {
    return earlySections() + taskSections() + systemSection() + overviewSection() +
      '<section class="case-section g1-section" id="case-delivery"><h2 data-case-heading tabindex="-1">研发协作与验收</h2><div class="g1-delivery"><div class="g1-delivery-steps" role="group" aria-label="查看交付与验收环节">' + buttonGroup(delivery, 'data-g1-delivery') + '</div><div class="g1-delivery-detail" aria-live="polite">' + deliveryDetail(0) + '</div></div></section>' + mediaEditor();
  }
  let root;
  let reducedMotion;
  let modeIndex = 0;
  let autoFrame;
  let autoStart = 0;
  const setPressed = (selector, active) => root.querySelectorAll(selector).forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
  function setMode(index) {
    modeIndex = index;
    const mode = modes[index];
    const screen = root.querySelector('#g1-device-screen');
    screen.src = window.PortfolioImage('assets/' + mode.src);
    screen.width = mode.width;
    screen.alt = mode.alt;
    screen.dataset.g1Asset = mode.src;
    screen.dataset.originalSrc = 'assets/' + mode.src;
    const contrast = root.querySelector('#g1-device-contrast');
    contrast.src = screen.src;
    contrast.dataset.g1Asset = mode.src;
    contrast.dataset.originalSrc = screen.dataset.originalSrc;
    root.querySelector('.g1-device-strip').dataset.mode = String(index);
    window.Gen1Media.refresh?.();
    root.querySelector('.g1-device-viewport').scrollLeft = 0;
    root.querySelector('#g1-mode-name').textContent = mode.name;
    root.querySelector('#g1-mode-intro').textContent = mode.intro;
    setPressed('[data-g1-mode]', index);
    autoStart = 0;
  }
  function autoBrowse(time) {
    if (!root) return;
    if (!autoStart) autoStart = time;
    const viewport = root.querySelector('.g1-device-viewport');
    const rect = viewport.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight && !document.hidden) {
      const progress = ((time - autoStart) % 16000) / 16000;
      const distance = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const position = progress < .1 ? 0 : progress < .45 ? (progress - .1) / .35 : progress < .6 ? 1 : Math.max(0, 1 - (progress - .6) / .4);
      viewport.scrollLeft = distance * position;
    }
    autoFrame = window.requestAnimationFrame(autoBrowse);
  }
  function reviewMove(event) {
    const tile = event.target.closest('.g1-review-tile');
    if (!tile || reducedMotion.matches || event.pointerType === 'touch') return;
    const rect = tile.getBoundingClientRect();
    tile.style.setProperty('--tilt-y', ((event.clientX - rect.left) / rect.width - .5) * 7 + 'deg');
    tile.style.setProperty('--tilt-x', (.5 - (event.clientY - rect.top) / rect.height) * 7 + 'deg');
  }
  function reviewResize() {
    const wall = root.querySelector('.g1-review-wall');
    const count = window.innerWidth <= 620 ? 2 : 3;
    if (wall.dataset.columns === String(count)) return;
    wall.dataset.columns = String(count);
    wall.innerHTML = reviewColumns(count);
    window.Gen1Media.refresh?.();
  }
  function mount(container, motionPreference) {
    unmount();
    root = container;
    reducedMotion = motionPreference;
    modeIndex = 0;
    root.addEventListener('change', window.Gen1Media.upload);
    root.addEventListener('click', window.Gen1Media.handleClick);
    window.Gen1Media.mount(root);
    autoStart = 0;
    if (window.requestAnimationFrame && !reducedMotion.matches) autoFrame = window.requestAnimationFrame(autoBrowse);
    if (window.addEventListener) {
      reviewResize();
      window.addEventListener('resize', reviewResize);
      const wall = root.querySelector('.g1-review-wall');
      wall.addEventListener('pointermove', reviewMove, { passive: true });
    }
  }
  function unmount() {
    if (root) {
      root.removeEventListener('change', window.Gen1Media.upload);
      root.removeEventListener('click', window.Gen1Media.handleClick);
      const wall = root.querySelector('.g1-review-wall');
      wall?.removeEventListener('pointermove', reviewMove);
      window.removeEventListener?.('resize', reviewResize);
    }
    window.Gen1Media?.unmount();
    root = undefined;
    if (autoFrame) window.cancelAnimationFrame(autoFrame);
    autoFrame = undefined;
  }
  function handleClick(button) {
    if (!root) return false;
    const d = button.dataset;
    if (d.g1Note !== undefined) {
      const selected = Number(d.g1Note);
      const expand = button.getAttribute('aria-expanded') !== 'true';
      root.querySelectorAll('.g1-note-card').forEach((card, index) => {
        const open = expand && index === selected;
        card.classList.toggle('is-open', open);
        card.querySelector('.g1-note-trigger').setAttribute('aria-expanded', String(open));
        card.querySelector('.g1-note-body').setAttribute('aria-hidden', String(!open));
        card.querySelector('.g1-note-action').innerHTML = open ? '收起思路 <b>−</b>' : '查看思路 <b>＋</b>';
      });
      return true;
    }
    if (d.g1Mode !== undefined) { setMode(Number(d.g1Mode)); return true; }
    if (d.g1Focus !== undefined) {
      root.querySelector('#g1-story-' + d.g1Focus).scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
      return true;
    }
    if (d.g1Path !== undefined) {
      const [task, step] = d.g1Path.split(':').map(Number);
      const [name, asset] = taskPaths[task][step];
      root.querySelectorAll('[data-g1-path^="' + task + ':"]').forEach((item, i) => item.setAttribute('aria-pressed', String(i === step)));
      const image = root.querySelector('#g1-path-' + task);
      image.src = window.PortfolioImage('assets/gen1-source-' + asset + '.png');
      image.alt = name;
      image.dataset.g1Asset = 'gen1-source-' + asset + '.png';
      image.dataset.originalSrc = image.src;
      window.Gen1Media.refresh?.();
      root.querySelector('#g1-hotspots-' + task).innerHTML = hotspots(task, step);
      return true;
    }
    if (d.g1Control !== undefined) {
      const index = Number(d.g1Control);
      setPressed('[data-g1-control]', index);
      root.querySelectorAll('.g1-control-panel').forEach((panel, i) => {
        panel.hidden = i !== index;
        if (panel.hidden) panel.querySelector('video')?.pause();
      });
      return true;
    }
    if (d.g1Weight !== undefined) {
      const weight = Number(d.g1Weight);
      setPressed('[data-g1-weight]', fontWeights.findIndex(([, value]) => value === weight));
      root.querySelector('#g1-spec-type').style.setProperty('--g1-weight', weight);
      return true;
    }
    if (d.g1Swatch !== undefined) {
      const index = Number(d.g1Swatch);
      const [name, color] = specColors[index];
      setPressed('[data-g1-swatch]', index);
      root.querySelector('#g1-spec-color-preview').style.setProperty('--g1-swatch', color);
      root.querySelector('#g1-spec-color-name').textContent = name + ' · ' + color;
      return true;
    }
    if (d.g1Delivery !== undefined) {
      const index = Number(d.g1Delivery);
      setPressed('[data-g1-delivery]', index);
      root.querySelector('.g1-delivery-detail').innerHTML = deliveryDetail(index);
      return true;
    }
    return false;
  }
  return { hero, sections, mount, unmount, handleClick };
})();
