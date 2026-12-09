// 青柏蜀光 · 小程序全局逻辑
const SEED_KEY = 'qbsg_seed_v1';

App({
    globalData: {
        appName: '青柏蜀光',
        user: null,
    },

    onLaunch() {
        this.ensureSeed();
        const user = wx.getStorageSync('qbsg_user');
        this.globalData.user = user || {
            name: '青柏志愿者',
            bio: '热爱古树文化，参与蜀道古柏讲解与研学活动。',
            level: '绿柏·二级',
            xp: 680,
            joined: '2025-09-12',
        };
        if (!user) wx.setStorageSync('qbsg_user', this.globalData.user);
    },

    // 首次启动时写入演示种子数据（与 Web 主站数据结构一致）
    ensureSeed() {
        const exist = wx.getStorageSync(SEED_KEY);
        if (exist) {
            if (!exist.activities || !exist.activities.length) {
                exist.activities = [
                    { id: 'ac1', date: '2026-10-18', title: '秋季翠云廊巡护行动', desc: '24 名志愿者完成 12 株古柏巡护，记录树干与周边环境。', team: '护柏小队', members: 24 },
                    { id: 'ac2', date: '2026-09-27', title: '「一棵树的中国史」研学营', desc: '3 所小学 86 名学生参与，完成观察记录与创作。', team: '研学讲解队', members: 86 },
                    { id: 'ac3', date: '2026-08-12', title: '讲解员训练营第二期结营', desc: '18 名青少年通过考核，成为正式古柏讲解员。', team: '讲解队', members: 18 }
                ];
                wx.setStorageSync(SEED_KEY, exist);
            }
            return;
        }
        const seed = {
            user: { name: '青柏志愿者', bio: '热爱古树文化，参与蜀道古柏讲解与研学活动。', level: '绿柏·二级', xp: 680, joined: '2025-09-12' },
            stats: { talks: 24, students: 860, courses: 3 },
            cypresses: [
                { id: 'cy1', name: '皇柏', code: 'QBSG-001', age: '约 2300 年', cat: '秦汉古柏', loc: '四川 · 剑阁翠云廊', height: '21 米', girth: '6.2 米', status: '一级保护', tone: 'green', label: '皇 柏', desc: '相传为秦始皇统一蜀道时所植，是翠云廊现存最古老的古柏之一，被尊为"皇柏"。树干苍劲，树冠如盖。', tags: ['秦汉', '一级保护', '明星树'] },
                { id: 'cy2', name: '张飞柏', code: 'QBSG-002', age: '约 1800 年', cat: '三国古柏', loc: '四川 · 剑阁翠云廊', height: '18 米', girth: '4.8 米', status: '一级保护', tone: 'brown', label: '张飞柏', desc: '相传三国时期张飞镇守阆中，率军民沿蜀道植柏，后人将该段古柏称为"张飞柏"，与三国文化紧密相连。', tags: ['三国', '一级保护', '文化'] },
                { id: 'cy3', name: '阿斗柏', code: 'QBSG-003', age: '约 1700 年', cat: '三国古柏', loc: '四川 · 剑阁翠云廊', height: '16 米', girth: '4.1 米', status: '二级保护', tone: 'gold', label: '阿斗柏', desc: '树形奇特，主干倾斜后又昂首向上，民间附会为蜀后主刘禅的故事，趣味性强，是研学讲解的热门点位。', tags: ['三国', '趣味', '研学点'] },
                { id: 'cy4', name: '翠云廊古柏群', code: 'QBSG-004', age: '200—2300 年', cat: '古柏群', loc: '四川 · 剑阁县', height: '—', girth: '—', status: '一级保护', tone: 'green', label: '翠云廊', desc: '翠云廊现存古柏万余株，绵延百余公里，是世界上保存最完整、规模最大的古代驿道柏树群落，被誉为"蜀道灵魂"。', tags: ['古柏群', '世界级', '蜀道'] },
                { id: 'cy5', name: '剑门古柏', code: 'QBSG-005', age: '约 1500 年', cat: '明清古柏', loc: '四川 · 剑门关', height: '19 米', girth: '3.9 米', status: '二级保护', tone: 'blue', label: '剑门柏', desc: '生长于剑门关隘口附近，与险峻山势相映成趣，是蜀道"一夫当关，万夫莫开"意境的重要组成部分。', tags: ['剑门关', '二级保护'] },
                { id: 'cy6', name: '文昌古柏', code: 'QBSG-006', age: '约 1200 年', cat: '明清古柏', loc: '四川 · 梓潼七曲山', height: '17 米', girth: '3.5 米', status: '三级保护', tone: 'brown', label: '文昌柏', desc: '七曲山文昌文化景区内古柏参天，与文昌帝君信仰相伴千年，是"古柏 + 文昌文化"融合的典型代表。', tags: ['文昌文化', '三级保护'] },
            ],
            boards: [
                { id: 'notice', name: '公告通知', icon: '📢' },
                { id: 'protect', name: '古柏保护', icon: '🌲' },
                { id: 'study', name: '研学交流', icon: '🎒' },
                { id: 'dev', name: '开源共建', icon: '💻' },
                { id: 'idea', name: '功能建议', icon: '💡' },
                { id: 'free', name: '闲聊茶座', icon: '🍵' },
            ],
            posts: [
                { id: 'p1', board: 'notice', author: '青柏蜀光团队', title: '【公告】数字平台小程序正式上线，欢迎共建！', excerpt: '青柏蜀光小程序与 Web 主站同步上线，包含古柏档案、论坛、研学课程等模块，欢迎体验与反馈。', content: '青柏蜀光小程序与 Web 主站同步上线啦！\n\n小程序包含：古柏档案、文化介绍、语音导览、研学课程，以及社区论坛。\n\n欢迎大家体验，并在论坛提出宝贵建议。\n\n青柏传薪火，蜀光照青春！', views: 268, likes: 42, liked: false, date: '2026-11-28', pinned: true, comments: 8 },
                { id: 'p2', board: 'protect', author: '柏影守护者', title: '翠云廊古柏秋季巡护记录（附照片）', excerpt: '本周与队友完成了翠云廊北段 12 株古柏的巡护，重点查看了树干腐朽、虫害与支撑设施情况。', content: '本周与队友完成了翠云廊北段 12 株古柏的巡护。\n\n重点查看内容：\n· 树干腐朽与空洞情况\n· 虫害与新梢生长\n· 支撑与围栏设施是否完好\n\n整体状况良好，其中 2 株发现了轻微虫害，已记录并反馈给保护站。', views: 186, likes: 28, liked: false, date: '2026-11-26', comments: 5 },
                { id: 'p3', board: 'study', author: '研学小队长', title: '带初中生做蜀道古柏研学的三点体会', excerpt: '把"树龄"讲成"时间胶囊"效果特别好，孩子们听得非常投入。', content: '这次带了 42 名初中生走翠云廊，有几点体会想分享：\n\n第一，把"树龄"讲成"时间胶囊"效果特别好。\n第二，让他们自己找"最像三国人物的树"，主动性立刻就上来了。\n第三，末尾留 10 分钟让他们写一句给古柏的话，收尾特别打动人。', views: 152, likes: 21, liked: true, date: '2026-11-25', comments: 3 },
                { id: 'p4', board: 'dev', author: '开源小柏', title: '认领任务：语音导览想加"连续播放"功能', excerpt: '目前的语音导览是一条一条播放，研学带队时不太方便。想做一个连续播放列表，有同学一起做吗？', content: '目前的语音导览是一条一条播放，研学带队时不太方便。\n\n想做一个连续播放列表：\n· 点击"播放全部"后依次播放\n· 支持暂停、跳过\n· 显示当前进度\n\n有兴趣的请在楼下留言认领～', views: 128, likes: 16, liked: false, date: '2026-11-24', comments: 4 },
                { id: 'p5', board: 'idea', author: '一棵小树', title: '建议：增加古柏"身份证卡片"可分享', excerpt: '如果能把古柏档案生成一张漂亮的图片卡片，扫码就能看详情，会不会更利于传播？', content: '建议增加"古柏身份证卡片"功能：\n\n· 自动生成一张竖版图片\n· 包含古柏名称、树龄、位置与一句介绍\n· 带二维码，扫码直达数字档案\n\n这样每次研学和活动后，同学们都可以把喜欢的古柏"带回家"。', views: 231, likes: 37, liked: false, date: '2026-11-23', comments: 6 },
            ],
            activities: [
                { id: 'ac1', date: '2026-10-18', title: '秋季翠云廊巡护行动', desc: '24 名志愿者完成 12 株古柏巡护，记录树干与周边环境。', team: '护柏小队', members: 24 },
                { id: 'ac2', date: '2026-09-27', title: '「一棵树的中国史」研学营', desc: '3 所小学 86 名学生参与，完成观察记录与创作。', team: '研学讲解队', members: 86 },
                { id: 'ac3', date: '2026-08-12', title: '讲解员训练营第二期结营', desc: '18 名青少年通过考核，成为正式古柏讲解员。', team: '讲解队', members: 18 }
            ],
            favorites: ['cy1', 'cy4'],
        };
        wx.setStorageSync(SEED_KEY, seed);
    },

    getSeed() {
        return wx.getStorageSync(SEED_KEY) || {};
    },

    saveSeed(seed) {
        wx.setStorageSync(SEED_KEY, seed);
    },
});
