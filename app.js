const projects = {
  "dictionary-gen1": {
    "title": "一代词典笔",
    "type": "Android · 产品规划与设备端 UI/UX",
    "intro": "面向学生与家长，把查词与日常学习装进一支入门词典笔。",
    "scope": "产品规划、信息架构、UI / 交互设计、研发协同与实机验收",
    "sections": [
      [
        "项目背景",
        "面向学生与家长的查词、词汇学习和听力任务，整理同类产品中操作繁琐、反馈不清等问题，参与初代入门词典笔的产品规划。"
      ],
      [
        "约束与策略",
        "先梳理屏幕规格、触控方式和实体按键。一代实体按键为电源与音量键，功能入口和任务切换主要由触屏承担。"
      ],
      [
        "设计组件规范",
        "以字体、色彩和系统图标组织可复用的设备端界面规则。"
      ],
      [
        "三屏信息架构",
        "将九项功能组织为基础工具、背单词、听力宝三类首页。",
        [
          "基础工具聚合查词、翻译、语法、古诗词、生词本、历史与设置。",
          "词汇学习区分功能入口、词书资源、学习计划与复习任务。",
          "听力区组织资源、播放与内容导航。"
        ]
      ],
      [
        "核心任务",
        "围绕查词、背单词和听力三类高频任务，逐步展示入口、操作和反馈。"
      ],
      [
        "控制中心",
        "统一字体、功能色、图标与反馈层级，覆盖首次引导、控制中心、音量和充电等状态。"
      ],
      [
        "整体画面审阅",
        "在原始屏幕比例中浏览设计界面。"
      ],
      [
        "研发协作与验收",
        "参与研发沟通、核心路径测试、界面还原检查及问题复测，推进功能和设计在实机上落实。"
      ]
    ]
  },
  "dictionary-gen2": {
    "title": "二代词典笔",
    "type": "Linux · 系统体验重构",
    "intro": "在屏幕、系统与按键变化的条件下，重新组织十四项功能，将查词、词汇学习、听力与跟读串联成清晰的学习路径。",
    "scope": "信息架构重构、设备端 UI / 交互设计、内容资产协同、研发验证",
    "sections": [
      [
        "项目背景",
        "二代从 Android 转向 Linux，屏幕、系统能力和按键分工发生变化。功能从一代九项扩展至十四项，需要重新建立适配新设备的体验框架。"
      ],
      [
        "信息架构",
        "围绕扫描查词、词汇学习、听力训练等任务组织功能，区分功能入口和内容资源，并控制页面层级与硬件渲染压力。"
      ],
      [
        "界面与按键协同",
        "触屏承接浏览、滑动和连续操作，Home 键短按返回首页、长按唤起语音助手，让不同入口和返回路径有明确分工。"
      ],
      [
        "查词与学习链路",
        "展开查词结果、学习计划、单词学习、专项测试、听力播放、逐句跟读与评分界面。每个画面独立展示，便于查看细节。"
      ],
      [
        "研发交付与验证",
        "分模块检查功能、操作路径、页面状态和 UI 还原，记录问题并跟进修复与版本复测。统筹 1000+ 词书封面的需求、设计协同、质量审核与设备端验收，封面视觉由设计团队完成。"
      ]
    ]
  },
  "headphones": {
    "title": "智能学习耳机",
    "type": "无屏交互 · 产品体验",
    "intro": "通过拨轮和插麦耳返，让学生在没有屏幕时也能确认操作结果。",
    "scope": "交互体验定义与验证、包装开发及上市协作",
    "sections": [
      ["设计挑战"],
      ["交互方案"],
      ["实机验证"],
      ["内容领取链路"],
      ["包装落地"]
    ]
  },
  "eink": {
    "title": "墨水屏",
    "type": "墨水屏设备端 UI/UX",
    "intro": "以实体按键操作为基础，组织学习路径、界面层级与状态反馈。",
    "scope": "设备端流程、交互、UI 与视觉规范设计",
    "sections": [
      [
        "项目概览",
        "查看按键操作、组件规范、学习界面、词书商店和状态提示。"
      ]
    ]
  },
  "ip": {
    "title": "小书人 IP 衍生品",
    "type": "品牌延展 · 产品开发",
    "intro": "围绕阅读陪伴建立角色与产品语言，延展到学习办公、生活、户外与礼赠。以下按产品方向展开完整概念图。",
    "scope": "角色资产规范、产品线规划、需求与设计交付、效果验收和打样验证",
    "sections": [
      [
        "项目思路",
        "以可复用的角色设定、姿态和视觉语言为基础，连接阅读陪伴与不同实体产品的使用场景。"
      ],
      [
        "我的工作",
        "结合销售与用户反馈提炼需求，规划产品线，完成设计沟通、效果验收与重点品类打样验证。"
      ],
      [
        "学习与办公",
        "展开学习办公方向的独立概念图。每张图片保留原始画幅，具体单品以画面和图注为准。"
      ],
      [
        "生活与礼赠",
        "展开杯具、包袋、出行、户外、毛绒与礼盒方向的概念图，展示角色进入不同场景后的表达。"
      ],
      [
        "交付重点",
        "对齐角色资产、产品形式、视觉和生产标准，从重点单品验证逐步扩展品类。概念展示与实际打样按真实项目记录区分。"
      ]
    ]
  },
  "commercial": {
    "title": "商业设计与产品落地",
    "type": "文创包装 · 商业视觉 · 多品类开发",
    "intro": "从文旅包装、徽章到节庆礼盒，展示主题表达、完整场景和多品类交付经验。",
    "scope": "产品设计开发、系列包装、商业视觉、打样与供应链协作",
    "sections": [
      [
        "山西文创包装",
        "结合文化主题、文旅 IP 与系列包装，面向零售和线下展示组织产品视觉。以下直接展开原始场景图。"
      ],
      [
        "兵器徽章",
        "以纪念与收藏场景组织徽章系列，完整展示产品图与场景。"
      ],
      [
        "节庆礼盒",
        "围绕礼赠和纪念需求，展开红色文创套装与全家福新年礼盒的完整图像。"
      ],
      [
        "经验延伸",
        "积累纸品、金属、织物、包装结构与供应链协作经验，并将其延伸至词典笔、学习耳机等智能硬件的包装开发。"
      ]
    ]
  }
};
const projectSeries = [
  {
    "key": "dictionary-gen1",
    "chapter": "architecture",
    "id": "gen1-home-tools",
    "caption": "基础工具首页",
    "kind": "screen",
    "src": "assets/gen1-home-tools.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "architecture",
    "id": "gen1-home-words",
    "caption": "词汇学习首页",
    "kind": "screen",
    "src": "assets/gen1-home-words.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "architecture",
    "id": "gen1-home-listening",
    "caption": "听力内容首页",
    "kind": "screen",
    "src": "assets/gen1-home-listening.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "experience",
    "id": "gen1-lookup",
    "caption": "查词入口",
    "kind": "screen",
    "src": "assets/gen1-lookup-detail.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "experience",
    "id": "gen1-lookup-detail",
    "caption": "查词详情",
    "kind": "screen",
    "src": "assets/gen1-lookup.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "experience",
    "id": "gen1-vocabulary",
    "caption": "词书与学习任务",
    "kind": "screen",
    "src": "assets/gen1-vocabulary.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "experience",
    "id": "gen1-learning",
    "caption": "单词学习",
    "kind": "screen",
    "src": "assets/gen1-learning.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "experience",
    "id": "gen1-listening",
    "caption": "听力入口",
    "kind": "screen",
    "src": "assets/gen1-listening.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "experience",
    "id": "gen1-player",
    "caption": "听力播放",
    "kind": "screen",
    "src": "assets/gen1-player.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "experience",
    "id": "gen1-listening-library",
    "caption": "分级听力",
    "kind": "screen",
    "src": "assets/gen1-listening-library.png"
  },
  {
    "key": "dictionary-gen1",
    "chapter": "experience",
    "id": "gen1-grammar",
    "caption": "语法分析",
    "kind": "screen",
    "src": "assets/gen1-grammar.png"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "architecture",
    "id": "dictionary-architecture",
    "caption": "二代词典笔 · 学习任务与信息分层",
    "kind": "diagram",
    "src": "assets/dictionary-architecture.webp"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "architecture",
    "id": "dictionary-home",
    "caption": "二代词典笔 · 功能入口与内容分层",
    "kind": "diagram",
    "src": "assets/dictionary-home.webp"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "solution",
    "id": "dictionary-controls",
    "caption": "触屏与 Home 键协同",
    "kind": "diagram",
    "src": "assets/dictionary-controls.webp"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "delivery",
    "id": "dictionary-verification",
    "caption": "研发交付与实机验收",
    "kind": "diagram",
    "src": "assets/dictionary-verification.webp"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "experience",
    "id": "gen2-lookup-detail",
    "caption": "查词结果与分层释义",
    "kind": "screen",
    "src": "assets/gen2-lookup-detail.png"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "experience",
    "id": "gen2-chinese-detail",
    "caption": "汉英释义详情",
    "kind": "screen",
    "src": "assets/gen2-chinese-detail.png"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "experience",
    "id": "gen2-plan",
    "caption": "制定学习计划",
    "kind": "screen",
    "src": "assets/gen2-plan.png"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "experience",
    "id": "gen2-learning",
    "caption": "单词学习",
    "kind": "screen",
    "src": "assets/gen2-learning.png"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "experience",
    "id": "gen2-test",
    "caption": "专项测试",
    "kind": "screen",
    "src": "assets/gen2-test.png"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "experience",
    "id": "gen2-player",
    "caption": "听力播放",
    "kind": "screen",
    "src": "assets/gen2-player.png"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "experience",
    "id": "gen2-reading",
    "caption": "逐句跟读",
    "kind": "screen",
    "src": "assets/gen2-reading.png"
  },
  {
    "key": "dictionary-gen2",
    "chapter": "experience",
    "id": "gen2-score",
    "caption": "练习评分反馈",
    "kind": "screen",
    "src": "assets/gen2-score.png"
  },
  {
    "key": "headphones",
    "chapter": "solution",
    "id": "headphones-full",
    "caption": "学习耳机 · 产品与实体按键",
    "kind": "work",
    "src": "assets/headphones-full.webp"
  },
  {
    "key": "headphones",
    "chapter": "solution",
    "id": "headphones-interaction",
    "caption": "无屏交互 · 操作与反馈",
    "kind": "diagram",
    "src": "assets/headphones-interaction.webp"
  },
  {
    "key": "headphones",
    "chapter": "verification",
    "id": "headphones-mic-full",
    "caption": "学习耳机 · 麦克风与佩戴结构",
    "kind": "work",
    "src": "assets/headphones-mic-full.webp"
  },
  {
    "key": "headphones",
    "chapter": "verification",
    "id": "headphones-verification",
    "caption": "耳返体验与实机验证",
    "kind": "diagram",
    "src": "assets/headphones-verification.webp"
  },
  {
    "key": "headphones",
    "chapter": "delivery",
    "id": "hardware-packaging",
    "caption": "零售与定制包装开发",
    "kind": "diagram",
    "src": "assets/hardware-packaging.webp"
  },
  {
    "key": "ip",
    "chapter": "background",
    "id": "ip-system",
    "caption": "小书人 IP · 角色与工作流程",
    "kind": "diagram",
    "src": "assets/ip-system.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-notebook-full",
    "caption": "小书人 IP · 笔记本与便签概念方案",
    "kind": "work",
    "src": "assets/ip-notebook-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-stationery-full",
    "caption": "小书人 IP · 徽章与配件概念方案",
    "kind": "work",
    "src": "assets/ip-stationery-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-stationery-full-2",
    "caption": "小书人 IP · 磁吸书签概念方案",
    "kind": "work",
    "src": "assets/ip-stationery-full-2-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-bookmark-full",
    "caption": "小书人 IP · 阅读相框概念方案",
    "kind": "work",
    "src": "assets/ip-bookmark-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-bookmark-full-2",
    "caption": "小书人 IP · 桌面笔筒概念方案",
    "kind": "work",
    "src": "assets/ip-bookmark-full-2-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-storage-full",
    "caption": "小书人 IP · 手提文件收纳概念方案",
    "kind": "work",
    "src": "assets/ip-storage-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-folder-full",
    "caption": "小书人 IP · 笔袋与收纳包概念方案",
    "kind": "work",
    "src": "assets/ip-folder-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-folder-full-2",
    "caption": "小书人 IP · 挂绳、卡套与配件概念方案",
    "kind": "work",
    "src": "assets/ip-folder-full-2-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-bag-full",
    "caption": "小书人 IP · 铅笔套装概念方案",
    "kind": "work",
    "src": "assets/ip-bag-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "study",
    "id": "ip-bag-full-2",
    "caption": "小书人 IP · 橡皮擦与卷笔刀概念方案",
    "kind": "work",
    "src": "assets/ip-bag-full-2-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-cup-full",
    "caption": "小书人 IP · 随行水杯概念方案",
    "kind": "work",
    "src": "assets/ip-cup-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-cup-full-2",
    "caption": "小书人 IP · 运动摇摇杯概念方案",
    "kind": "work",
    "src": "assets/ip-cup-full-2-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-tote-full",
    "caption": "小书人 IP · 行李牌概念方案",
    "kind": "work",
    "src": "assets/ip-tote-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-tote-full-2",
    "caption": "小书人 IP · 帆布手提袋概念方案",
    "kind": "work",
    "src": "assets/ip-tote-full-2-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-travel-full",
    "caption": "小书人 IP · 户外飞盘概念方案",
    "kind": "work",
    "src": "assets/ip-travel-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-travel-full-2",
    "caption": "小书人 IP · 露营折叠椅概念方案",
    "kind": "work",
    "src": "assets/ip-travel-full-2-web.jpg"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-outdoor-full",
    "caption": "小书人 IP · 小书人毛绒玩偶概念方案",
    "kind": "work",
    "src": "assets/ip-outdoor-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-outdoor-full-2",
    "caption": "小书人 IP · 花朵毛绒概念方案",
    "kind": "work",
    "src": "assets/ip-outdoor-full-2-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-toy-full",
    "caption": "小书人 IP · 手工文具礼盒概念方案",
    "kind": "work",
    "src": "assets/ip-toy-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-toy-full-2",
    "caption": "小书人 IP · 考试文具礼盒概念方案",
    "kind": "work",
    "src": "assets/ip-toy-full-2-web.jpg"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-gift-full",
    "caption": "小书人 IP · 花朵主题帆布袋概念方案",
    "kind": "work",
    "src": "assets/ip-gift-full-web.webp"
  },
  {
    "key": "ip",
    "chapter": "lifestyle",
    "id": "ip-gift-full-2",
    "caption": "小书人 IP · 角色双肩包概念方案",
    "kind": "work",
    "src": "assets/ip-gift-full-2-web.jpg"
  },
  {
    "key": "commercial",
    "chapter": "background",
    "id": "commercial-overview-full",
    "caption": "山西文创系列包装 · 完整场景效果图",
    "kind": "work",
    "src": "assets/commercial-overview-full-web.jpg"
  },
  {
    "key": "commercial",
    "chapter": "background",
    "id": "commercial-packaging-full",
    "caption": "山西文创系列包装 · 完整场景效果图",
    "kind": "work",
    "src": "assets/commercial-packaging-full-web.webp"
  },
  {
    "key": "commercial",
    "chapter": "badges",
    "id": "commercial-badges-full",
    "caption": "兵器徽章 · 城市主题",
    "kind": "work",
    "src": "assets/commercial-badges-full-web.webp"
  },
  {
    "key": "commercial",
    "chapter": "badges",
    "id": "commercial-badges-full-2",
    "caption": "兵器徽章 · 山林主题",
    "kind": "work",
    "src": "assets/commercial-badges-full-2-web.webp"
  },
  {
    "key": "commercial",
    "chapter": "badges",
    "id": "commercial-badges-full-3",
    "caption": "兵器徽章 · 沙漠主题",
    "kind": "work",
    "src": "assets/commercial-badges-full-3-web.webp"
  },
  {
    "key": "commercial",
    "chapter": "badges",
    "id": "commercial-badges-full-4",
    "caption": "兵器徽章 · 星空主题",
    "kind": "work",
    "src": "assets/commercial-badges-full-4-web.webp"
  },
  {
    "key": "commercial",
    "chapter": "gifts",
    "id": "commercial-redgift-full",
    "caption": "红色文创套装 · 完整礼盒效果",
    "kind": "work",
    "src": "assets/commercial-redgift-full-web.jpg"
  },
  {
    "key": "commercial",
    "chapter": "gifts",
    "id": "commercial-newyear-full",
    "caption": "全家福新年礼盒 · 产品构成",
    "kind": "work",
    "src": "assets/commercial-newyear-full-web.webp"
  },
  {
    "key": "commercial",
    "chapter": "gifts",
    "id": "commercial-newyear-full-2",
    "caption": "全家福新年礼盒 · 红包系列",
    "kind": "work",
    "src": "assets/commercial-newyear-full-2-web.webp"
  },
  {
    "key": "commercial",
    "chapter": "gifts",
    "id": "commercial-newyear-full-3",
    "caption": "全家福新年礼盒 · 月历",
    "kind": "work",
    "src": "assets/commercial-newyear-full-3-web.webp"
  }
];
const media = {
  "dictionary-gen1": [
    {
      "id": "product",
      "src": "assets/dictionary-product.webp",
      "caption": "一代词典笔与产品包装"
    },
    {
      "id": "gen1-home-tools",
      "src": "assets/gen1-home-tools.png",
      "caption": "基础工具首页"
    },
    {
      "id": "gen1-home-words",
      "src": "assets/gen1-home-words.png",
      "caption": "词汇学习首页"
    },
    {
      "id": "gen1-home-listening",
      "src": "assets/gen1-home-listening.png",
      "caption": "听力内容首页"
    },
    {
      "id": "gen1-lookup",
      "src": "assets/gen1-lookup-detail.png",
      "caption": "查词入口"
    },
    {
      "id": "gen1-lookup-detail",
      "src": "assets/gen1-lookup.png",
      "caption": "查词详情"
    },
    {
      "id": "gen1-vocabulary",
      "src": "assets/gen1-vocabulary.png",
      "caption": "词书与学习任务"
    },
    {
      "id": "gen1-learning",
      "src": "assets/gen1-learning.png",
      "caption": "单词学习"
    },
    {
      "id": "gen1-listening",
      "src": "assets/gen1-listening.png",
      "caption": "听力入口"
    },
    {
      "id": "gen1-player",
      "src": "assets/gen1-player.png",
      "caption": "听力播放"
    },
    {
      "id": "gen1-listening-library",
      "src": "assets/gen1-listening-library.png",
      "caption": "分级听力"
    },
    {
      "id": "gen1-grammar",
      "src": "assets/gen1-grammar.png",
      "caption": "语法分析"
    },
    {
      "id": "gen1-visual-system",
      "src": "assets/gen1-visual-system-figma.png",
      "caption": "一代词典笔 · 字体、色彩与图标规范"
    }
  ],
  "dictionary-gen2": [
    {
      "id": "product",
      "src": "assets/gen2-product-full.webp",
      "caption": "二代词典笔完整产品图"
    },
    {
      "id": "dictionary-architecture",
      "src": "assets/dictionary-architecture.webp",
      "caption": "二代词典笔 · 学习任务与信息分层"
    },
    {
      "id": "dictionary-home",
      "src": "assets/dictionary-home.webp",
      "caption": "二代词典笔 · 功能入口与内容分层"
    },
    {
      "id": "dictionary-controls",
      "src": "assets/dictionary-controls.webp",
      "caption": "触屏与 Home 键协同"
    },
    {
      "id": "dictionary-verification",
      "src": "assets/dictionary-verification.webp",
      "caption": "研发交付与实机验收"
    },
    {
      "id": "gen2-lookup-detail",
      "src": "assets/gen2-lookup-detail.png",
      "caption": "查词结果与分层释义"
    },
    {
      "id": "gen2-chinese-detail",
      "src": "assets/gen2-chinese-detail.png",
      "caption": "汉英释义详情"
    },
    {
      "id": "gen2-plan",
      "src": "assets/gen2-plan.png",
      "caption": "制定学习计划"
    },
    {
      "id": "gen2-learning",
      "src": "assets/gen2-learning.png",
      "caption": "单词学习"
    },
    {
      "id": "gen2-test",
      "src": "assets/gen2-test.png",
      "caption": "专项测试"
    },
    {
      "id": "gen2-player",
      "src": "assets/gen2-player.png",
      "caption": "听力播放"
    },
    {
      "id": "gen2-reading",
      "src": "assets/gen2-reading.png",
      "caption": "逐句跟读"
    },
    {
      "id": "gen2-score",
      "src": "assets/gen2-score.png",
      "caption": "练习评分反馈"
    }
  ],
  "headphones": [
    ['home','hp-app-home.jpg','首页','学习耳机专属听力入口'],
    ['account','hp-app-account.jpg','我的','听力兑换码入口'],
    ['listening','hp-app-listening.jpg','英语听单','分级听力与英语磨耳朵'],
    ['learning','hp-app-learning.jpg','学习列表','正在学习的听单与进度'],
    ['white','hp-pack-white.png','零售款 · 白绿','白绿包装与耳机'],
    ['red','hp-pack-red.png','零售款 · 红色','红色包装与耳机'],
    ['green','hp-pack-green.png','定制款 · 绿色','绿色定制包装与耳机']
  ].map(([id,file,title,alt])=>({id,src:window.PortfolioImage('assets/'+file),file,title,alt,caption:title+' · '+alt})),
  "eink": [
    {
      "id": "product",
      "src": "assets/eink/cream-device-id.webp",
      "caption": "奶油白墨水屏学习设备 ID 示意"
    }
  ],
  "ip": [
    {
      "id": "product",
      "src": "assets/ip-characters.png",
      "caption": "小书人 IP · 角色系列"
    },
    {
      "id": "ip-system",
      "src": "assets/ip-system.webp",
      "caption": "小书人 IP · 角色与工作流程"
    },
    {
      "id": "ip-notebook-full",
      "src": "assets/ip-notebook-full-web.webp",
      "caption": "小书人 IP · 笔记本与便签概念方案"
    },
    {
      "id": "ip-stationery-full",
      "src": "assets/ip-stationery-full-web.webp",
      "caption": "小书人 IP · 徽章与配件概念方案"
    },
    {
      "id": "ip-stationery-full-2",
      "src": "assets/ip-stationery-full-2-web.webp",
      "caption": "小书人 IP · 磁吸书签概念方案"
    },
    {
      "id": "ip-bookmark-full",
      "src": "assets/ip-bookmark-full-web.webp",
      "caption": "小书人 IP · 阅读相框概念方案"
    },
    {
      "id": "ip-bookmark-full-2",
      "src": "assets/ip-bookmark-full-2-web.webp",
      "caption": "小书人 IP · 桌面笔筒概念方案"
    },
    {
      "id": "ip-storage-full",
      "src": "assets/ip-storage-full-web.webp",
      "caption": "小书人 IP · 手提文件收纳概念方案"
    },
    {
      "id": "ip-folder-full",
      "src": "assets/ip-folder-full-web.webp",
      "caption": "小书人 IP · 笔袋与收纳包概念方案"
    },
    {
      "id": "ip-folder-full-2",
      "src": "assets/ip-folder-full-2-web.webp",
      "caption": "小书人 IP · 挂绳、卡套与配件概念方案"
    },
    {
      "id": "ip-bag-full",
      "src": "assets/ip-bag-full-web.webp",
      "caption": "小书人 IP · 铅笔套装概念方案"
    },
    {
      "id": "ip-bag-full-2",
      "src": "assets/ip-bag-full-2-web.webp",
      "caption": "小书人 IP · 橡皮擦与卷笔刀概念方案"
    },
    {
      "id": "ip-cup-full",
      "src": "assets/ip-cup-full-web.webp",
      "caption": "小书人 IP · 随行水杯概念方案"
    },
    {
      "id": "ip-cup-full-2",
      "src": "assets/ip-cup-full-2-web.webp",
      "caption": "小书人 IP · 运动摇摇杯概念方案"
    },
    {
      "id": "ip-tote-full",
      "src": "assets/ip-tote-full-web.webp",
      "caption": "小书人 IP · 行李牌概念方案"
    },
    {
      "id": "ip-tote-full-2",
      "src": "assets/ip-tote-full-2-web.webp",
      "caption": "小书人 IP · 帆布手提袋概念方案"
    },
    {
      "id": "ip-travel-full",
      "src": "assets/ip-travel-full-web.webp",
      "caption": "小书人 IP · 户外飞盘概念方案"
    },
    {
      "id": "ip-travel-full-2",
      "src": "assets/ip-travel-full-2-web.jpg",
      "caption": "小书人 IP · 露营折叠椅概念方案"
    },
    {
      "id": "ip-outdoor-full",
      "src": "assets/ip-outdoor-full-web.webp",
      "caption": "小书人 IP · 小书人毛绒玩偶概念方案"
    },
    {
      "id": "ip-outdoor-full-2",
      "src": "assets/ip-outdoor-full-2-web.webp",
      "caption": "小书人 IP · 花朵毛绒概念方案"
    },
    {
      "id": "ip-toy-full",
      "src": "assets/ip-toy-full-web.webp",
      "caption": "小书人 IP · 手工文具礼盒概念方案"
    },
    {
      "id": "ip-toy-full-2",
      "src": "assets/ip-toy-full-2-web.jpg",
      "caption": "小书人 IP · 考试文具礼盒概念方案"
    },
    {
      "id": "ip-gift-full",
      "src": "assets/ip-gift-full-web.webp",
      "caption": "小书人 IP · 花朵主题帆布袋概念方案"
    },
    {
      "id": "ip-gift-full-2",
      "src": "assets/ip-gift-full-2-web.jpg",
      "caption": "小书人 IP · 角色双肩包概念方案"
    }
  ],
  "commercial": [
    {
      "id": "product",
      "src": "assets/commercial-overview-full-web.jpg",
      "caption": "山西文创系列包装 · 完整场景效果图"
    },
    {
      "id": "commercial-overview-full",
      "src": "assets/commercial-overview-full-web.jpg",
      "caption": "山西文创系列包装 · 完整场景效果图"
    },
    {
      "id": "commercial-packaging-full",
      "src": "assets/commercial-packaging-full-web.webp",
      "caption": "山西文创系列包装 · 完整场景效果图"
    },
    {
      "id": "commercial-badges-full",
      "src": "assets/commercial-badges-full-web.webp",
      "caption": "兵器徽章 · 城市主题"
    },
    {
      "id": "commercial-badges-full-2",
      "src": "assets/commercial-badges-full-2-web.webp",
      "caption": "兵器徽章 · 山林主题"
    },
    {
      "id": "commercial-badges-full-3",
      "src": "assets/commercial-badges-full-3-web.webp",
      "caption": "兵器徽章 · 沙漠主题"
    },
    {
      "id": "commercial-badges-full-4",
      "src": "assets/commercial-badges-full-4-web.webp",
      "caption": "兵器徽章 · 星空主题"
    },
    {
      "id": "commercial-redgift-full",
      "src": "assets/commercial-redgift-full-web.jpg",
      "caption": "红色文创套装 · 完整礼盒效果"
    },
    {
      "id": "commercial-newyear-full",
      "src": "assets/commercial-newyear-full-web.webp",
      "caption": "全家福新年礼盒 · 产品构成"
    },
    {
      "id": "commercial-newyear-full-2",
      "src": "assets/commercial-newyear-full-2-web.webp",
      "caption": "全家福新年礼盒 · 红包系列"
    },
    {
      "id": "commercial-newyear-full-3",
      "src": "assets/commercial-newyear-full-3-web.webp",
      "caption": "全家福新年礼盒 · 月历"
    }
  ]
};
const sectionIds = {
  "dictionary-gen1": [
    "background",
    "challenge",
    "components",
    "architecture",
    "experience",
    "system",
    "overview",
    "delivery"
  ],
  "dictionary-gen2": [
    "background",
    "architecture",
    "solution",
    "experience",
    "delivery"
  ],
  "headphones": [
    "challenge",
    "solution",
    "verification",
    "usage",
    "delivery"
  ],
  "eink": [
    "overview"
  ],
  "ip": [
    "background",
    "responsibility",
    "study",
    "lifestyle",
    "delivery"
  ],
  "commercial": [
    "background",
    "badges",
    "gifts",
    "delivery"
  ]
};
// Keep each gallery project as an independent case. New projects only carry
// information confirmed by the portfolio or the designer; missing details stay visible.
projects.ip.title = '新东方IP小书人项目';
projects.commercial = {
  title: '山西文创包装',
  type: '文创包装 · 视觉设计',
  intro: '把古建筑、四季花叶与地方生活融入包装，让山西风物成为可以带走的旅途记忆。',
  scope: '系列包装视觉；具体职责与项目时间待补充',
  sections: [
    ['系列概览', ''],
    ['季节系列', ''],
    ['异形包装', '']
  ]
};
sectionIds.commercial = ['background', 'seasons', 'handles'];
const giftMedia = [
  { id: 'product', src: 'assets/red-gift-set.webp', caption: '红色文创礼盒 · 徽章、书签与笔记本套装' },
  { id: 'red-gift-detail', src: 'assets/red-gift-detail.webp', caption: '红色文创礼盒 · 包装与产品组合' }
];
for (let i = projectSeries.length - 1; i >= 0; i--) {
  if (projectSeries[i].key === 'commercial' && projectSeries[i].chapter === 'gifts') projectSeries.splice(i, 1);
}


