/* ============================================================
   青柏蜀光 · 社区论坛
   板块 / 发帖 / 评论 / 回复 / 点赞 / 图片
   ============================================================ */
(function (global) {
  'use strict';
  var Q = global.QBSG, U = Q.ui, DB = Q.DB;

  function boardName(id) {
    var b = DB.get('boards').find(function (x) { return x.id === id; });
    return b ? b.name : '社区';
  }

  /* ---------- 论坛列表 ---------- */
  Q.pages.forum = function (ctx) {
    var params = ctx.params || {};
    if (params.post) return renderPost(params.post);

    var boards = DB.get('boards');
    var board = params.board || 'all';
    var kw = (params.kw || '').trim();
    var posts = DB.get('posts').slice();

    if (board !== 'all') posts = posts.filter(function (p) { return p.board === board; });
    if (kw) posts = posts.filter(function (p) {
      return (p.title + p.excerpt + p.author + p.tags.join('')).toLowerCase().indexOf(kw.toLowerCase()) >= 0;
    });
    posts.sort(function (a, b) {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.date.localeCompare(a.date);
    });

    var html = U.pageBanner('社区论坛', '所有人都可以浏览。注册后即可发帖、评论、回复与点赞，一起分享护柏故事。',
      '<a data-go="home">首页</a> / 社区论坛');

    html += '<section class="section container"><div class="split-layout">' +
      '<aside>' +
        '<div class="card card-flat side-card" style="padding:18px">' +
          '<h4 style="font-size:14px;margin-bottom:12px">论坛板块</h4>' +
          '<div class="side-menu">' +
            '<button class="' + (board === 'all' ? 'active' : '') + '" data-board="all">' + U.ico('forum', 15) + ' 全部帖子 <span class="count">' + DB.get('posts').length + '</span></button>' +
            boards.map(function (b) {
              var n = DB.get('posts').filter(function (p) { return p.board === b.id; }).length;
              return '<button class="' + (board === b.id ? 'active' : '') + '" data-board="' + b.id + '">' +
                '<span>' + b.icon + '</span> ' + b.name + ' <span class="count">' + n + '</span></button>';
            }).join('') +
          '</div>' +
          '<div style="border-top:1px solid var(--line);margin-top:14px;padding-top:14px">' +
            '<button class="btn btn-primary btn-block" data-open-composer="' + (board === 'all' ? 'notice' : board) + '">' + U.ico('plus', 16) + ' 发布新帖</button>' +
          '</div>' +
        '</div>' +
        '<div class="card card-flat side-card" style="padding:18px;margin-top:16px">' +
          '<h4 style="font-size:14px;margin-bottom:10px">社区规则</h4>' +
          '<div class="small muted" style="line-height:1.9">· 友好交流，尊重他人<br>· 内容原创，注明来源<br>· 不发布违法违规信息<br>· 共建共享，守护古柏</div>' +
        '</div>' +
      '</aside>' +

      '<main>' +
        '<div class="card card-flat" style="padding:18px 20px">' +
          '<div class="toolbar">' +
            '<div class="search-box"><input class="input" id="forum-search" placeholder="搜索帖子标题或内容…" value="' + U.esc(kw) + '"></div>' +
            '<button class="btn btn-outline btn-sm" id="forum-search-btn">' + U.ico('search', 15) + ' 搜索</button>' +
            '<button class="btn btn-ghost btn-sm" data-go="forum">重置</button>' +
          '</div>' +
          '<div class="board-tabs"><button class="board-tab ' + (board === 'all' ? 'active' : '') + '" data-board="all">全部</button>' +
            boards.map(function (b) {
              return '<button class="board-tab ' + (board === b.id ? 'active' : '') + '" data-board="' + b.id + '">' + b.icon + ' ' + b.name + '</button>';
            }).join('') + '</div>' +

          (posts.length ? posts.map(function (p) {
            return '<div class="post-row">' +
              '<div class="post-stat"><div class="n">' + p.views + '</div><div class="l">浏览</div></div>' +
              '<div class="post-main">' +
                '<div class="flex items-center gap-8 wrap">' +
                  (p.pinned ? U.badge('置顶', 'gold') : '') +
                  U.badge(boardName(p.board), 'green') +
                  '<div class="post-title" data-post="' + p.id + '">' + U.esc(p.title) + '</div>' +
                '</div>' +
                '<div class="post-excerpt clamp-2">' + U.esc(p.excerpt) + '</div>' +
                (p.images && p.images.length ? '<div class="post-images">' + p.images.map(function (im) { return '<div class="pi ph ' + im + '"></div>'; }).join('') + '</div>' : '') +
                '<div class="post-meta">' +
                  '<span>' + U.avatar(p.avatar, { small: true }) + ' ' + U.esc(p.author) + '</span>' +
                  '<span>' + U.ico('clock', 12) + ' ' + U.dateCN(p.date) + '</span>' +
                  '<span>' + U.ico('heart', 12) + ' ' + p.likes + '</span>' +
                  '<span>' + U.ico('comment', 12) + ' ' + DB.get('comments').filter(function (c) { return c.postId === p.id; }).length + '</span>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') : U.empty('暂无帖子', '换个板块或关键词试试，也可以发布第一帖', '📭')) +
        '</div>' +
      '</main>' +
    '</div></section>';

    return html;
  };

  /* ---------- 帖子详情 ---------- */
  function renderPost(id) {
    var p = DB.get('posts').find(function (x) { return x.id === id; });
    if (!p) return '<section class="section container">' + U.empty('帖子不存在', '', '🍃') + '</section>';

    p.views += 1; DB.set('posts', DB.get('posts'));

    var comments = DB.get('comments').filter(function (c) { return c.postId === id; });

    var html = U.pageBanner(boardName(p.board), '阅读与参与讨论，让护柏经验被更多人看见。',
      '<a data-go="home">首页</a> / <a data-go="forum">社区论坛</a> / 帖子详情');

    html += '<section class="section container"><div class="split-layout" style="grid-template-columns:1fr 280px">' +
      '<main>' +
        '<div class="card card-flat" style="padding:26px 30px">' +
          '<h1 class="post-detail-title">' + U.esc(p.title) + '</h1>' +
          '<div class="post-detail-meta">' +
            U.avatar(p.avatar) +
            '<div><div style="font-weight:600;color:var(--ink-900)">' + U.esc(p.author) + '</div><div class="tiny">' + U.esc(p.authorLevel) + ' · ' + p.date + '</div></div>' +
            '<span class="ml-auto">' + U.ico('eye', 14) + ' ' + p.views + ' 浏览</span>' +
          '</div>' +
          '<div class="post-content">' + U.esc(p.content) + '</div>' +
          (p.images && p.images.length ? '<div class="grid grid-3 mt-16">' + p.images.map(function (im) {
            return '<div class="ph ' + im + '" style="height:130px;border-radius:9px"></div>';
          }).join('') + '</div>' : '') +
          '<div class="mt-16 flex gap-8 wrap">' + p.tags.map(function (t) { return '<span class="tag">#' + U.esc(t) + '</span>'; }).join('') + '</div>' +
          '<div class="post-actions">' +
            '<button class="like-btn ' + (p.liked ? 'liked' : '') + '" id="like-btn">' + U.ico('heart', 16) + ' <span>' + p.likes + '</span> 赞</button>' +
            '<button class="btn btn-outline btn-sm" data-open-composer="reply">' + U.ico('comment', 15) + ' 写评论</button>' +
            '<button class="btn btn-ghost btn-sm" id="fav-post">' + U.ico('bookmark', 15) + ' 收藏</button>' +
            '<button class="btn btn-ghost btn-sm ml-auto" data-go="forum">' + U.ico('arrow', 15) + ' 返回列表</button>' +
          '</div>' +
        '</div>' +

        '<div class="card card-flat" style="padding:24px 30px;margin-top:18px">' +
          '<h3 style="font-size:16px;margin-bottom:6px">评论 <span class="muted" style="font-size:13px">(' + comments.length + ')</span></h3>' +
          '<div class="field mt-16"><textarea class="textarea" id="comment-input" placeholder="写下你的想法，友好交流…" style="min-height:76px"></textarea>' +
          '<div class="flex justify-between items-center mt-8"><span class="hint" id="comment-img-hint">支持文字与图片占位</span>' +
          '<button class="btn btn-primary btn-sm" id="comment-submit">' + U.ico('comment', 14) + ' 发表评论</button></div></div>' +
          '<div class="mt-16">' + (comments.length ? comments.map(function (c) {
            return '<div class="comment">' + U.avatar(c.avatar, { small: true }) +
              '<div class="comment-body">' +
                '<div class="comment-head"><span class="name">' + U.esc(c.author) + '</span><span class="time">' + U.dateCN(c.date) + '</span></div>' +
                '<div class="comment-text">' + U.esc(c.text) + '</div>' +
                '<div class="comment-actions"><button data-reply="' + U.esc(c.author) + '">回复</button><button data-like-comment="' + c.id + '">赞 ' + c.likes + '</button></div>' +
                (c.replies && c.replies.length ? '<div class="reply-box">' + c.replies.map(function (r) {
                  return '<div class="reply-item"><strong style="color:var(--green-700)">' + U.esc(r.author) + '</strong>：' + U.esc(r.text) + '</div>';
                }).join('') + '</div>' : '') +
              '</div></div>';
          }).join('') : U.empty('还没有评论', '来发表第一条评论吧', '💬')) + '</div>' +
        '</div>' +
      '</main>' +

      '<aside>' +
        '<div class="card card-flat side-card" style="padding:18px">' +
          '<h4 style="font-size:14px;margin-bottom:12px">帖子信息</h4>' +
          '<div class="small muted" style="line-height:2">' +
            '<div>所属板块：' + boardName(p.board) + '</div>' +
            '<div>发布时间：' + p.date + '</div>' +
            '<div>浏览：' + p.views + '</div>' +
            '<div>点赞：' + p.likes + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-flat" style="padding:18px;margin-top:16px">' +
          '<h4 style="font-size:14px;margin-bottom:10px">热门话题</h4>' +
          DB.get('posts').slice().sort(function (a, b) { return b.likes - a.likes; }).slice(0, 5).map(function (x) {
            return '<div class="small" style="padding:6px 0;border-bottom:1px dashed var(--line)"><a data-post="' + x.id + '" class="clamp-2">' + U.esc(x.title) + '</a></div>';
          }).join('') +
        '</div>' +
      '</aside>' +
    '</div></section>';

    return html;
  }

  /* ---------- 发帖 / 回复 弹窗 ---------- */
  Q.openComposer = function (boardId) {
    var boards = DB.get('boards');
    var sel = boards.map(function (b) {
      return '<option value="' + b.id + '" ' + (b.id === boardId ? 'selected' : '') + '>' + b.icon + ' ' + b.name + '</option>';
    }).join('');
    U.modal({
      title: '发布新帖', wide: true,
      body: '<div class="field"><label class="label">选择板块</label><select class="select" id="cp-board">' + sel + '</select></div>' +
        '<div class="field"><label class="label">标题</label><input class="input" id="cp-title" placeholder="给你的帖子起个标题" maxlength="60"></div>' +
        '<div class="field"><label class="label">正文</label><textarea class="textarea" id="cp-content" placeholder="分享你的经验、想法或故事…" style="min-height:170px"></textarea></div>' +
        '<div class="field"><label class="label">标签（用空格分隔）</label><input class="input" id="cp-tags" placeholder="例如：护柏 研学 经验"></div>' +
        '<div class="field"><label class="checkbox"><input type="checkbox" id="cp-image"> 添加图片占位（演示图文发布）</label></div>',
      foot: '<button class="btn btn-outline" data-modal-close>取消</button><button class="btn btn-primary" id="cp-submit">' + U.ico('plus', 15) + ' 发布帖子</button>',
      onMount: function (m) {
        m.querySelector('#cp-submit').onclick = function () {
          var title = m.querySelector('#cp-title').value.trim();
          var content = m.querySelector('#cp-content').value.trim();
          if (!title || !content) { U.toast('请填写标题和正文', 'error'); return; }
          var tags = m.querySelector('#cp-tags').value.trim().split(/\s+/).filter(Boolean);
          var imgs = m.querySelector('#cp-image').checked ? ['green', 'gold'] : [];
          var user = DB.get('user');
          var p = {
            id: Q.uid('p'), board: m.querySelector('#cp-board').value,
            author: user.name, avatar: user.name.slice(0, 1), authorLevel: '社区成员',
            title: title, excerpt: content.slice(0, 70), content: content, tags: tags,
            images: imgs, views: 0, likes: 0, liked: false, date: DB.today()
          };
          DB.push('posts', p);
          U.closeModal(); U.toast('发布成功！');
          if (location.hash.indexOf('forum') < 0) U.go('forum', { board: p.board });
          else Q.render();
        };
      }
    });
  };

  /* ---------- 论坛事件绑定 ---------- */
  Q.bindForum = function (root) {
    root.querySelectorAll('[data-board]').forEach(function (el) {
      el.onclick = function () {
        var b = el.getAttribute('data-board');
        U.go('forum', b === 'all' ? {} : { board: b });
      };
    });
    root.querySelectorAll('[data-post]').forEach(function (el) {
      el.onclick = function (e) { e.stopPropagation(); U.go('forum', { post: el.getAttribute('data-post') }); };
    });
    root.querySelectorAll('[data-open-composer]').forEach(function (el) {
      el.onclick = function () { Q.openComposer(el.getAttribute('data-open-composer')); };
    });
    var search = root.querySelector('#forum-search');
    var doSearch = function () {
      var kw = search.value.trim();
      U.go('forum', kw ? { kw: kw } : {});
    };
    if (search) search.onkeydown = function (e) { if (e.key === 'Enter') doSearch(); };
    var sb = root.querySelector('#forum-search-btn'); if (sb) sb.onclick = doSearch;

    /* 帖子详情交互 */
    var like = root.querySelector('#like-btn');
    if (like) like.onclick = function () {
      var id = U.parseHash().params.post;
      var p = DB.get('posts').find(function (x) { return x.id === id; });
      if (!p) return;
      p.liked = !p.liked; p.likes += p.liked ? 1 : -1;
      DB.set('posts', DB.get('posts'));
      like.classList.toggle('liked', p.liked);
      like.querySelector('span').textContent = p.likes;
      U.toast(p.liked ? '已点赞' : '已取消点赞');
    };
    var fav = root.querySelector('#fav-post');
    if (fav) fav.onclick = function () { U.toggleFav(U.parseHash().params.post); };

    var csub = root.querySelector('#comment-submit');
    if (csub) csub.onclick = function () {
      var input = root.querySelector('#comment-input');
      var text = input.value.trim();
      if (!text) { U.toast('请输入评论内容', 'error'); return; }
      var user = DB.get('user');
      DB.push('comments', {
        id: Q.uid('c'), postId: U.parseHash().params.post, author: user.name,
        avatar: user.name.slice(0, 1), text: text, date: DB.today(), likes: 0, replies: []
      });
      Q.render(); U.toast('评论发表成功');
    };
    root.querySelectorAll('[data-reply]').forEach(function (el) {
      el.onclick = function () {
        var input = root.querySelector('#comment-input');
        input.value = '回复 @' + el.getAttribute('data-reply') + '：';
        input.focus(); input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    });
    root.querySelectorAll('[data-like-comment]').forEach(function (el) {
      el.onclick = function () {
        var c = DB.get('comments').find(function (x) { return x.id === el.getAttribute('data-like-comment'); });
        if (c) { c.likes++; DB.set('comments', DB.get('comments')); el.textContent = '赞 ' + c.likes; U.toast('已点赞'); }
      };
    });
  };
})(window);
