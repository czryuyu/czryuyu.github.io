// Published recordings can be assigned stable Site asset URLs here.
window.GEN1_RECORDINGS = {
  lookup: '',
  learning: 'assets/gen1-replacements/resource-download.gif',
  dictation: 'assets/gen1-replacements/resource-selection.gif',
  library: '', player: '',
  'control-idle': '', 'control-learning': '', 'control-connected': ''
};
window.Gen1Media = (() => {
  const publishedImages = {
    'gen1-source-control-connected.png': 'assets/gen1-replacements/control-connected.gif',
    'gen1-source-dictation.png': 'assets/gen1-replacements/dictation.gif',
    'gen1-source-keyboard.png': 'assets/gen1-replacements/keyboard.gif',
    'gen1-source-learning.png': 'assets/gen1-replacements/learning.gif',
    'gen1-source-player-controls.png': 'assets/gen1-replacements/player-controls.png',
    'gen1-source-result.png': 'assets/gen1-replacements/result.gif',
    'gen1-source-store.png': 'assets/gen1-replacements/store.gif',
    'gen1-source-vocabulary.png': 'assets/gen1-replacements/vocabulary.gif'
  };
  let root;
  let generation = 0;
  const urls = new Map();
  const savedFiles = new Map();
  const image = (name, title) => ({ key: 'image:' + name, title, src: 'assets/' + name, type: 'image' });
  const screen = (name, title) => image('gen1-source-' + name + '.png', title);
  const motion = (key, title, preview) => ({ key, title, src: 'assets/gen1-source-' + preview + '.png', preview, type: 'motion' });
  const groups = [
    ['三屏首页', 'case-architecture', [image('gen1-home-tools-hd.png', '基础工具首页'), image('gen1-home-words-hd.png', '背单词首页'), image('gen1-home-listening-hd.png', '听力宝首页')]],
    ['查词翻译', 'g1-story-0', [screen('lookup', '扫描入口'), screen('keyboard', '键盘查询'), screen('result', '词条结果'), motion('lookup', '查词过程', 'result')]],
    ['背单词', 'g1-story-1', [screen('vocabulary', '词书与今日任务'), screen('store', '词书商店'), screen('learning', '单词学习'), screen('dictation', '听写选择'), motion('learning', '资源下载', 'learning'), motion('dictation', '资源选择', 'dictation')]],
    ['听力宝', 'g1-story-2', [screen('listening', '听力首页'), screen('library', '分级资源'), screen('player', '字幕播放'), screen('player-controls', '播放器与进度控制'), motion('library', '分级资源浏览', 'library'), motion('player', '字幕跟随播放', 'player')]],
    ['控制中心', 'case-system', [screen('control-connected', 'Wi-Fi 与蓝牙连接'), screen('control', '初始状态'), screen('control-learning', '有学习状态'), motion('control-connected', '连接状态演示', 'control-connected'), motion('control-idle', '初始状态演示', 'control'), motion('control-learning', '学习状态演示', 'control-learning')]],
    ['其他界面', 'case-overview', [['notebook', '生词本 · 单词'], ['sentences', '生词本 · 句子'], ['print-list', '打印单词列表'], ['print', '打印设备连接'], ['assistant', '语音助手'], ['assistant-response', '语音助手对话'], ['settings', '多行扫描设置'], ['wifi', '无线网络'], ['bluetooth', '蓝牙连接'], ['brightness', '屏幕亮度'], ['volume', '音量设置'], ['orientation', '握笔方向']].map(([name, title]) => screen(name, title))]
  ];
  const catalog = new Map(groups.flatMap(([group, target, items]) => items.map(item => [item.key, { ...item, group, target }])));
  function editor() {
    return `<details class="g1-media-editor" id="g1-media-manager" open><summary>图片与动图资源管理</summary>
      <p>按功能模块找到画面，再在卡片内替换。修改仅保存在当前浏览器；完成后下载资源包交给维护者发布。</p>
      <div class="g1-media-toolbar"><button type="button" data-g1-export>下载替换资源包</button><span data-g1-count>尚未替换资源</span></div><p id="g1-export-status" role="status"></p>
      <nav class="g1-media-nav" aria-label="资源功能模块">${groups.map(([name], i) => `<a href="#g1-media-group-${i}">${name}</a>`).join('')}</nav>
      ${groups.map(([name, target, items], i) => `<section class="g1-media-group" id="g1-media-group-${i}" aria-labelledby="g1-media-heading-${i}"><header><h3 id="g1-media-heading-${i}">${name}</h3><button type="button" data-g1-locate="${target}">查看正文位置 ↗</button></header><div class="g1-media-grid">${items.map(item => `<article class="g1-media-card" data-g1-card="${item.key}"><div class="g1-media-card-heading"><span>${item.type === 'motion' ? '演示动图' : '静态界面'}</span><span data-g1-card-state>${item.type === 'motion' ? '动图待补充' : '原始图片'}</span></div><div class="g1-media-preview" data-g1-preview><img src="${item.src}" alt="${name} · ${item.title}" loading="lazy"></div><h4>${item.title}</h4><p data-g1-filename>${item.type === 'motion' ? '当前为静态参考，待上传 GIF / MP4' : '同一界面在正文与总览中同步替换'}</p><label>替换${item.type === 'motion' ? '动图' : '图片'}<input type="file" ${item.type === 'motion' ? `data-g1-upload="${item.key}" accept="image/gif,video/mp4"` : `data-g1-image-upload="${item.key.slice(6)}" accept="image/png,image/jpeg,image/webp,image/gif"`} aria-label="${name} · ${item.title} · 替换${item.type === 'motion' ? '动图' : '图片'}"><span role="status"></span></label><button type="button" data-g1-reset="${item.key}" disabled>撤销本地替换</button></article>`).join('')}</div></section>`).join('')}
      <p>静态图片：PNG / JPG / WebP / GIF；演示动图：GIF / MP4。每个文件不超过 50 MB。设备界面展示比例为 800∶268，首页长图保留完整比例。</p></details>`;
  }
  function refreshCards() {
    if (!root) return;
    root.querySelectorAll('[data-g1-card]').forEach(card => {
      const key = card.dataset.g1Card, item = catalog.get(key), file = savedFiles.get(key);
      const asset = item.preview ? 'gen1-source-' + item.preview + '.png' : key.slice(6);
      const recording = item.preview && window.GEN1_RECORDINGS[key];
      const previewKey = item.preview && !recording ? 'image:' + asset : key;
      const previewFile = file || savedFiles.get(previewKey);
      const src = urls.get(key) || urls.get(previewKey) || recording || publishedImages[asset] || item.src;
      const video = previewFile ? previewFile.type === 'video/mp4' : /\.mp4(?:$|\?)/i.test(src);
      const animated = video || (previewFile ? previewFile.type === 'image/gif' : /\.gif(?:$|\?)/i.test(src));
      const preview = card.querySelector('[data-g1-preview]');
      if (preview.dataset.src !== src) {
        const media = document.createElement(video ? 'video' : 'img');
        media.src = window.PortfolioImage(src);
        if (video) { media.controls = true; media.playsInline = true; media.preload = 'metadata'; }
        else { media.alt = item.title; media.loading = 'lazy'; }
        preview.replaceChildren(media);
        preview.dataset.src = src;
      }
      card.querySelector('[data-g1-card-state]').textContent = file ? '已本地替换' : item.type === 'motion' ? (animated ? '当前为动图' : '动图待补充') : publishedImages[asset] ? '已更新素材' : '原始图片';
      card.querySelector('[data-g1-filename]').textContent = file ? file.name : item.type === 'motion' ? (animated ? '当前播放动图' : '当前为静态参考，待上传 GIF / MP4') : '同一界面在正文与总览中同步替换';
      card.querySelector('[data-g1-reset]').disabled = !file;
    });
    const count = root.querySelector('[data-g1-count]');
    if (count) count.textContent = savedFiles.size ? `已本地替换 ${savedFiles.size} 项 · 待导出发布` : '尚未替换资源';
  }
  function database() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('portfolio-gen1-media', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('recordings');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function files() {
    const db = await database();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('recordings', 'readonly');
      const keys = tx.objectStore('recordings').getAllKeys();
      const values = tx.objectStore('recordings').getAll();
      tx.oncomplete = () => { db.close(); resolve(keys.result.map((key, index) => [key, values.result[index]])); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }
  async function save(key, file) {
    const db = await database();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('recordings', 'readwrite');
      if (file) tx.objectStore('recordings').put(file, key);
      else tx.objectStore('recordings').delete(key);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }
  function display(key, src, isVideo) {
    for (const slot of root.querySelectorAll('[data-g1-media="' + key + '"]')) {
      const media = document.createElement(isVideo ? 'video' : 'img');
      media.src = window.PortfolioImage(src);
      if (isVideo) {
        media.controls = true;
        media.playsInline = true;
        media.preload = 'metadata';
      } else media.alt = slot.dataset.label;
      slot.replaceChildren(media);
    }
  }
  function refresh() {
    if (!root) return;
    root.querySelectorAll('img[data-g1-asset]').forEach(image => {
      const asset = image.dataset.g1Asset;
      const replacement = urls.get('image:' + asset) || publishedImages[asset];
      image.src = window.PortfolioImage(replacement || image.dataset.originalSrc);
      if (image.id === 'g1-device-screen') root.querySelector('#g1-device-contrast').hidden = Boolean(replacement);
      const frame = image.closest('.g1-ui-frame');
      const hotspots = frame?.querySelector('[id^="g1-hotspots-"]');
      if (hotspots) hotspots.hidden = Boolean(replacement);
      const badge = frame?.querySelector('.g1-motion-label');
      if (badge) {
        const file = savedFiles.get('image:' + asset);
        badge.hidden = file ? file.type === 'image/gif' : /\.gif$/i.test(replacement || '');
      }
    });
  }
  function registerImages() {
    root.querySelectorAll('img[src*="assets/gen1-"]').forEach(image => {
      if (image.closest('.g1-media-editor')) return;
      const name = image.getAttribute('src').split('/').pop();
      if (!name.startsWith('gen1-source-') && !name.includes('-hd.')) return;
      image.dataset.g1Asset = name;
      image.dataset.originalSrc = image.getAttribute('src');
    });
  }
  async function mount(container) {
    unmount();
    root = container;
    registerImages();
    const token = generation;
    try {
      const entries = await files();
      if (!root || token !== generation) return;
      for (const [key, file] of entries) {
        savedFiles.set(key, file);
        urls.set(key, URL.createObjectURL(file));
      }
    } catch { /* Default Site assets remain available if browser storage is disabled. */ }
    if (!root || token !== generation) return;
    for (const [key, published] of Object.entries(window.GEN1_RECORDINGS)) {
      const file = savedFiles.get(key);
      const src = urls.get(key) || published;
      if (src) display(key, src, file ? file.type === 'video/mp4' : /\.mp4(?:$|\?)/i.test(published));
    }
    refresh();
    refreshCards();
  }
  async function upload(event) {
    const input = event.target;
    const imageInput = input.matches('[data-g1-image-upload]');
    if (!imageInput && !input.matches('[data-g1-upload]')) return;
    const file = input.files[0];
    if (!file) return;
    const status = input.parentElement.querySelector('[role="status"]');
    const accepted = imageInput ? ['image/png', 'image/jpeg', 'image/webp', 'image/gif'] : ['image/gif', 'video/mp4'];
    if (!accepted.includes(file.type) || file.size > 50 * 1024 * 1024) {
      status.textContent = imageInput ? '请选择 50 MB 以内的 PNG、JPG、WebP 或 GIF。' : '请选择 50 MB 以内的 GIF 或 MP4。';
      return;
    }
    const key = imageInput ? 'image:' + input.dataset.g1ImageUpload : input.dataset.g1Upload;
    const token = generation;
    try {
      await save(key, file);
      if (token !== generation || !root) return;
      if (urls.has(key)) URL.revokeObjectURL(urls.get(key));
      urls.set(key, URL.createObjectURL(file));
      savedFiles.set(key, file);
      if (imageInput) refresh();
      else display(key, urls.get(key), file.type === 'video/mp4');
      refreshCards();
      input.value = '';
      status.textContent = '已保存到当前浏览器，可刷新预览。确认后请下载替换资源包供正式发布。';
    } catch { status.textContent = '浏览器未能保存文件，请重试。'; }
  }
  const crcTable = Array.from({ length: 256 }, (_, index) => {
    let value = index;
    for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
    return value >>> 0;
  });
  function crc32(bytes) {
    let value = 0xffffffff;
    for (const byte of bytes) value = crcTable[(value ^ byte) & 255] ^ (value >>> 8);
    return (value ^ 0xffffffff) >>> 0;
  }
  function zip(entries) {
    const local = [], central = [];
    let offset = 0, centralSize = 0;
    for (const [filename, bytes] of entries) {
      const name = new TextEncoder().encode(filename);
      const checksum = crc32(bytes);
      const header = new Uint8Array(30 + name.length);
      const view = new DataView(header.buffer);
      view.setUint32(0, 0x04034b50, true);
      view.setUint16(4, 20, true);
      view.setUint32(14, checksum, true);
      view.setUint32(18, bytes.length, true);
      view.setUint32(22, bytes.length, true);
      view.setUint16(26, name.length, true);
      header.set(name, 30);
      local.push(header, bytes);
      const directory = new Uint8Array(46 + name.length);
      const dv = new DataView(directory.buffer);
      dv.setUint32(0, 0x02014b50, true);
      dv.setUint16(4, 20, true);
      dv.setUint16(6, 20, true);
      dv.setUint32(16, checksum, true);
      dv.setUint32(20, bytes.length, true);
      dv.setUint32(24, bytes.length, true);
      dv.setUint16(28, name.length, true);
      dv.setUint32(42, offset, true);
      directory.set(name, 46);
      central.push(directory);
      centralSize += directory.length;
      offset += header.length + bytes.length;
    }
    const end = new Uint8Array(22), dv = new DataView(end.buffer);
    dv.setUint32(0, 0x06054b50, true);
    dv.setUint16(8, entries.length, true);
    dv.setUint16(10, entries.length, true);
    dv.setUint32(12, centralSize, true);
    dv.setUint32(16, offset, true);
    return new Blob([...local, ...central, end], { type: 'application/zip' });
  }
  async function handleClick(event) {
    const button = event.target.closest('button');
    if (!button || !root) return;
    if (button.hasAttribute('data-g1-locate')) {
      root.querySelector('#' + button.dataset.g1Locate)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      return;
    }
    if (button.hasAttribute('data-g1-reset')) {
      const key = button.dataset.g1Reset;
      const token = generation;
      try {
        await save(key, null);
        if (!root || token !== generation) return;
        URL.revokeObjectURL(urls.get(key));
        urls.delete(key);
        savedFiles.delete(key);
        const item = catalog.get(key);
        if (item.type === 'motion') {
          const published = window.GEN1_RECORDINGS[key];
          display(key, published || item.src, Boolean(published && /\.mp4(?:$|\?)/i.test(published)));
          if (!published) root.querySelectorAll('[data-g1-media="' + key + '"]').forEach(slot => {
            const badge = document.createElement('span'); badge.className = 'g1-motion-label'; badge.textContent = '动图待补充'; slot.append(badge);
          });
          if (!published) registerImages();
        }
        refresh();
        refreshCards();
        button.closest('[data-g1-card]').querySelector('[role="status"]').textContent = '已撤销本地替换。';
      } catch { root?.querySelector('#g1-export-status')?.replaceChildren('未能恢复，请重试。'); }
    }
    if (!button.hasAttribute('data-g1-export')) return;
    const status = root.querySelector('#g1-export-status');
    button.disabled = true;
    try {
      const replacements = await files();
      if (!replacements.length) { status.textContent = '请先选择需要替换的图片或动图。'; return; }
      const entries = [], manifest = [];
      const extensions = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'video/mp4': 'mp4' };
      for (const [key, file] of replacements) {
        const filename = 'media/' + key.replace(/[^a-zA-Z0-9_-]/g, '_') + '.' + extensions[file.type];
        entries.push([filename, new Uint8Array(await file.arrayBuffer())]);
        const item = catalog.get(key);
        manifest.push({ key, filename, originalName: file.name, type: file.type, module: item?.group, title: item?.title });
      }
      entries.push(['replacements.json', new TextEncoder().encode(JSON.stringify({ project: 'dictionary-gen1', replacements: manifest }, null, 2))]);
      const url = URL.createObjectURL(zip(entries));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'dictionary-gen1-replacements.zip';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      status.textContent = '资源包已下载，包含替换文件和位置清单。将资源包交给站点维护者即可正式发布。';
    } catch { status.textContent = '未能导出资源包，请重试。'; }
    finally { button.disabled = false; }
  }
  function unmount() {
    generation++;
    for (const url of urls.values()) URL.revokeObjectURL(url);
    urls.clear();
    savedFiles.clear();
    root = undefined;
  }
  return { editor, mount, unmount, upload, refresh, handleClick };
})();