projectSeries.filter(item => item.key === 'commercial' && item.chapter === 'background' && item.id === 'commercial-packaging-full')
  .forEach(item => { item.chapter = 'packaging'; });
media.commercial = media.commercial.filter(item => item.id === 'product' || item.id.includes('packaging') || item.id === 'commercial-overview-full');

Object.assign(projects, {
  custom: {
    title: '周边定制小程序',
    type: '宠物定制 · 小程序与管理后台',
    status: 'prelaunch',
    intro: '喵绘定制是宠物周边的创作与管理工具。我负责产品结构与体验定义，成员 B 负责开发与部署。',
    scope: '产品结构与体验定义。成员 B 负责开发与部署。',
    sections: [
      ['项目背景', '从真实业务出发，重新组织创作与管理的关系。'],
      ['A / B 协作', '产品定义与开发实现，围绕同一个任务目标衔接。'],
      ['设计原则', '先确定交互与视觉依据，再展开各端体验。'],
      ['用户端体验', '从开始定制到表达创意，按任务分组展示实际界面。'],
      ['管理端体验', '从概览到内容组织，展示商家工作空间的局部。'],
      ['项目小结', '产品与体验定义，连接用户创作与商家管理。']
    ]
  },
  wudang: {
    title: '武当山文创系列',
    type: '文创产品 · 产品策划与设计统筹',
    intro: '以武当山地域文化为设计基础，将金殿、香炉等文化元素延展到文具、服饰配件与日常用品。',
    scope: '产品策划与设计统筹 · Product Planning & Design Lead',
    sections: [
      ['项目背景', '在武当山文创产品尚处于起步阶段时，这批产品作为系列开发的试点。我们选取具有地域辨识度的金殿与香炉作为切入点，将两者融入统一的插画视觉，展开一系列文创产品设计。'],
      ['我的工作', '从产品规划到样品把控。'],
      ['视觉设计', '以武当金殿与武当香炉为核心元素，建立系列插画语言。'],
      ['学习与办公', '将文化元素放入日常学习和办公的产品中。'],
      ['生活与礼赠', '观察主视觉在不同材质和产品形态中的应用。'],
      ['香文化系列', '围绕香插与熏香呈现产品设计。']
    ]
  },
  'xdf-packaging': {
    title: '新东方项目',
    type: '智能硬件 · 包装视觉',
    intro: '围绕词典笔和学习耳机的包装、说明书与上市物料展开视觉及交付协作。',
    scope: '包装开发、打样确认与物料协作；各单品的具体职责待补充',
    sections: [
      ['项目背景', '智能硬件的零售与定制版本需要协调包装结构、材料和视觉信息。'],
      ['包装与交付', '保留现有作品集中相关的包装展示图，后续补充各单品的完整资料。']
    ]
  },
  'gift-packaging': {
    title: '红色文创礼盒',
    type: '文创礼赠 · 包装视觉',
    intro: '以长征精神为主题，将徽章、书签与笔记本组合为一套红色文创礼盒。',
    scope: '具体职责与项目时间待补充',
    sections: [['包装与产品组合', '红色包装与金色细节，串联礼盒及套装内的文创产品。']]
  }

});
Object.assign(sectionIds, {
  custom: ['overview', 'responsibility', 'design', 'miniapp', 'admin', 'delivery'],
  wudang: ['background', 'responsibility', 'visual', 'office', 'lifestyle', 'incense'],
  'xdf-packaging': ['background', 'packaging'],
  'gift-packaging': ['packaging']
});
Object.assign(media, {
  custom: [],
  wudang: [
    { id: 'kv', src: 'assets/wudang/kv-web.jpg', caption: '武当山主 KV 插画' },
    { id: 'bookmark', src: 'assets/wudang/bookmark-1.webp', caption: '金殿镂空金属书签' },
    { id: 'bookmark-detail', src: 'assets/wudang/bookmark-3.webp', caption: '金殿镂空金属书签 · 细节' },
    { id: 'ruler', src: 'assets/wudang/ruler-1.webp', caption: '镂空金属尺与书签' },
    { id: 'ruler-detail', src: 'assets/wudang/ruler-3.webp', caption: '镂空金属尺 · 细节' },
    { id: 'mousepad', src: 'assets/wudang/mousepad-3.webp', caption: '鼠标垫' },
    { id: 'mousepad-related', src: 'assets/wudang/mousepad-1.webp', caption: '相关周边' },
    { id: 'scarf', src: 'assets/wudang/scarf-1.webp', caption: '真丝丝巾 · 场景' },
    { id: 'scarf-detail', src: 'assets/wudang/scarf-4.webp', caption: '真丝丝巾 · 细节' },
    { id: 'holder', src: 'assets/wudang/incense-1.webp', caption: '香文化系列 · 产品组合' },
    { id: 'incense', src: 'assets/wudang/incense-4.webp', caption: '熏香产品展示' }
  ],
  'xdf-packaging': [
    { id: 'product', src: 'assets/hardware-packaging.webp', caption: '新东方智能硬件 · 包装展示' },
    { id: 'hardware-packaging', src: 'assets/hardware-packaging.webp', caption: '智能硬件零售与定制包装' }
  ],
  'gift-packaging': giftMedia
});
projectSeries.push(
  { key: 'gift-packaging', chapter: 'packaging', ...giftMedia[1], kind: 'work' },
  { key: 'xdf-packaging', chapter: 'packaging', ...media['xdf-packaging'][1], kind: 'work' }
);
projects.hebei={title:'河北地图系列',type:'地域文化 · 地图插画',intro:'以插画漫游燕赵大地',scope:'地图插画系列展示',sections:[['系列总览',''],['城市地图',''],['人物元素','']]};
sectionIds.hebei=['overview','cities','characters'];
media.hebei=[{"id":"hb-shijiazhuang","src":"assets/hebei/shijiazhuang.webp","caption":"石家庄微游地图 · 完整图稿"},{"id":"hb-langfang","src":"assets/hebei/langfang.webp","caption":"廊坊微游地图 · 完整图稿"},{"id":"hb-hengshui","src":"assets/hebei/hengshui.webp","caption":"衡水微游地图 · 完整图稿"},{"id":"hb-baoding","src":"assets/hebei/baoding.webp","caption":"保定微游地图 · 完整图稿"},{"id":"hb-handan","src":"assets/hebei/handan.webp","caption":"邯郸微游地图 · 完整图稿"},{"id":"hb-dingzhou","src":"assets/hebei/dingzhou.webp","caption":"定州微游地图 · 完整图稿"},{"id":"hb-tangshan","src":"assets/hebei/tangshan.webp","caption":"唐山微游地图 · 完整图稿"},{"id":"hb-chengde","src":"assets/hebei/chengde.webp","caption":"承德微游地图 · 完整图稿"},{"id":"hb-qinhuangdao","src":"assets/hebei/qinhuangdao.webp","caption":"秦皇岛微游地图 · 完整图稿"},{"id":"hb-cangzhou","src":"assets/hebei/cangzhou.webp","caption":"沧州微游地图 · 完整图稿"},{"id":"hb-xingtai","src":"assets/hebei/xingtai.webp","caption":"邢台微游地图 · 完整图稿"},{"id":"hb-xinji","src":"assets/hebei/xinji.webp","caption":"辛集微游地图 · 完整图稿"},{"id":"hb-zhangjiakou","src":"assets/hebei/zhangjiakou.webp","caption":"张家口微游地图 · 完整图稿"},{"id":"hb-characters","src":"assets/hebei/characters.webp","caption":"骑行、漫步与运动 · 人物插画元素"}];
const projectOrder = Object.keys(projects);
const pageId = document.body.dataset.page || 'home';
const listingTitle = document.title;
window.XDFCase.configure(projects, media, sectionIds);
const hardwareProjects = ['dictionary-gen1', 'dictionary-gen2', 'headphones', 'eink', 'custom'];
const isFullPageProject = key => projectOrder.includes(key);
const projectPage = key => hardwareProjects.includes(key) ? 'ux.html' : 'brand.html';
const homeProjectOrder = window.HOME_PORTFOLIO?.works.filter(work => work.project).map(work => work.project) || projectOrder;
const pageProjects = pageId === 'ux' ? hardwareProjects : pageId === 'brand' ? ['ip', 'wudang', 'xdf-packaging', 'commercial', 'gift-packaging'] : homeProjectOrder;
const returnLabel = pageId === 'home' ? '返回作品展廊' : pageId === 'brand' ? '返回周边衍生品与包装视觉' : '返回 UI UX与智能硬件';
const caseDialog = document.querySelector('#case-dialog');
const casePage = document.createElement('main');
casePage.id = 'case-page';
casePage.hidden = true;
casePage.setAttribute('aria-labelledby', 'case-title');
caseDialog.before(casePage);
const caseContent = document.querySelector('#case-content');
const caseToolbar = document.querySelector('.case-toolbar');
const caseReturnButton = document.querySelector('#close-case');
const caseShareButton = document.querySelector('#share-case');
const imageDialog = document.querySelector('#image-dialog');
const largeImage = document.querySelector('#large-image');
const imageStage = document.querySelector('.image-stage');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentProject = null;
let currentImage = null;
let homeReturn = null;
let requestedChapter = null;
let caseReveal;
let zoom = 1;
let panX = 0;
let panY = 0;
let shareTimer;
let contactTimer;
let imageOpenTimer;
const imagePointers = new Map();
let gesture = null;

