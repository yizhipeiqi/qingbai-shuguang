// 青柏蜀光 · 首页
const app = getApp();

Page({
    data: {
        stats: { talks: 24, students: 860, courses: 3 },
        modules: [
            { key: 'cypress', icon: '🌲', tone: 'green', name: '古柏数字平台', desc: '档案、文化、语音导览、知识库与研学课程', link: '开始探索' },
            { key: 'forum', icon: '💬', tone: 'gold', name: '社区论坛', desc: '浏览发帖、图文分享、评论回复点赞', link: '进入社区' },
            { key: 'profile', icon: '📋', tone: 'blue', name: '个人工作台', desc: '计划管理、任务管理、收藏与贡献记录', link: '我的工作台' },
            { key: 'cypress', icon: '🎓', tone: 'brown', name: '研学与讲解', desc: '研学课程、讲解词库、团队活动档案', link: '查看课程' },
        ],
        featured: [],
        posts: [],
    },

    onShow() {
        const seed = app.getSeed();
        this.setData({
            stats: seed.stats || this.data.stats,
            featured: (seed.cypresses || []).slice(0, 4),
            posts: (seed.posts || []).slice(0, 4),
        });
    },

    goTab(e) {
        const key = e.currentTarget.dataset.key;
        wx.switchTab({ url: '/pages/' + key + '/' + key });
    },

    goForum() {
        wx.switchTab({ url: '/pages/forum/forum' });
    },

    goCypressDetail(e) {
        wx.navigateTo({ url: '/pages/cypress-detail/cypress-detail?id=' + e.currentTarget.dataset.id });
    },

    goPostDetail(e) {
        wx.navigateTo({ url: '/pages/post-detail/post-detail?id=' + e.currentTarget.dataset.id });
    },
});
