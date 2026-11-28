// 青柏蜀光 · 古柏档案详情
const app = getApp();

Page({
    data: {
        cypress: null,
        faved: false,
    },

    onLoad(options) {
        const seed = app.getSeed();
        const c = (seed.cypresses || []).find(x => x.id === options.id);
        if (c) {
            wx.setNavigationBarTitle({ title: c.name + ' · 古柏档案' });
        }
        this.setData({
            cypress: c || null,
            faved: (seed.favorites || []).indexOf(options.id) >= 0,
        });
        this.cypressId = options.id;
    },

    toggleFav() {
        const seed = app.getSeed();
        const favs = seed.favorites || [];
        const i = favs.indexOf(this.cypressId);
        let faved;
        if (i >= 0) { favs.splice(i, 1); faved = false; }
        else { favs.push(this.cypressId); faved = true; }
        seed.favorites = favs;
        app.saveSeed(seed);
        this.setData({ faved });
        wx.showToast({ title: faved ? '已收藏' : '已取消收藏', icon: 'none' });
    },

    playGuide() {
        wx.showToast({ title: '模拟播放语音讲解', icon: 'none' });
    },

    goForum() {
        wx.switchTab({ url: '/pages/forum/forum' });
    },
});