const assetDimensions = window.PORTFOLIO_ASSET_DIMENSIONS || {};
function imageButton(item, className = '') {
  if (item.src === 'assets/red-gift-set.webp' || item.src === 'assets/red-gift-detail.webp') {
    return '<span class="gift-image-frame"><img src="' + item.src + '" alt="' + item.caption + '" width="3780" height="2126" loading="lazy" draggable="false"></span>';
  }
  const size = assetDimensions[item.src.split('/').pop()] || [1000, 619];
  return '<button type="button" class="' + className + '" data-image="' + item.id + '" aria-label="放大查看' + item.caption + '"><img src="' + item.src + '" alt="' + item.caption + '" width="' + size[0] + '" height="' + size[1] + '" loading="lazy"></button>';
}

function caseScreenDemo(key, chapter) {
  if (chapter !== 'experience') return '';
  const sequences = {
    'dictionary-gen1': ['从查词入口到释义', ['gen1-lookup', 'gen1-lookup-detail']],
    'dictionary-gen2': ['词汇学习的三个界面', ['gen2-plan', 'gen2-learning', 'gen2-test']]
  };
  const sequence = sequences[key];
  if (!sequence) return '';
  const [title, ids] = sequence;
  const frames = ids.map(id => media[key].find(item => item.id === id));
  return '<div class="case-screen-demo"><div><h3>' + title + '</h3><div class="case-screen-steps" role="group" aria-label="切换设备界面">' + frames.map((item, index) =>
    '<button type="button" data-case-frame="' + item.id + '" aria-controls="case-demo-frame" aria-pressed="' + (index === 0) + '">' + item.caption + '</button>').join('') +
    '</div></div><figure id="case-demo-frame" aria-live="polite">' + imageButton(frames[0]) + '<figcaption>' + frames[0].caption + '</figcaption></figure></div>';
}

