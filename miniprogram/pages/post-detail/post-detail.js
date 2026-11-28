// 青柏蜀光 · 帖子详情
const app = getApp();

Page({
    data: {
        post: null,
        comments: [],
        commentText: '',
    },

    onLoad(options) {
        this.postId = options.id;
        this.load();
    },

    load() {
        const seed = app.getSeed();
        const p = (seed.posts || []).find(x => x.id === this.postId);
        if (!p) { this.setData({ post: null }); return; }
        const boards = seed.boards || [];
        const b = boards.find(x => x.id === p.board);
        const view = Object.assign({}, p, {
            boardName: b ? b.name : '社区',
            authorFirst: (p.author || '青').slice(0, 1),
        });
        const comments = (seed.comments || []).filter(c => c.postId === this.postId).map(c => Object.assign({}, c, {
            authorFirst: (c.author || '青').slice(0, 1),
        }));
        this.setData({ post: view, comments });
    },

    toggleLike() {
        const seed = app.getSeed();
        const p = (seed.posts || []).find(x => x.id === this.postId);
        if (!p) return;
        p.liked = !p.liked;
        p.likes += p.liked ? 1 : -1;
        app.saveSeed(seed);
        this.load();
        wx.showToast({ title: p.liked ? '已点赞' : '已取消点赞', icon: 'none' });
    },

    onCommentInput(e) { this.setData({ commentText: e.detail.value }); },

    focusComment() {
        wx.showToast({ title: '请在下方输入评论', icon: 'none' });
    },

    submitComment() {
        const text = this.data.commentText.trim();
        if (!text) { wx.showToast({ title: '请输入评论内容', icon: 'none' }); return; }
        const seed = app.getSeed();
        seed.comments = seed.comments || [];
        const user = app.globalData.user || { name: '青柏志愿者' };
        seed.comments.push({
            id: 'c_' + Date.now(),
            postId: this.postId,
            author: user.name,
            text,
            date: this.today(),
            likes: 0,
            replies: [],
        });
        // 同步帖子评论数
        const p = (seed.posts || []).find(x => x.id === this.postId);
        if (p) p.comments = (p.comments || 0) + 1;
        app.saveSeed(seed);
        this.setData({ commentText: '' });
        this.load();
        wx.showToast({ title: '评论成功' });
    },

    today() {
        const d = new Date();
        const pad = n => (n < 10 ? '0' : '') + n;
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    },
});
