// 青柏蜀光 · 社区论坛
const app = getApp();

Page({
    data: {
        boards: [],
        boardNames: [],
        board: 'all',
        posts: [],
        showComposer: false,
        formBoardIndex: 0,
        formTitle: '',
        formContent: '',
    },

    onShow() {
        this.loadPosts();
    },

    loadPosts() {
        const seed = app.getSeed();
        const boards = seed.boards || [];
        const boardMap = {};
        boards.forEach(b => { boardMap[b.id] = b.name; });
        let posts = (seed.posts || []).slice();
        if (this.data.board !== 'all') posts = posts.filter(p => p.board === this.data.board);
        posts.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
        const view = posts.map(p => Object.assign({}, p, {
            boardName: boardMap[p.board] || '社区',
            authorFirst: (p.author || '青').slice(0, 1),
        }));
        this.setData({
            boards,
            boardNames: boards.map(b => b.name),
            posts: view,
        });
    },

    setBoard(e) {
        this.setData({ board: e.currentTarget.dataset.board }, () => this.loadPosts());
    },

    goDetail(e) {
        wx.navigateTo({ url: '/pages/post-detail/post-detail?id=' + e.currentTarget.dataset.id });
    },

    openComposer() {
        this.setData({ showComposer: true, formTitle: '', formContent: '', formBoardIndex: 0 });
    },

    closeComposer() {
        this.setData({ showComposer: false });
    },

    onBoardChange(e) {
        this.setData({ formBoardIndex: Number(e.detail.value) });
    },

    onTitleInput(e) { this.setData({ formTitle: e.detail.value }); },
    onContentInput(e) { this.setData({ formContent: e.detail.value }); },

    submitPost() {
        const title = this.data.formTitle.trim();
        const content = this.data.formContent.trim();
        if (!title || !content) {
            wx.showToast({ title: '请填写标题和正文', icon: 'none' });
            return;
        }
        const seed = app.getSeed();
        const board = (seed.boards || [])[this.data.formBoardIndex];
        const user = app.globalData.user || { name: '青柏志愿者' };
        const post = {
            id: 'p_' + Date.now(),
            board: board ? board.id : 'notice',
            author: user.name,
            title,
            excerpt: content.slice(0, 60),
            content,
            views: 0,
            likes: 0,
            liked: false,
            date: this.today(),
            pinned: false,
            comments: 0,
        };
        seed.posts = seed.posts || [];
        seed.posts.unshift(post);
        app.saveSeed(seed);
        this.setData({ showComposer: false, board: 'all' }, () => {
            this.loadPosts();
            wx.showToast({ title: '发布成功' });
        });
    },

    today() {
        const d = new Date();
        const p = n => (n < 10 ? '0' : '') + n;
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
    },
});