function expandedSeries(key, chapter) {
  const items = projectSeries.filter(item => item.key === key && item.chapter === chapter);
  if (!items.length) return '';
  return '<div class="expanded-series">' + items.map(item => {
    const size = assetDimensions[item.src.split('/').pop()] || [1000, 618];
    return '<figure class="expanded-figure ' + (item.kind === 'screen' ? 'device-screen' : '') + '" style="--image-width:' + size[0] + 'px"><div>' + imageButton(item) + '</div><figcaption>' + item.caption + '</figcaption></figure>';
  }).join('') + '</div>';
}
let disposeGen2Case;
const caseContributions = {
  'dictionary-gen1': [
    ['我负责', '参与竞品研究与功能规划，负责设备端 UI 与交互设计，协同研发进行实机验收。'],
    ['关键决策', '将 9 项功能组织为基础工具、背单词和听力宝三屏，把高频工具放在第一屏。'],
    ['实机验证', '检查查词、背单词和听力路径，核对界面还原与状态反馈，跟进新版复测。']
  ],
  'dictionary-gen2': [
    ['我负责', '重构设备端信息架构，负责 UI 与交互设计，协同研发做实机验证。'],
    ['关键决策', '功能从 9 项增至 14 项后，按查词、词汇学习和听力重组入口，明确触屏与 Home 键的分工。'],
    ['实机验证', '记录扫描识别异常及触发条件，跟进研发处理，在新版复测多音字、俗语和地名等场景。']
  ],
  headphones: [
    ['我负责', '定义和验证拨轮切换、插麦耳返等无屏交互，并参与包装开发和上市协作。'],
    ['关键决策', '拨轮切换音源，通过实际播放确认切换。插入麦克风后自动开启耳返。'],
    ['实机验证', '核对插麦后的耳返开启和拔出后的关闭，用同一组操作复测异常。']
  ],
  eink: [
    ['我负责', '独立负责学习流程、实体按键交互、设备端 UI 与组件规范。'],
    ['关键决策', '用方向键移动焦点、确认键选择、返回键回到上一级，发音键播放词条读音。'],
    ['设计交付', '完成核心学习流程、焦点与状态反馈、界面和组件规范，供设备端实现。']
  ],
  custom: [
    ['我负责', '定义小程序与后台的产品结构和页面交互。'],
    ['关键决策', '小程序供用户创作，后台供商家管理素材与任务。'],
    ['协作分工', '成员 B 负责开发、技术接入与部署。']
  ]
};

