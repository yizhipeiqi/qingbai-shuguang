/* ============================================================
   青柏蜀光 · 数据层
   种子数据 + localStorage 持久化（原型阶段无需后端）
   ============================================================ */
(function (global) {
  'use strict';

  var KEY = 'qingbai_shuguang_v1';

  /* ---------- 工具 ---------- */
  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function daysAgo(n) {
    var d = new Date(); d.setDate(d.getDate() - n);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  /* ---------- 种子数据 ---------- */
  function seed() {
    return {
      user: {
        name: '青柏志愿者', handle: '@qingbai_vol', level: '绿柏·二级', xp: 680, nextXp: 1000,
        joined: '2025-09-12', bio: '热爱古树文化，参与蜀道古柏讲解与研学活动。',
        badges: ['讲解员', '研学带队', '内容贡献者']
      },
      stats: { talks: 24, students: 860, courses: 3, posts: 12 },

      boards: [
        { id: 'notice',  name: '公告通知', icon: '📢', desc: '平台公告与重要通知', color: 'gold' },
        { id: 'protect', name: '古柏保护', icon: '🌲', desc: '保护经验、巡护记录与交流', color: 'green' },
        { id: 'study',   name: '研学交流', icon: '🎒', desc: '研学课程与活动心得', color: 'blue' },
        { id: 'dev',     name: '开源共建', icon: '💻', desc: '代码、功能建议与协作', color: 'green' },
        { id: 'idea',    name: '功能建议', icon: '💡', desc: '提出你的想法与建议', color: 'gold' },
        { id: 'free',    name: '闲聊茶座', icon: '🍵', desc: '自由交流，分享故事', color: 'brown' }
      ],

      posts: [
        { id: 'p1', board: 'notice', author: '青柏蜀光团队', avatar: '青', authorLevel: '官方', title: '【公告】数字平台原型正式上线，欢迎共建！',
          excerpt: '经过一段时间的筹备，青柏蜀光数字平台原型与大家见面了。平台包含古柏档案、语音导览、研学课程、讲解词库等模块……',
          content: '经过一段时间的筹备，青柏蜀光数字平台原型与大家见面了。\n\n平台包含古柏档案、语音导览、研学课程、讲解词库、知识库与社区论坛等模块，围绕"讲解队 · 研学课程 · 数字平台"三位一体展开。\n\n当前版本为可运行原型，所有数据保存在本地浏览器中。我们诚邀开发者、志愿者与同学们共同参与：\n\n1. 在「功能建议」板块提出你的想法\n2. 在「开源共建」板块认领开发任务\n3. 补充古柏档案、讲解词与研学内容\n\n青柏传薪火，蜀光照青春。期待与你同行！',
          tags: ['公告', '共建'], images: [], views: 326, likes: 48, liked: false, date: daysAgo(1), pinned: true },
        { id: 'p2', board: 'protect', author: '柏影守护者', avatar: '柏', authorLevel: '护柏志愿者', title: '翠云廊古柏秋季巡护记录（附照片）',
          excerpt: '本周与队友完成了翠云廊北段 12 株古柏的巡护，重点查看了树干腐朽、虫害与支撑设施情况……',
          content: '本周与队友完成了翠云廊北段 12 株古柏的巡护。\n\n重点查看内容：\n· 树干腐朽与空洞情况\n· 虫害与新梢生长\n· 支撑与围栏设施是否完好\n· 周边环境与游客踩踏情况\n\n整体状况良好，其中 2 株发现了轻微虫害，已记录并反馈给保护站。巡护数据已整理成表，欢迎有经验的朋友补充建议。',
          tags: ['巡护', '翠云廊'], images: ['green', 'brown'], views: 218, likes: 32, liked: false, date: daysAgo(2) },
        { id: 'p3', board: 'study', author: '研学小队长', avatar: '研', authorLevel: '讲解员', title: '带初中生做蜀道古柏研学的三点体会',
          excerpt: '这次带了 42 名初中生走翠云廊，发现把"树龄"讲成"时间胶囊"效果特别好，孩子们听得非常投入……',
          content: '这次带了 42 名初中生走翠云廊，有几点体会想分享：\n\n第一，把"树龄"讲成"时间胶囊"效果特别好。孩子们对数字没感觉，但对"这棵树在你爷爷出生前就站在这里了"很有感觉。\n\n第二，让他们自己找"最像三国人物的树"，主动性立刻就上来了。\n\n第三，末尾留 10 分钟让他们写一句给古柏的话，收尾特别打动人。\n\n下次准备试试分组任务卡，欢迎大家提建议。',
          tags: ['研学', '经验'], images: ['gold'], views: 186, likes: 27, liked: true, date: daysAgo(3) },
        { id: 'p4', board: 'dev', author: '开源小柏', avatar: '开', authorLevel: '开发者', title: '认领任务：语音导览模块想加"连续播放"功能',
          excerpt: '目前的语音导览是一条一条播放，研学带队时不太方便。想做一个连续播放列表，有同学一起做吗？',
          content: '目前的语音导览是一条一条播放，研学带队时不太方便。\n\n想做一个连续播放列表：\n· 点击"播放全部"后依次播放\n· 支持暂停、跳过\n· 显示当前进度\n\n前端逻辑我这边可以先写，需要一位同学帮忙整理导览词的分段数据。有兴趣的请在楼下留言认领～',
          tags: ['开发', '语音导览'], images: [], views: 142, likes: 19, liked: false, date: daysAgo(4) },
        { id: 'p5', board: 'idea', author: '一棵小树', avatar: '树', authorLevel: '新成员', title: '建议：增加古柏"身份证卡片"可分享到朋友圈',
          excerpt: '如果能把古柏档案生成一张漂亮的图片卡片，扫码就能看详情，会不会更利于传播？',
          content: '建议增加"古柏身份证卡片"功能：\n\n· 自动生成一张竖版图片\n· 包含古柏名称、树龄、位置与一句介绍\n· 带二维码，扫码直达数字档案\n· 一键保存，方便分享到朋友圈\n\n这样每次研学和活动后，同学们都可以把喜欢的古柏"带回家"，也算是一种传播。',
          tags: ['建议', '分享'], images: [], views: 264, likes: 41, liked: false, date: daysAgo(5) },
        { id: 'p6', board: 'free', author: '蜀道清风', avatar: '蜀', authorLevel: '志愿者', title: '今天在剑阁看到了最美的晨光穿过古柏',
          excerpt: '清晨六点的翠云廊，雾气还没散，阳光一束束穿过树干，真的像走进了千年时光。',
          content: '清晨六点的翠云廊，雾气还没散，阳光一束束穿过树干，真的像走进了千年时光。\n\n拍了几张照片，光线不太好但氛围很足。每次来都有新的感受，这大概就是古柏的魅力吧。',
          tags: ['随手拍', '翠云廊'], images: ['gold', 'green', 'brown'], views: 132, likes: 23, liked: false, date: daysAgo(6) },
        { id: 'p7', board: 'protect', author: '古树医生', avatar: '医', authorLevel: '专家志愿者', title: '古柏树干空洞修复的常见误区',
          excerpt: '很多人以为把空洞填水泥就好，其实这会阻碍树干呼吸、积水后反而加速腐朽……',
          content: '很多人以为把古柏树干空洞用水泥填平就好，其实这是常见误区。\n\n· 水泥不透气，内部积水会加速腐朽\n· 填充前应清腐、消毒、干燥\n· 大面积空洞建议用支撑而非填充\n· 任何处理都应由专业机构评估实施\n\n保护古树，科学第一。欢迎有实际经验的朋友补充案例。',
          tags: ['保护', '科普'], images: [], views: 301, likes: 56, liked: false, date: daysAgo(8) }
      ],

      comments: [
        { id: 'c1', postId: 'p1', author: '一棵小树', avatar: '树', text: '终于上线啦！我先来占个楼 🙌', date: daysAgo(1), likes: 8, replies: [
          { author: '青柏蜀光团队', avatar: '青', text: '欢迎！期待你的建议～', date: daysAgo(1) }
        ]},
        { id: 'c2', postId: 'p1', author: '开源小柏', avatar: '开', text: '代码已经 fork 了，准备先看看数据层的结构。', date: daysAgo(1), likes: 5, replies: [] },
        { id: 'c3', postId: 'p2', author: '古树医生', avatar: '医', text: '巡护记录很规范！虫害那两株建议拍照建档，方便后续追踪。', date: daysAgo(2), likes: 12, replies: [
          { author: '柏影守护者', avatar: '柏', text: '好的，下次巡护补上，谢谢老师！', date: daysAgo(2) }
        ]},
        { id: 'c4', postId: 'p3', author: '蜀道清风', avatar: '蜀', text: '"时间胶囊"这个讲法太妙了，下次研学我也试试。', date: daysAgo(3), likes: 9, replies: [] },
        { id: 'c5', postId: 'p5', author: '青柏蜀光团队', avatar: '青', text: '这个建议很棒！已经记到需求池，欢迎一起完善设计方案。', date: daysAgo(5), likes: 14, replies: [] }
      ],

      repositories: [
        { name: 'qingbai-platform', desc: '青柏蜀光数字平台主仓库，包含 Web 主站与小程序前端', lang: 'JavaScript', langColor: '#f1e05a', stars: 128, forks: 34, prs: 7, updated: '今天' },
        { name: 'cypress-archive-data', desc: '蜀道古柏档案开放数据集，含树龄、位置、保护状态等字段', lang: 'JSON', langColor: '#292929', stars: 86, forks: 22, prs: 3, updated: '2 天前' },
        { name: 'guide-scripts-cn', desc: '古柏讲解词库，适配不同年龄段与讲解场景', lang: 'Markdown', langColor: '#083fa1', stars: 64, forks: 18, prs: 5, updated: '3 天前' },
        { name: 'study-course-kit', desc: '研学课程工具包：任务卡、课件模板、活动方案', lang: 'HTML', langColor: '#e34c26', stars: 47, forks: 12, prs: 2, updated: '上周' }
      ],

      contributors: [
        { name: '青柏蜀光团队', handle: 'team', color: 'green', items: 128, role: '核心维护' },
        { name: '开源小柏', handle: 'devbai', color: 'gold', items: 46, role: '前端开发' },
        { name: '古树医生', handle: 'tree-doc', color: 'brown', items: 33, role: '内容审校' },
        { name: '研学小队长', handle: 'study-lead', color: 'blue', items: 28, role: '课程设计' },
        { name: '柏影守护者', handle: 'guard', color: 'green', items: 19, role: '数据整理' }
      ],

      cypresses: [
        { id: 'cy1', name: '皇柏', code: 'QBSG-001', age: '约 2300 年', cat: '秦汉古柏', loc: '四川 · 剑阁翠云廊', height: '21 米', girth: '6.2 米', status: '一级保护',
          desc: '相传为秦始皇统一蜀道时所植，是翠云廊现存最古老的古柏之一，被尊为"皇柏"。树干苍劲，树冠如盖。',
          tags: ['秦汉', '一级保护', '明星树'], tone: 'green', label: '皇 柏' },
        { id: 'cy2', name: '张飞柏', code: 'QBSG-002', age: '约 1800 年', cat: '三国古柏', loc: '四川 · 剑阁翠云廊', height: '18 米', girth: '4.8 米', status: '一级保护',
          desc: '相传三国时期张飞镇守阆中，率军民沿蜀道植柏，后人将该段古柏称为"张飞柏"，与三国文化紧密相连。',
          tags: ['三国', '一级保护', '文化'], tone: 'brown', label: '张飞柏' },
        { id: 'cy3', name: '阿斗柏', code: 'QBSG-003', age: '约 1700 年', cat: '三国古柏', loc: '四川 · 剑阁翠云廊', height: '16 米', girth: '4.1 米', status: '二级保护',
          desc: '树形奇特，主干倾斜后又昂首向上，民间附会为蜀后主刘禅的故事，趣味性强，是研学讲解的热门点位。',
          tags: ['三国', '趣味', '研学点'], tone: 'gold', label: '阿斗柏' },
        { id: 'cy4', name: '翠云廊古柏群', code: 'QBSG-004', age: '200—2300 年', cat: '古柏群', loc: '四川 · 剑阁县', height: '—', girth: '—', status: '一级保护',
          desc: '翠云廊现存古柏万余株，绵延百余公里，是世界上保存最完整、规模最大的古代驿道柏树群落，被誉为"蜀道灵魂"。',
          tags: ['古柏群', '世界级', '蜀道'], tone: 'green', label: '翠云廊' },
        { id: 'cy5', name: '剑门古柏', code: 'QBSG-005', age: '约 1500 年', cat: '明清古柏', loc: '四川 · 剑门关', height: '19 米', girth: '3.9 米', status: '二级保护',
          desc: '生长于剑门关隘口附近，与险峻山势相映成趣，是蜀道"一夫当关，万夫莫开"意境的重要组成部分。',
          tags: ['剑门关', '二级保护'], tone: 'blue', label: '剑门柏' },
        { id: 'cy6', name: '文昌古柏', code: 'QBSG-006', age: '约 1200 年', cat: '明清古柏', loc: '四川 · 梓潼七曲山', height: '17 米', girth: '3.5 米', status: '三级保护',
          desc: '七曲山文昌文化景区内古柏参天，与文昌帝君信仰相伴千年，是"古柏 + 文昌文化"融合的典型代表。',
          tags: ['文昌文化', '三级保护'], tone: 'brown', label: '文昌柏' }
      ],

      audioGuides: [
        { id: 'a1', title: '001 · 皇柏：两千三百年的守望', duration: '03:24', script: '你眼前这株古柏，已经在蜀道边站了两千三百年……' },
        { id: 'a2', title: '002 · 张飞柏与三国蜀道', duration: '03:58', script: '相传一千八百年前，张飞率军民沿路植柏……' },
        { id: 'a3', title: '003 · 阿斗柏的传说', duration: '02:46', script: '这棵树为什么叫阿斗柏？故事要从三国说起……' },
        { id: 'a4', title: '004 · 翠云廊：世界级的古柏长廊', duration: '04:12', script: '绵延百余公里，万余株古柏，这里被称为蜀道的灵魂……' },
        { id: 'a5', title: '005 · 如何科学保护一棵古柏', duration: '03:05', script: '保护古树，首先要做的是不打扰……' }
      ],

      knowledge: [
        { id: 'k1', cat: '基础认知', icon: '🌳', title: '什么是古树名木？', summary: '树龄在百年以上的树木称为古树，具有重要历史、文化、科研价值的称为名木。我国对古树名木实行分级保护。' },
        { id: 'k2', cat: '基础认知', icon: '📜', title: '翠云廊为何被称为"蜀道灵魂"？', summary: '翠云廊是全球保存最完整的古代驿道柏树群落，历代均有植柏、护柏的传统，形成了"十里不同风，百里不同柏"的景观。' },
        { id: 'k3', cat: '保护技术', icon: '🩺', title: '古柏常见病虫害及防治', summary: '包括天牛、白蚁、腐烂病等，防治原则是"预防为主、综合防治"，任何用药需由专业人员评估。' },
        { id: 'k4', cat: '保护技术', icon: '🧱', title: '树干空洞怎么处理才科学？', summary: '先清腐消毒，再根据情况选择支撑或透气填充，切忌直接用水泥封堵。' },
        { id: 'k5', cat: '文化历史', icon: '⚔️', title: '蜀道与三国文化', summary: '蜀道是连接关中与蜀地的重要通道，沿线古柏与三国故事相互交织，形成了独特的文化景观。' },
        { id: 'k6', cat: '文化历史', icon: '🪶', title: '历代护柏传统', summary: '自秦汉以来，官方与民间都有植柏护柏的传统，现存多通古代护柏碑刻，体现了中国人尊重自然的文化基因。' },
        { id: 'k7', cat: '研学方法', icon: '🎒', title: '如何设计一次古柏研学？', summary: '建议包含：前置知识、现场观察任务、讲解互动、记录与创作、后续延伸五个环节。' },
        { id: 'k8', cat: '研学方法', icon: '📝', title: '讲解词创作的基本结构', summary: '一个吸引人的讲解通常包含：悬念开场、事实讲述、故事演绎、价值升华、互动提问。' }
      ],

      scripts: [
        { id: 's1', title: '皇柏 · 小学生版（3 分钟）', audience: '小学 4—6 年级', duration: '约 3 分钟',
          text: '同学们，请看眼前这棵大树。它比我们的爷爷的爷爷还要老得多——它已经在这里站了两千三百年。\n\n两千三百年前，秦始皇刚刚统一天下，人们在这条蜀道上种下了它。它见过士兵走过，见过商队走过，也见过像我们一样的小朋友走过。\n\n我们把手轻轻放在树干上（注意不要用力哦），你能感觉到什么？那是时间在慢慢流动。\n\n所以，我们今天不是来看一棵普通的树，我们是来见一位活着的"老朋友"。' },
        { id: 's2', title: '张飞柏 · 初中生版（5 分钟）', audience: '初中 1—3 年级', duration: '约 5 分钟',
          text: '大家知道"张飞"吗？对，就是《三国演义》里那位勇猛的将军。\n\n相传一千八百年前，张飞镇守阆中，带领军民沿着这条蜀道种下了大量柏树。为什么要种树？一方面是为行路人遮阴，另一方面，也是为了标记道路。\n\n当我们走在翠云廊下，其实走在一条"有生命的路标"中间。每一棵古柏，都是千年前人们留下的善意。\n\n想一想：如果你要给一千年后的人留下点什么，你会留下什么？' },
        { id: 's3', title: '翠云廊 · 通用版（8 分钟）', audience: '全年龄段', duration: '约 8 分钟',
          text: '翠云廊，世界上保存最完整的古代驿道柏树群落。绵延百余公里，现存古柏万余株。\n\n"廊"是长廊的意思。古人行路，十里一亭，三十里一驿，柏树夹道，绿荫如盖。雨天不淋，晴天不晒，这是古人给后来者留下的温柔。\n\n千百年来，一代又一代人在这里植柏、护柏。树会老，但护树的心一代代传了下来。\n\n今天，接力棒交到了我们手里。' },
        { id: 's4', title: '古柏保护 · 科普版（4 分钟）', audience: '志愿者培训', duration: '约 4 分钟',
          text: '保护古柏，第一步是"不打扰"：不攀爬、不刻画、不摇拽枝条、不在树根附近踩踏。\n\n第二步是"会观察"：看树干有没有新增裂缝，看树冠有没有枯枝，看根部有没有积水。发现问题，及时记录上报。\n\n记住：真正的保护不是把树"包起来"，而是让它继续自然地活着。' }
      ],

      courses: [
        { id: 'cr1', title: '一棵树的中国史', subtitle: '蜀道古柏主题研学课程', grade: '小学 4—6 年级', lessons: 4, duration: '半天', tone: 'green', label: '研 学',
          desc: '以皇柏为切入点，通过时间线、任务卡与角色扮演，引导学生理解古柏与中华文明的关系。', outline: ['导入：和时间做朋友', '观察：给古柏做体检', '故事：蜀道上的 travelers', '创作：写给古柏的一封信'] },
        { id: 'cr2', title: '三国寻柏记', subtitle: '历史文化主题研学', grade: '初中 1—3 年级', lessons: 5, duration: '1 天', tone: 'brown', label: '三 国',
          desc: '沿着张飞柏、阿斗柏等点位，串联三国历史与蜀道文化，训练史料观察与叙事表达能力。', outline: ['三国时间线速览', '张飞柏实地讲解', '分组任务：寻找三国元素', '辩论：英雄与大树', '成果展示'] },
        { id: 'cr3', title: '小小护柏员', subtitle: '古树保护实践课程', grade: '小学 3—5 年级', lessons: 3, duration: '半天', tone: 'blue', label: '保 护',
          desc: '学习古树保护 basics，完成一次模拟巡护，建立"保护从身边做起"的意识。', outline: ['认识古树名木', '巡护工具与记录方法', '模拟巡护任务'] },
        { id: 'cr4', title: '讲解员训练营', subtitle: '青少年讲解队培训', grade: '初高中 / 志愿者', lessons: 6, duration: '2 周', tone: 'gold', label: '讲 解',
          desc: '从讲解词创作到现场表达，培养能够独立带团的青少年古柏讲解员。', outline: ['讲解的意义', '讲解词结构', '声音与体态', '互动技巧', '应急处理', '实战考核'] }
      ],

      activities: [
        { id: 'ac1', date: '2026-10-18', title: '秋季翠云廊巡护行动', desc: '24 名志愿者完成 12 株古柏巡护，记录树干与周边环境状况。', team: '护柏小队', members: 24 },
        { id: 'ac2', date: '2026-09-27', title: '「一棵树的中国史」研学营', desc: '来自 3 所小学的 86 名学生参与，完成观察记录与创作。', team: '研学讲解队', members: 86 },
        { id: 'ac3', date: '2026-08-12', title: '讲解员训练营第二期结营', desc: '18 名青少年通过考核，成为正式古柏讲解员。', team: '讲解队', members: 18 },
        { id: 'ac4', date: '2026-07-05', title: '古柏保护交流沙龙', desc: '与外省护树团队线上交流，分享巡护与公众参与经验。', team: '平台社区', members: 32 }
      ],

      plans: [
        { id: 'pl1', title: '完成翠云廊秋季巡护报告', desc: '整理 12 株古柏的巡护记录，形成图文报告并发布到论坛。', due: daysAgo(-5), progress: 60, tag: '护柏', tagColor: 'green' },
        { id: 'pl2', title: '开发语音导览连续播放功能', desc: '与开源小柏协作，完成前端逻辑与导览词分段数据。', due: daysAgo(-12), progress: 30, tag: '开发', tagColor: 'blue' },
        { id: 'pl3', title: '准备初中生研学讲解稿', desc: '基于「三国寻柏记」课程，撰写 5 个点位的讲解词。', due: daysAgo(-20), progress: 15, tag: '研学', tagColor: 'gold' }
      ],

      tasks: [
        { id: 't1', title: '整理皇柏巡护照片', done: true, due: daysAgo(-1), tag: '护柏' },
        { id: 't2', title: '回复论坛「功能建议」中的新留言', done: false, due: daysAgo(0), tag: '社区' },
        { id: 't3', title: '校对讲解词库「小学生版」', done: false, due: daysAgo(-2), tag: '讲解' },
        { id: 't4', title: '下载并阅读古柏保护技术规范', done: false, due: daysAgo(-4), tag: '学习' },
        { id: 't5', title: '提交开源共建 PR', done: true, due: daysAgo(-3), tag: '开发' }
      ],

      favorites: ['cy1', 'cy4', 's3', 'cr2']
    };
  }

  /* ---------- 存储封装 ---------- */
  var state = null;

  function load() {
    if (state) return state;
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        state = JSON.parse(raw);
        // 兼容新增字段
        var s = seed();
        Object.keys(s).forEach(function (k) { if (!(k in state)) state[k] = s[k]; });
      } else {
        state = seed();
        save();
      }
    } catch (e) {
      state = seed();
    }
    return state;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  var DB = {
    get: function (key) { return load()[key]; },
    all: function () { return load(); },
    set: function (key, val) { load()[key] = val; save(); },
    push: function (key, item) { load()[key].unshift(item); save(); return item; },
    update: function (key, id, patch) {
      var list = load()[key];
      var item = list.find(function (x) { return x.id === id; });
      if (item) { Object.assign(item, patch); save(); }
      return item;
    },
    remove: function (key, id) {
      var list = load()[key];
      var i = list.findIndex(function (x) { return x.id === id; });
      if (i >= 0) { list.splice(i, 1); save(); }
    },
    reset: function () { state = seed(); save(); },
    uid: uid,
    today: function () { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()); }
  };

  global.QBSG = global.QBSG || {};
  global.QBSG.DB = DB;
  global.QBSG.uid = uid;
  global.QBSG.daysAgo = daysAgo;
})(window);
