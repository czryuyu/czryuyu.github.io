window.WudangCase = (() => {
  const sources = {
    kv: ['kv-web.jpg', 1800, 1022],
    bookmark: ['bookmark-1.png', 800, 800], 'bookmark-detail': ['bookmark-3.png', 800, 800],
    ruler: ['ruler-1.jpg', 790, 1330], 'ruler-detail': ['ruler-3.jpg', 800, 800],
    mousepad: ['mousepad-3.png', 425, 425], 'mousepad-related': ['mousepad-1.png', 436, 648],
    scarf: ['scarf-1.png', 800, 800], 'scarf-detail': ['scarf-4.png', 800, 800],
    holder: ['incense-1.jpg', 790, 1372], incense: ['incense-4.jpg', 790, 2375]
  };
  const image = (id, title, wide = false) => { const [file, width, height] = sources[id]; return `<figure class="wudang-product${wide ? ' is-wide' : ''}" data-wudang-image="${id}"><div class="wudang-image-frame"><img src="${window.PortfolioImage('assets/wudang/'+file)}" alt="${title}" loading="lazy" decoding="async" width="${width}" height="${height}"></div><figcaption><span>${title}</span></figcaption></figure>`; };
  const duties = [
    ['产品规划', '制定产品方案，确定品类与产品方向。'],
    ['设计策略', '确定设计方向与风格，输出产品方案。'],
    ['设计管理', '组织设计人员，审核方案与输出质量。'],
    ['打样品控', '审核样品，检查设计还原与打样质量。']
  ];
  function intro() {
    return `<header class="case-header wudang-intro"><p class="eyebrow">CULTURAL CREATIVE SERIES / WUDANG MOUNTAIN</p><h1 id="case-title" tabindex="-1">武当山<br>文创系列</h1><p class="wudang-en">Wudang Mountain Cultural Creative Design</p><p class="wudang-lead">以武当山地域文化为设计基础，围绕金殿、香炉等代表性元素，开展文创产品规划与系列化设计。</p><button type="button" class="wudang-jump" data-section="office">探索产品系列 <span aria-hidden="true">↗</span></button></header>`;
  }
  function hero() { return `<div class="wudang-hero"><img src="assets/wudang/kv-web.jpg" alt="武当山文创系列主 KV 插画" width="1800" height="1022"></div>`; }
  function summary() { return `<div class="wudang-summary"><div><span>项目类型</span><strong>地域文化 / 文创产品</strong></div><div><span>我的角色</span><strong>产品策划与设计统筹</strong></div><div><span>工作范围</span><strong>产品规划 · 设计管理 · 打样品控</strong></div></div>`; }
  function detail(id) {
    if (id === 'background') return '';
    if (id === 'responsibility') return `<div class="wudang-duties"><div class="wudang-duty-list" aria-label="选择工作内容">${duties.map(([title], i) => `<button type="button" data-wudang-duty="${i}" aria-pressed="${i === 0}">${title}</button>`).join('')}</div><p class="wudang-duty-detail" aria-live="polite">${duties[0][1]}</p></div>`;
    if (id === 'visual') return `<div class="wudang-visual"><div class="wudang-visual-layout">${image('kv', '主 KV 插画')}<div class="wudang-visual-aside"><div class="wudang-visual-point"><span>视觉线索 / 01</span><h3>文化元素</h3><p>武当金殿<br>武当香炉</p></div><div class="wudang-visual-point"><span>视觉线索 / 02</span><h3>画面色彩</h3><div class="wudang-colors"><div><i class="wudang-color-teal"></i><span>青绿 · 主色</span></div><div><i class="wudang-color-orange"></i><span>橙红 · 点缀</span></div></div><small>色块取样自插画画面，非正式色值规范。</small></div></div></div></div>`;
    if (id === 'office') return `<div class="wudang-products">${image('bookmark', '金殿镂空金属书签')}${image('bookmark-detail', '书签细节')}${image('ruler', '镂空金属尺、书签')}${image('ruler-detail', '金属尺细节')}${image('mousepad', '鼠标垫')}${image('mousepad-related', '相关周边')}</div>`;
    if (id === 'lifestyle') return `<div class="wudang-products">${image('scarf', '真丝丝巾 · 场景')}${image('scarf-detail', '真丝丝巾 · 细节')}</div>`;
    if (id === 'incense') return `<div class="wudang-products">${image('holder', '香文化产品组合')}${image('incense', '熏香产品展示')}</div>`;
    return '';
  }
  function selectDuty(root, index) {
    const duty = duties[Number(index)];
    const panel = root.querySelector('.wudang-duty-detail');
    if (!duty || !panel) return;
    root.querySelectorAll('[data-wudang-duty]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.wudangDuty === String(index))));
    panel.textContent = duty[1];
    panel.classList.remove('is-changing');
    void panel.offsetWidth;
    panel.classList.add('is-changing');
  }
  return { intro, hero, summary, detail, selectDuty };
})();