function renderCaseContribution(key) {
  const rows = caseContributions[key];
  if (!rows) return '';
  return '<div class="case-contribution-block"><p class="case-contribution-label" lang="en">MY CONTRIBUTION</p><dl class="case-contribution" aria-label="我的项目贡献">' +
    rows.map(([label, description]) => '<div><dt>' + label + '</dt><dd>' + description + '</dd></div>').join('') +
    '</dl></div>';
}

function renderCase(key) {
  disposeGen2Case?.();
  disposeGen2Case = null;
  caseContent.classList.remove('gen1-case-content');
  caseContent.classList.toggle('xdf-case-content', key === 'xdf-packaging');
  if (key === 'xdf-packaging') {
    disposeGen2Case = window.XDFCase.mount(caseContent);
    document.querySelector('#case-toolbar-name').textContent = '新东方 · 包装与电商视觉';
    caseShareButton.textContent = '复制案例链接';
    caseShareButton.disabled = false;
    return;
  }
  caseContent.classList.toggle('custom-case-content', key === 'custom');
  caseContent.classList.toggle('gift-case-content', key === 'gift-packaging');
  caseContent.classList.toggle('ip-case-content', key === 'ip');
  caseContent.classList.toggle('wudang-case-content', key === 'wudang');
  caseContent.classList.toggle('hp-case-content', key === 'headphones');
  caseContent.classList.toggle('eink-case-content', key === 'eink');
  caseContent.classList.toggle('sx-case-content', key === 'commercial');
  caseContent.classList.toggle('hebei-case-content', key === 'hebei');
  if (key === 'hebei') {
    disposeGen2Case=window.HebeiCase.mount(caseContent);
    document.querySelector('#case-toolbar-name').textContent='河北地图系列';
    caseShareButton.textContent='复制案例链接';
    caseShareButton.disabled=false;
    return;
  }
  caseContent.classList.toggle('sx-case-content', key === 'commercial');
  const contribution = renderCaseContribution(key);
  if (key === 'eink') {
    disposeGen2Case = window.EinkCase.mount(caseContent, contribution);
    document.querySelector('#case-toolbar-name').textContent = '墨水屏';
    caseShareButton.textContent = '复制案例链接';
    caseShareButton.disabled = false;
    return;
  }
  if (key === 'dictionary-gen2' && window.Gen2Case) {
    caseContent.innerHTML = '<div class="case-share-status" role="status"></div>' + window.Gen2Case.render(projects[key].scope, contribution);
    disposeGen2Case = window.Gen2Case.mount(caseContent);
    document.querySelector('#case-toolbar-name').textContent = projects[key].title;
    caseShareButton.textContent = '复制案例链接';
    caseShareButton.disabled = false;
    return;
  }
  const project = projects[key];
  const isGen1 = key === 'dictionary-gen1';
  const ids = sectionIds[key];
  const fullPage = isFullPageProject(key);
  const order = hardwareProjects.includes(key) ? hardwareProjects : pageProjects.filter(item => !hardwareProjects.includes(item));
  const nextKey = order[order.indexOf(key) + 1];
  const titleTag = fullPage ? 'h1' : 'h2';
  const chapterTag = fullPage ? 'h2' : 'h3';
  const caseTitle = isGen1 ? '新东方×商务印书馆<span class="g1-project-generation">词典笔（一代）</span>' : project.title;
  const intro = key === 'custom' ? window.CustomCase.intro(contribution) : key === 'headphones' ? window.HeadphonesStory.intro(contribution) : key === 'ip' ? window.IPCase.intro() : key === 'wudang' ? window.WudangCase.intro() : '<header class="case-header"><p class="eyebrow">' + project.type + '</p><' + titleTag + ' id="case-title" tabindex="-1">' + caseTitle + '</' + titleTag + '><p>' + project.intro + '</p>' + contribution + (isGen1 ? '<button type="button" class="g1-hero-action" data-section="architecture">查看三屏首页</button>' : '') + '</header>';
  const summary = key === 'gift-packaging' ? '' : key === 'headphones' ? window.HeadphonesStory.summary() : key === 'ip' ? window.IPCase.summary() : key === 'wudang' ? window.WudangCase.summary() : '<dl class="case-meta"><div><dt>项目领域</dt><dd>' + project.type + '</dd></div><div><dt>本人工作范围</dt><dd>' + project.scope + '</dd></div></dl>';
  const artwork = key === 'custom' ? window.CustomCase.hero() : key === 'commercial' ? window.ShanxiCase.hero() : key === 'wudang' ? window.WudangCase.hero() : key === 'headphones' ? window.HeadphonesStory.hero() : isGen1 ? window.Gen1Case.hero() : '<figure class="case-hero-image">' + imageButton(media[key][0]) + '<figcaption>' + media[key][0].caption + (key === 'gift-packaging' ? '' : ' · 点击放大查看') + '</figcaption></figure>';
  const leadClass = key === 'custom' ? 'case-split-lead g1-lead' : key === 'ip' ? 'ip-opening' : key === 'wudang' ? 'wudang-opening'
    : key === 'headphones' ? 'case-split-lead hp-opening' : isGen1 ? 'case-split-lead g1-lead' : 'case-split-lead';
  const lead = '<div class="' + leadClass + '">' + intro + (key === 'ip' ? window.IPCase.hero() : artwork) + '</div>';
  const contents = '<nav id="case-chapters" class="case-nav" aria-label="案例章节">' + project.sections.map((section, index) => '<button type="button" data-section="' + ids[index] + '">' + section[0] + '</button>').join('') + '</nav>';
  const sections = key === 'commercial' ? window.ShanxiCase.sections() : isGen1 ? window.Gen1Case.sections() : project.sections.map(([title, copy, items], index) => {
      const id = ids[index];
      let detail = key === 'custom' ? window.CustomCase.detail(id) : '';
      if (key === 'headphones') detail = window.HeadphonesStory.detail(id, media[key]);
      if (fullPage) detail += caseScreenDemo(key, id);
      detail += key === 'headphones' ? '' : key === 'ip' ? window.IPCase.detail(id, projectSeries.filter(item => item.key === 'ip')) : key === 'wudang' ? window.WudangCase.detail(id) : expandedSeries(key, id);
      return '<section class="case-section" id="case-' + id + '"><' + chapterTag + ' data-case-heading tabindex="-1">' + title + '</' + chapterTag + '>' + (copy ? '<p>' + copy + '</p>' : '') + (items ? '<ul>' + items.map(item => '<li>' + item + '</li>').join('') + '</ul>' : '') + detail + '</section>';
    }).join('');
  const next = nextKey ? '<button type="button" data-next-project="' + nextKey + '">' + (fullPage ? '<span>下一个案例</span><strong>' + projects[nextKey].title + '</strong>' : '下一个项目 · ' + projects[nextKey].title) + '</button>' : '';
  const status = '<div class="case-share-status" role="status"></div>';
  const back = '<button type="button" data-return>' + returnLabel + '</button>';
  if (key === 'gift-packaging') {
    caseContent.innerHTML = status + lead + '<div class="gift-case-body">' + sections + '</div><div class="case-footer">' + back + '</div>';
    document.querySelector('#case-toolbar-name').textContent = project.title;
    caseShareButton.textContent = '复制案例链接';
    caseShareButton.disabled = false;
    return;
  }
  caseContent.classList.toggle('gen1-case-content', isGen1);
  if (fullPage) {
    caseContent.innerHTML = status + lead + summary + '<div class="case-reading"><div class="case-contents"><button type="button" class="case-chapters-toggle" aria-expanded="false" aria-controls="case-chapters">案例章节</button>' + contents + '</div><div class="case-body">' + sections + '</div></div><div class="case-footer">' + back + next + '</div>';
  } else {
    caseContent.innerHTML = intro + summary + artwork + contents + status + '<div class="case-body">' + sections + '<div class="case-footer">' + back + (next || '<a href="about.html#contact">了解我并联系</a>') + '</div></div>';
  }
  document.querySelector('#case-toolbar-name').textContent = project.title;
  caseShareButton.textContent = '复制案例链接';
  caseShareButton.disabled = false;
  if (key === 'ip') disposeGen2Case = window.IPCase.mount(caseContent);
  if (key === 'headphones') disposeGen2Case = window.HeadphonesStory.mount(caseContent);
  if (key === 'commercial') disposeGen2Case = window.ShanxiCase.mount(caseContent);
}

