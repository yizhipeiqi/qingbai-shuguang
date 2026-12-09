// 青柏蜀光 · 古柏数字平台
const app = getApp();

Page({
    data: {
        features: [
            { key: 'archive', icon: '🌲', name: '古柏档案' },
            { key: 'culture', icon: '📜', name: '文化长廊' },
            { key: 'audio', icon: '🎧', name: '语音导览' },
            { key: 'knowledge', icon: '📚', name: '知识库' },
            { key: 'scripts', icon: '✍️', name: '讲解词库' },
            { key: 'courses', icon: '🎒', name: '研学课程' },
            { key: 'team', icon: '👥', name: '团队档案' },
            { key: 'community', icon: '💬', name: '保护交流' },
        ],
        cats: ['全部'],
        cat: '全部',
        all: [],
        filtered: [],
        audios: [
            { id: 'a1', title: '001 · 皇柏：两千三百年的守望', script: '你眼前这株古柏，已经在蜀道边站了两千三百年……', duration: '03:24' },
            { id: 'a2', title: '002 · 张飞柏与三国蜀道', script: '相传一千八百年前，张飞率军民沿路植柏……', duration: '03:58' },
            { id: 'a3', title: '003 · 阿斗柏的传说', script: '这棵树为什么叫阿斗柏？故事要从三国说起……', duration: '02:46' },
        ],
    },

    onShow() {
        const seed = app.getSeed();
        const all = seed.cypresses || [];
        const cats = ['全部'];
        all.forEach(c => { if (cats.indexOf(c.cat) < 0) cats.push(c.cat); });
        this.setData({ all, cats, filtered: all });

        // 首页子模块入口带来的定位目标
        const focus = app.globalData.cypressFocus;
        if (focus) {
            app.globalData.cypressFocus = null;
            const sel = focus === 'audio' ? '#audio-section' : '#archive-section';
            const names = {
                audio: '语音导览', courses: '研学课程', knowledge: '知识库',
                scripts: '讲解词库', team: '团队档案', culture: '文化长廊', archive: '古柏档案',
            };
            wx.showToast({ title: (names[focus] || '') + ' · 已为你定位', icon: 'none' });
            setTimeout(() => { wx.pageScrollTo({ selector: sel, duration: 300 }); }, 200);
        }
    },

    setCat(e) {
        const cat = e.currentTarget.dataset.cat;
        const filtered = cat === '全部' ? this.data.all : this.data.all.filter(c => c.cat === cat);
        this.setData({ cat, filtered });
    },

    goDetail(e) {
        wx.navigateTo({ url: '/pages/cypress-detail/cypress-detail?id=' + e.currentTarget.dataset.id });
    },

    playAudio(e) {
        const id = e.currentTarget.dataset.id;
        const a = this.data.audios.find(x => x.id === id);
        wx.showToast({ title: '模拟播放：' + (a ? a.title.slice(0, 12) : ''), icon: 'none' });
    },

    onFeature(e) {
        const key = e.currentTarget.dataset.key;
        if (key === 'archive') {
            wx.pageScrollTo({ selector: '#archive-section', duration: 300 });
            return;
        }
        if (key === 'audio') {
            wx.pageScrollTo({ selector: '#audio-section', duration: 300 });
            return;
        }
        if (key === 'community') {
            wx.switchTab({ url: '/pages/forum/forum' });
            return;
        }
        const names = {
            culture: '文化长廊', knowledge: '知识库', scripts: '讲解词库',
            courses: '研学课程', team: '团队档案',
        };
        wx.showToast({ title: names[key] + '：详见 Web 主站', icon: 'none' });
    },
});
