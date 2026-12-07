// 双语案例采用 郭峻宇的修订版个人简历。统计口径随指标标签保留。
(function () {
  const english = document.documentElement.lang.startsWith('en');
  const t = (zh, en) => english ? en : zh;
  const role = t('AI 产品经理', 'AI Product Manager');
  const company = t('北京央广时代', 'Beijing Yangguang Shidai');
  const personal = t('个人项目', 'Personal project');
  const independent = t('独立设计与开发', 'Independent designer and developer');
  const casesDir = english ? 'en/cases/' : 'cases/';
  const projects = {
    'ad-review-agent': {
      title: t('短视频广告成片整改 Agent', 'Short-Form Ad Revision Agent'),
      org: company, role, time: '2026.03 – 2026.10',
      line: t('将驳回原因定位到镜头，运营确认文案和音画组合后再出片。团队交付周期从<mark>约 2 天缩短到半天</mark>。', 'Mapped rejection reasons to shots and had operators approve the copy and audio before editing. Team delivery time fell <mark>from about two days to half a day</mark>.'),
      bg: t('广告被平台驳回后，运营要逐帧寻找对应的口播、字幕或画面，再和剪辑反复确认怎么改。改完文字才发现读不进原镜头，成片就得返工。', 'After an ad was rejected, operators had to locate the affected speech, subtitles and visuals, then brief an editor. Even corrected copy could be too long for the original shot.'),
      goal: t('让运营和剪辑在同一个工作台完成风险定位、方案确认、成片制作、质量复检和导出。', 'Give operators and editors one workspace to locate risks, approve a revision, produce the video, review it and export.'),
      process: [
        t('把平台意见关联到时间码、口播、字幕和画面，允许运营补充风险点。', 'Linked each rejection reason to a timecode, narration, subtitle or visual, with manual annotation.'),
        t('用已核实的商品事实约束改写内容，校验预计口播时长，由运营确认文案、镜头和配音。', 'Constrained rewrites to verified product facts, checked narration length and asked operators to approve copy, shots and audio.'),
        t('保留分步产物。模型识别失败或制作中断时可从出错环节重试，内容发生变更要重新确认。', 'Preserved intermediate outputs so failed steps could be retried; changed material required fresh approval.')
      ],
      result: [
        t('已部署到生产环境，在团队内部稳定使用，覆盖约 20 名实际使用人员。', 'Deployed to production and used regularly by approximately 20 internal team members.'),
        t('团队的广告成片交付周期由约 2 天缩短到半天，约减少 75%。', 'The team’s finished-video delivery cycle fell from about two days to half a day, a reduction of approximately 75%.')
      ]
    },
    'lao-b2b': {
      title: t('老挝农产品 B2B 电商平台', 'Lao Agricultural B2B Marketplace'),
      org: t('北京德风新征程', 'Beijing Defeng Xinzhengcheng'), role: t('Java 开发工程师', 'Java Software Engineer'), time: '2022.10 – 2024.08',
      line: t('在 8 人研发团队中开发商城分类、运营配置和订单详情，优化商品列表查询与首页缓存。', 'Built catalog settings, operator configuration and order details on an eight-person engineering team; optimized product queries and home-page caching.'),
      bg: t('运营方管理平台，企业可分别以供应商、采购商身份入驻。供应商要先通过入驻和商品审核才能销售，采购商需要能查询商品并下单。', 'The marketplace operator managed separate supplier and buyer tenants. A company could register in both roles. Suppliers needed onboarding and listing approval before selling.'),
      goal: t('把平台运营规则落实到业务表和接口，让商城配置、商品查询和订单展示按租户角色工作。', 'Translate marketplace rules into schemas and APIs for operator settings, catalog queries and order details.'),
      process: [
        t('配合产品经理梳理企业入驻、商品上架审核和交易流程，参与评审，将规则落实为表结构和接口设计。', 'Reviewed onboarding, listing approval and transactions with the product manager and mapped the rules to tables and APIs.'),
        t('负责商城分类的前后台配置、首页展示，以及运营方底部链接、税率、地址等全局配置。', 'Implemented catalog categories, home-page display and operator-wide settings for footer links, tax rates and addresses.'),
        t('开发订单详情、优化商品列表查询，使用 Redis 缓存首页热点数据。', 'Built order details, optimized product-list queries and cached frequently accessed home-page data in Redis.')
      ],
      result: [
        t('完成所负责模块的接口和数据表设计、开发与联调，配合测试及部署。', 'Delivered the assigned APIs and database structures and worked with the team on integration, testing and deployment.'),
        t('服务采用 Spring Cloud Alibaba、Nacos、MyBatis-Plus、MySQL 和 Redis。', 'The service used Spring Cloud Alibaba, Nacos, MyBatis-Plus, MySQL and Redis.')
      ]
    },
    'moodisle': {
      title: t('梗屿 Moodisle · AI 文章配图与表情制作', 'Moodisle · AI Article Illustration and Sticker Creation'),
      org: personal, role: independent, time: t('2026.08 – 至今', '2026.08 – Present'),
      line: t('为文章召回图片，再用千问从<mark>最多 100 张候选素材</mark>中推荐配图和插入位置。', 'Retrieves candidate images, then uses Qwen to recommend an illustration and insertion point from <mark>up to 100 candidates</mark>.'),
      bg: t('创作者写完文章，还得跨工具找素材、判断图片适合哪一段，再把结果贴回编辑器。', 'After writing an article, creators still had to search for assets, match images to paragraphs and move the result back into the editor.'),
      goal: t('在一个工作台完成素材查找、段落配图、表情制作和图文导出，让创作者保留调整权。', 'Bring asset search, paragraph illustration, sticker creation and export into one workspace, with final control left to the creator.'),
      process: [
        t('先按角色、情绪和近义词召回素材，再由千问在最多 100 张候选中判断语义匹配与推荐位置。', 'Retrieved images by character, emotion and synonyms, then used Qwen to match up to 100 candidates to the article.'),
        t('在段落编辑器中允许人工调整，校验素材重复与位置错误，生成失败时支持重试。', 'Enabled paragraph-level adjustments, checked for duplicate assets and misplaced images, and supported retries.'),
        t('接入阿里云百炼，提供模板合成与 AI 生图两种表情制作方式，素材可收藏、分类及复用。', 'Connected Alibaba Cloud Model Studio for template-based and AI-generated stickers, with saved and organized assets for reuse.')
      ],
      result: [
        t('个人独立设计与开发，文章配图和表情制作已提供线上访问入口。', 'Independently designed and developed a publicly accessible article-illustration and sticker workspace.'),
        t('图文支持 Markdown 导出、复制到公众号编辑器和图文卡下载。', 'The editor supports Markdown export, copying to the WeChat Official Accounts editor and downloading image cards.')
      ]
    },
    'fitness-agent': {
      title: t('健身 Personal Agent', 'Fitness Personal Agent'),
      org: personal,
      role: independent, time: '2026.06 – 2026.10',
      line: t('用 FastAPI 和 SQLite 实现健身助手，为 <mark>9 个工具</mark>定义参数和审计规则，餐照核对后才记入饮食记录。', 'Built a fitness assistant with FastAPI and SQLite, defined <mark>9 tools</mark> and added user confirmation before meal photos become food records.'),
      bg: t('训练计划、饮食记录、身体指标和提醒分散在多个工具里，复盘时要把这些记录重新拼起来。', 'Training plans, meals, measurements and reminders lived in separate tools, making weekly reviews difficult.'),
      goal: t('把训练、饮食和健康数据放在同一个人的记录里，每次修改都有明确的身份、来源和确认步骤。', 'Keep fitness records under one user identity and make changes traceable to their source and confirmation step.'),
      process: [
        t('拆分训练、营养、身体指标等 8 个模块，定义用户身份和数据隔离规则。', 'Mapped eight modules, including training, nutrition and measurements, with per-user data boundaries.'),
        t('设计 9 个工具的参数、身份注入、重复执行防护和审计记录。', 'Specified parameters, identity injection, duplicate-call protection and audit records for nine tools.'),
        t('餐照识别先生成草稿，用户核对后写入；CSV 和 JSON 的健康记录在导入时去重。', 'Kept meal recognition in draft until user confirmation and deduplicated CSV and JSON health imports.')
      ],
      result: [
        t('基于 FastAPI 与 SQLite 实现八类业务模块，主模型、视觉模型与向量模型可分别配置。', 'Implemented eight modules with FastAPI and SQLite and separated configuration for main, vision and embedding models.'),
        t('完成 CSV、JSON 两种文件接入，覆盖体重、体脂、围度、步数、心率、睡眠和活动消耗七类指标。', 'Implemented CSV and JSON imports for weight, body fat, circumference, steps, heart rate, sleep and activity expenditure.')
      ]
    },
    'robi-ai': {
      title: t('Robi AI 像素风游戏生成', 'Robi AI Pixel-Art Game Generation'),
      org: personal, role: independent, time: '2026.03 – 2026.06',
      line: t('用 Codex 和 Godot 串起一句话到试玩的路径，在 <mark>Mac 上完成演示</mark>。', 'Connected Codex and Godot in a <mark>Mac demo</mark> that turns a natural-language request into a playable game.'),
      bg: t('Robi AI 已经能从一句话生成游戏工程。对玩家来说，交付一个工程和交付一个能操作、符合玩法目标的游戏是两道验收题。', 'Robi AI could already generate a game project from a sentence. A generated project still had to be playable and meet the requested gameplay goal.'),
      goal: t('选定平台跳跃、解谜两类像素风玩法，把生成、检查、返修和试玩组织成能在 Mac 演示的流程。', 'Build a demonstrable Mac workflow for pixel-art platformers and puzzles, from generation through checking, repair and playtesting.'),
      process: [
        t('只接两类玩法，用游戏类型和具体机制两层约束规划输出。', 'Restricted the planner to two genres and required it to specify both the genre and game mechanic.'),
        t('把任务交给路由、规划、制作、检查和图标生成五种角色，约定每一步的输入和输出。', 'Defined inputs and handoffs for routing, planning, production, checking and pixel-art icon generation.'),
        t('在 Godot 中执行自动试玩，检查键鼠操作和玩法目标，最多返修三轮。', 'Ran automated playtests in Godot to check controls and gameplay objectives, with a three-round repair limit.')
      ],
      result: [
        t('在 Mac 上完成从需求输入、工程生成到实际试玩的演示路径。', 'Completed a Mac demo from a written request through project generation to an actual playtest.'),
        t('建立可操作性与玩法目标符合度两项验收标准，给返修设定停止条件。', 'Established two acceptance checks, operability and fit to the requested mechanic, plus a stopping condition for repairs.')
      ]
    },
    'zhishu-rag': {
      title: t('知枢 · 企业 RAG 知识中台', 'Zhishu · Enterprise RAG Knowledge Platform'),
      org: company, role, time: '2024.08 – 2026.03',
      line: t('贯通导入、检索、生成和评测，常见问答平均响应在 <mark>8 秒以内</mark>，自建常见问题评测集回测通过率 80%。', 'Connected ingestion, retrieval, generation and evaluation. Common questions averaged <mark>within 8 seconds</mark>, and the in-house set of common questions recorded an 80% pass rate.'),
      bg: t('企业资料分散在文档、表格和扫描图片里。知识库要能把资料交给问答应用，也要让团队查到一次回答使用的资料与运行日志。', 'Enterprise knowledge was spread across documents, tables and scans. Teams needed to feed this material into Q&A apps and inspect the retrieval and run logs behind an answer.'),
      goal: t('让企业可以导入资料、搭建知识应用，再用日志和评测区分检索问题与生成问题。', 'Let teams import sources, build knowledge apps and use logs and tests to distinguish retrieval failures from answer-generation issues.'),
      process: [
        t('划分工作台、应用、知识库、工具、看板五个模块，设计简易应用、ChatFlow、Agent 三种搭建方式。', 'Mapped five modules and three app-building paths: simple apps, ChatFlow and agents.'),
        t('定义三种权限角色，接入 Word、PDF、Markdown、图片、表格五种格式。', 'Defined three permission roles and supported ingestion for Word, PDF, Markdown, images and tables.'),
        t('组织接入文档解析、向量化和模型服务，沿检索和答案生成两条路径回查失败样本。', 'Coordinated document parsing, embeddings and model access, then traced failed evaluation cases to retrieval or generation.')
      ],
      result: [
        t('常见知识问答的平均响应时长控制在 8 秒以内，自建常见问题评测集回测通过率达到 80%。', 'Common knowledge queries averaged within 8 seconds. The in-house set of common questions recorded an 80% pass rate on retest.'),
        t('打通资料导入、向量化、检索生成、日志、评测五个环节，并覆盖五类主路径的验收。', 'Connected ingestion, embedding, retrieval and generation, logs and evaluation, and tested the five main user workflows.')
      ]
    }
  };
  const order = ['ad-review-agent', 'zhishu-rag', 'lao-b2b', 'moodisle', 'fitness-agent', 'robi-ai'];
  for (const key of order) projects[key].href = casesDir + key + '.html';
  window.PROJECTS = projects;
  window.PROJECT_ORDER = order;
  window.MODELS = [
    {key: 'ad-review-agent', icon: 'ai', work: 'ad-timecodes', name: t('广告整改 Agent', 'Ad revision workflow'), sub: t('风险定位、制作与复检', 'Risk localization, editing and review')},
    {key: 'zhishu-rag', icon: 'pricing', work: 'rag-feedback', name: t('RAG 产品设计', 'RAG product design'), sub: t('检索、生成与回测', 'Retrieval, generation and evaluation')},
    {key: 'moodisle', icon: 'template', work: 'moodisle-illustration', name: t('多模态内容产品', 'Multimodal content tools'), sub: t('素材召回与语义匹配', 'Asset retrieval and semantic matching')},
    {key: 'fitness-agent', icon: 'growth', work: 'meal-review', name: t('个人 Agent 设计', 'Personal agent design'), sub: t('工具调用、确认与审计', 'Tool calls, confirmation and audit')}
  ];
  window.CHARTS = {
    'fitness-agent': [
      {type: 'stats', items: [['8', t('业务模块', 'product modules')], ['9', t('Agent 工具', 'agent tools')], ['7', t('健康指标类别', 'health metric types')]]},
      {type: 'flow', title: t('餐照记入饮食记录', 'Food logging from a photo'), steps: [t('上传', 'Upload'), t('识别草稿', 'Draft'), t('用户核对', 'Review'), t('确认入账', 'Confirm')]}
    ],
    'robi-ai': [
      {type: 'stats', items: [['2', t('玩法类型', 'game genres')], ['5', t('Agent 分工', 'agent roles')], ['3', t('返修轮数上限', 'maximum repair rounds')]]},
      {type: 'flow', title: t('Mac 演示路径', 'Mac demo'), steps: [t('自然语言需求', 'Request'), t('生成工程', 'Generate project'), t('实际试玩', 'Playtest')]}
    ],
    'ad-review-agent': [
      {type: 'stats', items: [[t('约 20 人', '≈20'), t('团队内实际使用人数', 'internal team users')], [t('约 75%', '≈75%'), t('团队成片交付周期缩短', 'shorter team delivery cycle')]]},
      {type: 'flow', title: t('整改与制作', 'Revision and production'), steps: [t('风险定位', 'Locate risk'), t('方案确认', 'Approve edits'), t('成片制作', 'Produce video'), t('复检导出', 'Review and export')]}
    ],
    'moodisle': [
      {type: 'stats', items: [['100', t('候选素材上限', 'maximum candidate assets')], ['2', t('表情制作方式', 'sticker creation paths')]]},
      {type: 'flow', title: t('文章配图', 'Article illustration'), steps: [t('素材召回', 'Retrieve'), t('语义匹配', 'Match meaning'), t('推荐位置', 'Place'), t('人工调整', 'Adjust')]}
    ],
    'lao-b2b': [
      {type: 'flow', title: t('企业交易流程', 'Marketplace transaction'), steps: [t('企业入驻', 'Onboard'), t('商品审核', 'Approve listing'), t('商品上架', 'Publish listing'), t('采购下单', 'Place order')]}
    ],
    'zhishu-rag': [
      {type: 'stats', items: [[t('≤8 秒', '≤8 s'), t('常见问答平均响应时间', 'average response time for common queries')], ['5', t('产品模块', 'product modules')]]},
      {type: 'meters', rows: [[t('自建常见问题评测集回测通过率', 'In-house FAQ evaluation pass rate'), 80]]}
    ]
  };
  window.EXP = [
    {
      time: t('2024.08 – 至今', '2024.08 – Present'), org: company, role, city: t('北京', 'Beijing'),
      items: [
        t('负责企业 RAG 知识中台和短视频广告成片整改 Agent，从需求拆解、PRD 与原型到研发联调、测试验收。', 'Led product work on an enterprise RAG platform and an ad revision agent, from requirements and prototypes through integration and acceptance.'),
        t('搭建评测集，按版本记录失败样本，分别检查检索、生成、风险定位与音画匹配。', 'Built evaluation sets and versioned failure records to examine retrieval, generation, risk localization and audiovisual fit.')
      ]
    },
    {
      time: '2022.10 – 2024.08', org: t('北京德风新征程', 'Beijing Defeng Xinzhengcheng'),
      role: t('Java 开发工程师', 'Java Software Engineer'), city: t('北京', 'Beijing'),
      items: [
        t('在 8 人研发团队中开发老挝农产品 B2B 平台的商城分类、运营配置及订单详情，参与需求评审、接口联调与部署。', 'Built catalog categories, operator settings and order details for a Lao agricultural B2B marketplace in an eight-person team.'),
        t('优化商品列表查询，使用 Redis 缓存首页热点数据。', 'Optimized product-list queries and cached frequently accessed home-page data with Redis.')
      ]
    },
    {
      time: '2018.09 – 2022.06', org: t('广东东软学院', 'Neusoft Institute Guangdong'),
      role: t('计算机科学与技术 · 本科', 'Computer Science and Technology · Bachelor’s degree'), items: []
    }
  ];
})();