function setFeedback(scene) {
  const scenes = {
    operation: ['先让操作可理解', '实体按键承接开关机、音量、播放暂停与模式切换。', '按键触发操作，语音提示确认结果，指示灯帮助感知状态。'],
    state: ['通过多通道确认当前状态', '围绕普通、降噪、通透与耳返模式，让用户知道设备正在做什么。', '耳返体验进一步关注麦克风接入识别、自动进入与退出模式。'],
    recovery: ['让异常有可追踪的恢复路径', '覆盖蓝牙断连、低电量与来电中断等场景，并通过实机测试核对操作反馈。', '方向错误或插入不到位时，需要区分操作、连接与功能状态，跟进版本复测。']
  };
  caseContent.querySelectorAll('[data-feedback]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.feedback === scene)));
  const [title, copy, detail] = scenes[scene];
  caseContent.querySelector('#feedback-title').textContent = title;
  caseContent.querySelector('#feedback-copy').textContent = copy;
  caseContent.querySelector('#feedback-detail').textContent = detail;
}

function applyFilter(category, updateAddress = true) {
  if (pageId === 'home') return;
  const value = ['all', 'hardware', 'brand'].includes(category) ? category : 'all';
  let count = 0;
  document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
  document.querySelectorAll('.project[data-category]').forEach(project => {
    project.hidden = value !== 'all' && project.dataset.category !== value;
    if (!project.hidden) count += 1;
  });
  const status = document.querySelector('.filter-status');
  if (status) status.textContent = `${count} 个项目`;
  if (updateAddress) {
    const url = new URL(location.href);
    if (value === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', value);
    history.replaceState(history.state, '', url);
  }
}

function syncBodyLock() {
  const open = caseDialog.open || imageDialog.open || Boolean(document.querySelector('#profile-dialog')?.open);
  if (open && !document.body.classList.contains('modal-open')) {
    document.body.style.setProperty('--scrollbar-width', (window.innerWidth - document.documentElement.clientWidth) + 'px');
  }
  document.body.classList.toggle('modal-open', open);
}

function setCasePage(fullPage) {
  if (fullPage === !casePage.hidden) return;
  if (fullPage) {
    if (caseDialog.open) caseDialog.close();
    casePage.append(...caseDialog.children);
    caseToolbar.prepend(caseReturnButton);
    caseReturnButton.textContent = pageId === 'home' ? returnLabel : '返回列表';
    caseReturnButton.setAttribute('aria-label', returnLabel);
  } else {
    caseDialog.append(...casePage.children);
    caseShareButton.after(caseReturnButton);
    caseReturnButton.innerHTML = '关闭 <span aria-hidden="true">×</span>';
    caseReturnButton.setAttribute('aria-label', '关闭项目详情');
  }
  casePage.hidden = !fullPage;
  document.body.classList.toggle('case-view', fullPage);
}

function watchCaseHeadings() {
  caseReveal?.disconnect();
  if (casePage.hidden || reducedMotion.matches || !('IntersectionObserver' in window)) return;
  caseReveal = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      if (!reducedMotion.matches) target.classList.add('case-heading-enter');
      observer.unobserve(target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  caseContent.querySelectorAll('[data-case-heading]').forEach(heading => caseReveal.observe(heading));
}

function renderFromAddress() {
  const url = new URL(location.href);
  const key = url.searchParams.get('project');
  const inlineOnly = ['ip', 'wudang', 'headphones', 'commercial', 'gift-packaging'].includes(key);
  const imageId = inlineOnly ? null : url.searchParams.get('image');
  if (inlineOnly && url.searchParams.has('image')) {
    url.searchParams.delete('image');
    history.replaceState(history.state, '', url);
  }
  applyFilter(url.searchParams.get('category') || 'all', false);
  applyLayout(url.searchParams.get('view') || 'grid', false);
  if (!key || !Object.prototype.hasOwnProperty.call(projects, key)) {
    window.Gen1Case.unmount();
    if (imageDialog.open) imageDialog.close();
    currentImage = null;
    if (caseDialog.open) caseDialog.close();
    const previousProject = currentProject;
    currentProject = null;
    disposeGen2Case?.();
    disposeGen2Case = null;
    caseReveal?.disconnect();
    setCasePage(false);
    document.title = listingTitle;
    syncBodyLock();
    if (key) {
      url.searchParams.delete('project');
      url.searchParams.delete('image');
      url.hash = 'work';
      history.replaceState(null, '', url);
      const status = document.querySelector('.filter-status');
      if (status) status.textContent = '暂时无法找到该项目，以下为可查看的作品。';
    }
    if (previousProject) {
      const returnScroll = history.state?.portfolioScroll ?? homeReturn?.scrollY;
      const source = homeReturn?.element;
      homeReturn = null;
      requestAnimationFrame(() => {
        if (currentProject) return;
        const workTitle = document.querySelector('#work-title');
        if (Number.isFinite(returnScroll)) {
          const sourceCard = document.querySelector('.gallery-card.is-active:not([hidden]) button') ||
            Array.from(document.querySelectorAll('.project-link')).find(link => link.dataset.project === previousProject);
          window.scrollTo({ top: returnScroll, behavior: 'instant' });
          (source?.isConnected ? source : sourceCard || workTitle)?.focus({ preventScroll: true });
        } else {
          document.querySelector('#work')?.scrollIntoView({ behavior: 'instant' });
          workTitle?.focus({ preventScroll: true });
        }
      });
    }
    return;
  }
  if (currentProject !== key) {
    window.Gen1Case.unmount();
    const fullPage = isFullPageProject(key);
    requestedChapter = requestedChapter || url.searchParams.get('chapter');
    clearTimeout(shareTimer);
    if (imageDialog.open) imageDialog.close();
    currentImage = null;
    setCasePage(fullPage);
    renderCase(key);
    currentProject = key;
    if (key === 'dictionary-gen1') window.Gen1Case.mount(caseContent, reducedMotion);
    document.title = fullPage ? `${projects[key].title} · 陈贞如` : listingTitle;
    if (!fullPage && !caseDialog.open) caseDialog.showModal();
    syncBodyLock();
    if (fullPage) window.scrollTo({ top: 0, behavior: 'instant' });
    else caseDialog.scrollTop = 0;
    watchCaseHeadings();
    requestAnimationFrame(() => {
      if (currentProject !== key) return;
      if (!imageDialog.open) document.querySelector('#case-title').focus({ preventScroll: true });
      if (requestedChapter) {
        scrollToChapter(requestedChapter, false);
        requestedChapter = null;
      }
      updateCaseProgress();
    });
  }
  const item = media[key].find(image => image.id === imageId);
  if (item) {
    if (currentImage !== imageId) {
      currentImage = imageId;
      largeImage.src = item.src;
      largeImage.alt = item.caption;
      document.querySelector('#image-title').textContent = projects[key].title;
      zoom = 1;
      panX = 0;
      panY = 0;
      imagePointers.clear();
      gesture = null;
      updateImageView();
    }
    if (!imageDialog.open) imageDialog.showModal();
    updateImageView();
    syncBodyLock();
  } else {
    if (imageDialog.open) imageDialog.close();
    currentImage = null;
    if (imageId) {
      url.searchParams.delete('image');
      history.replaceState(history.state, '', url);
    }
    syncBodyLock();
  }
}

function openProject(key, trigger, chapter) {
  if (!Object.prototype.hasOwnProperty.call(projects, key)) return;
  if (!currentProject) {
    homeReturn = { scrollY: window.scrollY, element: trigger || document.activeElement };
    history.replaceState({ ...history.state, portfolioScroll: homeReturn.scrollY }, '', location.href);
  }
  requestedChapter = chapter || null;
  const url = new URL(location.href);
  url.searchParams.set('project', key);
  url.searchParams.delete('image');
  url.searchParams.delete('chapter');
  if (chapter) url.searchParams.set('chapter', chapter);
  history.pushState({ portfolioLayer: 'case' }, '', url);
  renderFromAddress();
}

function openImage(id) {
  if (['wudang', 'headphones', 'commercial', 'gift-packaging'].includes(currentProject)) return;
  if (!currentProject || !media[currentProject].some(item => item.id === id)) return;
  if (location.protocol === 'file:') {
    const item = media[currentProject].find(image => image.id === id);
    currentImage = id;
    largeImage.src = item.src;
    largeImage.alt = item.caption;
    document.querySelector('#image-title').textContent = projects[currentProject].title;
    zoom = 1;
    panX = 0;
    panY = 0;
    imagePointers.clear();
    gesture = null;
    if (!imageDialog.open) imageDialog.showModal();
    updateImageView();
    syncBodyLock();
    return;
  }
  const url = new URL(location.href);
  url.searchParams.set('image', id);
  history.pushState({ portfolioLayer: 'image' }, '', url);
  renderFromAddress();
}

function closeTopLayer() {
  const imageOpen = imageDialog.open;
  if (imageOpen && location.protocol === 'file:' && !new URL(location.href).searchParams.has('image')) {
    imageDialog.close();
    currentImage = null;
    syncBodyLock();
    return;
  }
  const layer = imageOpen ? 'image' : 'case';
  if (history.state && history.state.portfolioLayer === layer) {
    history.back();
    return;
  }
  const url = new URL(location.href);
  url.searchParams.delete('image');
  if (!imageOpen) {
    url.searchParams.delete('project');
    url.searchParams.delete('chapter');
    url.hash = 'work';
  }
  history.replaceState(null, '', url);
  renderFromAddress();
}

function caseHeaderOffset() {
  const mobileToggle = caseContent.querySelector('.case-chapters-toggle');
  const navigationHeight = casePage.hidden ? caseContent.querySelector('.case-nav')?.offsetHeight : mobileToggle?.offsetHeight;
  return caseToolbar.offsetHeight + (navigationHeight || 0) + 22;
}

function chapterTop(section) {
  return section.getBoundingClientRect().top + section.querySelector('[data-case-heading]').offsetTop;
}

function scrollToChapter(id, animate = true) {
  if (currentProject === 'xdf-packaging') id = ({ packaging: 'pen', background: 'overview' })[id] || id;
  const section = document.getElementById('case-' + id);
  if (!section) return;
  const behaviour = animate && !reducedMotion.matches ? 'smooth' : 'instant';
  const scroller = casePage.hidden ? caseDialog : window;
  const origin = casePage.hidden ? caseDialog.scrollTop - caseDialog.getBoundingClientRect().top : window.scrollY;
  const heading = section.querySelector('[data-case-heading]');
  scroller.scrollTo({ top: chapterTop(section) + origin - caseHeaderOffset(), behavior: behaviour });
  if (!imageDialog.open) heading.focus({ preventScroll: true });
}

function updateCaseProgress() {
  if (!currentProject) return;
  const host = casePage.hidden ? caseDialog : document.scrollingElement;
  const total = host.scrollHeight - host.clientHeight;
  const progress = total > 0 ? Math.max(0, Math.min(100, host.scrollTop / total * 100)) : 100;
  document.querySelector('.case-progress > i').style.width = progress + '%';
  const line = (casePage.hidden ? caseDialog.getBoundingClientRect().top : 0) + caseHeaderOffset() + 3;
  let active = null;
  const chapters = caseContent.querySelectorAll('.case-section');
  chapters.forEach(section => {
    if (chapterTop(section) <= line) active = section.id.replace('case-', '');
  });
  if (progress > 99 && total > 0) active = chapters[chapters.length - 1]?.id.replace('case-', '');
  const toggle = caseContent.querySelector('.case-chapters-toggle');
  caseContent.querySelectorAll('[data-section]').forEach(button => {
    if (button.dataset.section === active) button.setAttribute('aria-current', 'location');
    else button.removeAttribute('aria-current');
  });
  if (toggle) toggle.textContent = caseContent.querySelector('.case-nav [aria-current="location"]')?.textContent || '案例章节';
}

function updateImageView() {
  if (!currentProject || !currentImage) return;
  const items = media[currentProject];
  const index = items.findIndex(item => item.id === currentImage);
  const stageWidth = imageStage.clientWidth;
  const stageHeight = imageStage.clientHeight;
  const naturalWidth = largeImage.naturalWidth || 1;
  const naturalHeight = largeImage.naturalHeight || 1;
  const fitScale = Math.min(1, stageWidth / naturalWidth, stageHeight / naturalHeight);
  const fitWidth = naturalWidth * fitScale;
  const fitHeight = naturalHeight * fitScale;
  largeImage.style.width = fitWidth + 'px';
  largeImage.style.height = fitHeight + 'px';
  const maxX = Math.max(0, (fitWidth * zoom - stageWidth) / 2);
  const maxY = Math.max(0, (fitHeight * zoom - stageHeight) / 2);
  panX = Math.max(-maxX, Math.min(maxX, panX));
  panY = Math.max(-maxY, Math.min(maxY, panY));
  largeImage.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + zoom + ')';
  document.querySelector('#zoom-reset').textContent = Math.round(zoom * 100) + '%';
  document.querySelector('#zoom-out').disabled = zoom <= 1;
  document.querySelector('#zoom-in').disabled = zoom >= 3;
  document.querySelector('#previous-image').disabled = index <= 0;
  document.querySelector('#next-image').disabled = index >= items.length - 1;
  document.querySelector('#image-caption').textContent = (index + 1) + ' / ' + items.length + ' · ' + items[index].caption;
  imageStage.style.cursor = zoom > 1 ? 'grab' : 'default';
}

function changeImage(direction) {
  const items = media[currentProject];
  const index = items.findIndex(item => item.id === currentImage);
  const item = items[index + direction];
  if (!item) return;
  if (location.protocol === 'file:' && imageDialog.open) {
    openImage(item.id);
    return;
  }
  const url = new URL(location.href);
  url.searchParams.set('image', item.id);
  history.replaceState(history.state, '', url);
  renderFromAddress();
}

document.querySelectorAll('.project-link').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (new URL(link.href).pathname !== location.pathname) return;
    event.preventDefault();
    openProject(link.dataset.project, link, link.dataset.chapter);
  });
});
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const target = document.querySelector(link.getAttribute('href'));
  if (!target) return;
  event.preventDefault();
  history.replaceState(history.state, '', link.getAttribute('href'));
  target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
  const heading = target.querySelector('h1, h2');
  if (heading) heading.focus({ preventScroll: true });
}));

