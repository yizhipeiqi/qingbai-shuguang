// 青柏蜀光 · 首页
const app = getApp();

Page({
    data: {
        stats: { talks: 24, students: 860, courses: 3, community: 190 },
        // 顶部文字导航（网页式）
        navItems: [
            { key: 'home', name: '首页' },
            { key: 'cypress', name: '古柏平台' },
            { key: 'forum', name: '社区论坛' },
            { key: 'opensource', name: '开源共建' },
            { key: 'profile', name: '我的' },
        ],
        navActive: 'home',
        // 四大板块：img 留空时用渐变占位，后期填入图片地址即可显示真实图片
        modules: [
            { key: 'cypress', icon: '🌲', tone: 'green', name: '古柏数字平台', desc: '档案、文化、语音导览、知识库与研学课程', link: '开始探索', img: '' },
            { key: 'forum', icon: '💬', tone: 'gold', name: '社区论坛', desc: '浏览发帖、图文分享、评论回复与点赞互动', link: '进入社区', img: '' },
            { key: 'opensource', icon: '💻', tone: 'blue', name: '开源共建', desc: '代码公开透明，欢迎开发者共同开发完善', link: '查看项目', img: '' },
            { key: 'profile', icon: '📋', tone: 'brown', name: '个人工作台', desc: '计划管理、任务管理、收藏与贡献记录', link: '我的入口', img: '' },
        ],
        // 首页没有的子模块入口（跳转到古柏页对应位置）
        moreItems: [
            { key: 'audio', icon: '🎧', name: '语音导览', desc: '边走边听' },
            { key: 'courses', icon: '🎒', name: '研学课程', desc: '行走的思政课' },
            { key: 'knowledge', icon: '📚', name: '古柏知识库', desc: '保护知识速查' },
            { key: 'scripts', icon: '✍️', name: '讲解词库', desc: '讲解员参考' },
            { key: 'team', icon: '👥', name: '团队档案', desc: '活动与足迹' },
            { key: 'culture', icon: '📜', name: '文化长廊', desc: '蜀道千年文脉' },
        ],
        featured: [],
        posts: [],
        activities: [],
    },

    onShow() {
        const seed = app.getSeed();
        const posts = seed.posts || [];
        const st = seed.stats || {};
        this.setData({
            stats: {
                talks: st.talks || 24,
                students: st.students || 860,
                courses: st.courses || 3,
                community: posts.length + 186,
            },
            featured: (seed.cypresses || []).slice(0, 4),
            posts: posts.slice(0, 4),
            activities: (seed.activities || []).slice(0, 3),
        });
    },

    // 顶部文字导航
    onNav(e) {
        const key = e.currentTarget.dataset.key;
        const map = {
            home: '/pages/index/index',
            cypress: '/pages/cypress/cypress',
            forum: '/pages/forum/forum',
            profile: '/pages/profile/profile',
        };
        this.setData({ navActive: key });
        if (key === 'opensource') {
            wx.navigateTo({ url: '/pages/opensource/opensource' });
            return;
        }
        wx.switchTab({ url: map[key] });
    },

    goTab(e) {
        const key = e.currentTarget.dataset.key;
        if (key === 'opensource') {
            wx.navigateTo({ url: '/pages/opensource/opensource' });
            return;
        }
        wx.switchTab({ url: '/pages/' + key + '/' + key });
    },

    // 首页没有的子模块：带参数跳到古柏页并定位
    goMore(e) {
        const key = e.currentTarget.dataset.key;
        app.globalData.cypressFocus = key;
        wx.switchTab({ url: '/pages/cypress/cypress' });
    },

    goForum() {
        wx.switchTab({ url: '/pages/forum/forum' });
    },

    goCypress() {
        wx.switchTab({ url: '/pages/cypress/cypress' });
    },

    goCypressDetail(e) {
        wx.navigateTo({ url: '/pages/cypress-detail/cypress-detail?id=' + e.currentTarget.dataset.id });
    },

    goPostDetail(e) {
        wx.navigateTo({ url: '/pages/post-detail/post-detail?id=' + e.currentTarget.dataset.id });
    },
});
