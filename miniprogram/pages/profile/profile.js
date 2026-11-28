// 青柏蜀光 · 个人中心（基于 profile 骨架定制）
const app = getApp();

Page({
    data: {
        user: { name: '', level: '', bio: '', xp: 0 },
        displayNickname: '青柏志愿者',
        displayIntro: '这个人很低调，还没有留下简介',
        avatarText: '青',
        stats: { talks: 24, students: 860 },
        myPosts: 0,
        favCount: 0,
        xpPercent: 0,
        menuGroups: [
            {
                key: 'content', title: '我的内容',
                items: [
                    { key: 'favorites', icon: '🔖', text: '我的收藏', path: '' },
                    { key: 'posts', icon: '📝', text: '我的发布', path: '' },
                    { key: 'plans', icon: '📋', text: '计划与任务', path: '' },
                ],
            },
            {
                key: 'explore', title: '探索与共建',
                items: [
                    { key: 'cypress', icon: '🌲', text: '古柏数字平台', path: '/pages/cypress/cypress' },
                    { key: 'forum', icon: '💬', text: '社区论坛', path: '/pages/forum/forum' },
                    { key: 'idea', icon: '💡', text: '功能建议', path: '' },
                ],
            },
        ],
    },

    onShow() {
        this.loadProfile();
    },

    loadProfile() {
        const seed = app.getSeed();
        const user = app.globalData.user || seed.user || {};
        const nickname = typeof user.name === 'string' ? user.name.trim() : '';
        const intro = typeof user.bio === 'string' ? user.bio.trim() : '';
        const chars = Array.from(nickname);
        const posts = (seed.posts || []).filter(p => p.author === nickname).length;
        const favs = seed.favorites || [];
        this.setData({
            user,
            displayNickname: nickname === '' ? '未设置昵称' : nickname,
            displayIntro: intro === '' ? '这个人很低调，还没有留下简介' : intro,
            avatarText: chars.length > 0 ? chars[0] : '?',
            stats: seed.stats || { talks: 24, students: 860 },
            myPosts: posts,
            favCount: favs.length,
            xpPercent: Math.min(100, Math.round((user.xp || 0) / 1000 * 100)),
        });
    },

    handleMenuTap(event) {
        const dataset = event && event.currentTarget ? event.currentTarget.dataset : null;
        const key = dataset ? dataset.key : '';
        const path = dataset ? dataset.path : '';

        if (key === 'favorites') {
            wx.showToast({ title: '收藏 ' + this.data.favCount + ' 条，详见古柏页', icon: 'none' });
            return;
        }
        if (key === 'posts') {
            wx.showToast({ title: '已发布 ' + this.data.myPosts + ' 篇帖子', icon: 'none' });
            return;
        }
        if (key === 'idea') {
            wx.switchTab({ url: '/pages/forum/forum' });
            return;
        }
        if (!path) {
            wx.showToast({ title: '该功能暂未接入，详见 Web 主站', icon: 'none' });
            return;
        }
        wx.switchTab({
            url: path,
            fail: () => wx.showToast({ title: '页面暂未开放', icon: 'none' }),
        });
    },
});