document.querySelector('#close-case').addEventListener('click', closeTopLayer);
document.querySelector('#close-image').addEventListener('click', closeTopLayer);
for (const dialog of [caseDialog, imageDialog]) {
  let downOnBackdrop = false;
  function outside(event) {
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  }
  dialog.addEventListener('pointerdown', event => { downOnBackdrop = event.target === dialog && outside(event); });
  dialog.addEventListener('click', event => {
    if (downOnBackdrop && event.target === dialog && outside(event)) closeTopLayer();
    downOnBackdrop = false;
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeTopLayer(); });
}
caseContent.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (currentProject === 'custom' && window.CustomCase.handleClick(button, caseContent)) return;
  if (currentProject === 'ip') window.IPCase.handleClick(button, caseContent);
  if (currentProject === 'dictionary-gen1' && window.Gen1Case.handleClick(button)) return;
  if (button.dataset.image) {
    if (currentProject === 'wudang' && event.pointerType === 'mouse' && event.detail > 0) {
      clearTimeout(imageOpenTimer);
      if (event.detail >= 2) {
        openImage(button.dataset.image);
        zoom = 2;
        panX = 0;
        panY = 0;
        updateImageView();
      } else {
        const project = currentProject;
        imageOpenTimer = setTimeout(() => {
          if (currentProject === project && button.isConnected) openImage(button.dataset.image);
        }, 550);
      }
    } else openImage(button.dataset.image);
  }
  if (currentProject === 'wudang' && button.dataset.wudangDuty) window.WudangCase.selectDuty(caseContent, button.dataset.wudangDuty);
  if (button.classList.contains('case-chapters-toggle')) {
    button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
  }
  if (button.dataset.section) {
    caseContent.querySelector('.case-chapters-toggle')?.setAttribute('aria-expanded', 'false');
    scrollToChapter(button.dataset.section);
  }
  if (button.dataset.caseFrame && button.getAttribute('aria-pressed') !== 'true') {
    const frame = media[currentProject].find(item => item.id === button.dataset.caseFrame);
    caseContent.querySelectorAll('[data-case-frame]').forEach(step => step.setAttribute('aria-pressed', String(step === button)));
    const figure = caseContent.querySelector('#case-demo-frame');
    figure.innerHTML = imageButton(frame, 'case-frame-enter') + '<figcaption>' + frame.caption + '</figcaption>';
  }

  if (button.hasAttribute('data-return')) closeTopLayer();
  if (button.dataset.nextProject) {
    const url = new URL(location.href);
    url.searchParams.set('project', button.dataset.nextProject);
    url.searchParams.delete('image');
    url.searchParams.delete('chapter');
    history.replaceState(history.state, '', url);
    renderFromAddress();
  }
  if (button.hasAttribute('data-contact')) location.href = 'about.html#contact';
});
caseContent.addEventListener('dblclick', event => {
  const button = event.target.closest('button[data-image]');
  if (currentProject !== 'wudang' || !button || imageDialog.open) return;
  event.preventDefault();
  clearTimeout(imageOpenTimer);
  openImage(button.dataset.image);
  zoom = 2;
  panX = 0;
  panY = 0;
  updateImageView();
});
caseDialog.addEventListener('scroll', updateCaseProgress, { passive: true });
casePage.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const expanded = caseContent.querySelector('.case-chapters-toggle[aria-expanded="true"]');
  if (!expanded) return;
  expanded.setAttribute('aria-expanded', 'false');
  expanded.focus();
});
window.addEventListener('popstate', renderFromAddress);

document.querySelector('#zoom-in').addEventListener('click', () => { zoom = Math.min(3, zoom + .5); updateImageView(); });
document.querySelector('#zoom-out').addEventListener('click', () => { zoom = Math.max(1, zoom - .5); updateImageView(); });
document.querySelector('#zoom-reset').addEventListener('click', () => { zoom = 1; panX = 0; panY = 0; updateImageView(); });
document.querySelector('#previous-image').addEventListener('click', () => changeImage(-1));
document.querySelector('#next-image').addEventListener('click', () => changeImage(1));
largeImage.addEventListener('load', updateImageView);
imageStage.addEventListener('dblclick', event => {
  if (!imageDialog.open) return;
  event.preventDefault();
  zoom = zoom > 1 ? 1 : 2;
  panX = 0;
  panY = 0;
  updateImageView();
});
imageDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); changeImage(-1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); changeImage(1); }
});
imageStage.addEventListener('pointerdown', event => {
  imageStage.setPointerCapture(event.pointerId);
  imagePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (imagePointers.size === 2) {
    const points = [...imagePointers.values()];
    gesture = { distance: Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y), zoom };
  }
});
imageStage.addEventListener('pointermove', event => {
  const previous = imagePointers.get(event.pointerId);
  if (!previous) return;
  imagePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (imagePointers.size === 2 && gesture) {
    const points = [...imagePointers.values()];
    const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
    zoom = Math.max(1, Math.min(3, gesture.zoom * distance / Math.max(1, gesture.distance)));
  } else if (zoom > 1) {
    panX += event.clientX - previous.x;
    panY += event.clientY - previous.y;
  }
  updateImageView();
});
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  imageStage.addEventListener(name, event => {
    imagePointers.delete(event.pointerId);
    if (imagePointers.size < 2) gesture = null;
  });
}

document.querySelector('#share-case').addEventListener('click', async () => {
  const button = document.querySelector('#share-case');
  const status = caseContent.querySelector('.case-share-status');
  const url = new URL(location.href);
  if (currentProject === 'dictionary-gen1') url.pathname = new URL('./', location.href).pathname;
  url.searchParams.delete('image');
  clearTimeout(shareTimer);
  button.disabled = true;
  button.textContent = '正在复制';
  try {
    await navigator.clipboard.writeText(url.href);
    button.textContent = '已复制案例链接';
    status.textContent = '已复制，可以分享当前项目。';
    shareTimer = setTimeout(() => { button.textContent = '复制案例链接'; if (status.isConnected) status.textContent = ''; }, 3000);
  } catch {
    button.textContent = '重新复制';
    status.innerHTML = '<label>请手动复制当前案例链接<input readonly aria-label="案例链接"></label>';
    const input = status.querySelector('input');
    input.value = url.href;
    input.focus();
    input.select();
  }
  button.disabled = false;
});
document.querySelector('#copy-contact')?.addEventListener('click', async () => {
  const button = document.querySelector('#copy-contact');
  const status = document.querySelector('#copy-status');
  clearTimeout(contactTimer);
  button.disabled = true;
  button.textContent = '正在复制';
  try {
    await navigator.clipboard.writeText('15718306782');
    button.textContent = '已复制';
    status.textContent = '已复制，可通过手机或微信联系。';
    contactTimer = setTimeout(() => { button.textContent = '复制联系方式'; status.textContent = ''; }, 3000);
  } catch {
    button.textContent = '重新复制';
    status.textContent = '请选中上方号码手动复制，手机 / 微信同号。';
  }
  button.disabled = false;
});

function applyLayout(layout, updateAddress = true) {
  if (pageId === 'home') return;
  const value = layout === 'list' ? 'list' : 'grid';
  document.querySelector('.project-grid')?.classList.toggle('list-view', value === 'list');
  document.querySelectorAll('[data-layout]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layout === value)));
  if (updateAddress) {
    const url = new URL(location.href);
    if (value === 'grid') url.searchParams.delete('view');
    else url.searchParams.set('view', value);
    history.replaceState(history.state, '', url);
  }
}
document.querySelectorAll('[data-layout]').forEach(button => button.addEventListener('click', () => applyLayout(button.dataset.layout)));

const hero = document.querySelector('.hero');
const collage = document.querySelector('.collage');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let pageFrame = 0;
function updatePage() {
  pageFrame = 0;
  if (!casePage.hidden) updateCaseProgress();
}
function schedulePageUpdate() {
  if (!pageFrame) pageFrame = requestAnimationFrame(updatePage);
}
window.addEventListener('scroll', schedulePageUpdate, { passive: true });
window.addEventListener('resize', () => { updateCaseProgress(); if (imageDialog.open) updateImageView(); });
collage?.addEventListener('pointermove', event => {
  if (!finePointer.matches || reducedMotion.matches) return;
  const rect = collage.getBoundingClientRect();
  hero.style.setProperty('--px', ((event.clientX - rect.left) / rect.width - .5) * 10 + 'px');
  hero.style.setProperty('--py', ((event.clientY - rect.top) / rect.height - .5) * 10 + 'px');
});
collage?.addEventListener('pointerleave', () => {
  hero.style.setProperty('--px', '0px');
  hero.style.setProperty('--py', '0px');
});
const entry = new URL(location.href);
let entryProject = entry.searchParams.get('project');
if (entryProject === 'dictionary') {
  entryProject = 'dictionary-gen2';
  entry.searchParams.set('project', entryProject);
  history.replaceState(history.state, '', entry);
}
const legacyCategory = entry.searchParams.get('category');
if (pageId !== 'home' && ((entryProject && Object.prototype.hasOwnProperty.call(projects, entryProject) &&
    location.pathname.split('/').pop() !== projectPage(entryProject)) ||
    ['hardware', 'brand'].includes(legacyCategory))) {
  const destination = new URL(entryProject && projects[entryProject] ? projectPage(entryProject) : legacyCategory === 'hardware' ? 'ux.html' : 'brand.html', location.href);
  destination.search = entry.search;
  destination.searchParams.delete('category');
  destination.hash = 'work';
  location.replace(destination.href);
} else {
  renderFromAddress();
  updatePage();
}

