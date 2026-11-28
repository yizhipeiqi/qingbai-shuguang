/* ============================================================
   青柏蜀光 · 古柏数字平台
   档案 / 文化 / 语音导览 / 知识库 / 讲解词库 / 研学课程 / 团队档案 / 保护交流
   ============================================================ */
(function (global) {
  'use strict';
  var Q = global.QBSG, U = Q.ui, DB = Q.DB;

  var TABS = [
    { id: 'archive', name: '古柏档案', icon: 'tree' },
    { id: 'culture', name: '文化长廊', icon: 'book' },
    { id: 'audio', name: '语音导览', icon: 'mic' },
    { id: 'knowledge', name: '知识库', icon: 'book' },
    { id: 'scripts', name: '讲解词库', icon: 'edit' },
    { id: 'courses', name: '研学课程', icon: 'calendar' },
    { id: 'team', name: '团队档案', icon: 'users' },
    { id: 'community', name: '保护交流', icon: 'forum' }
  ];

  /* ---------- 主页面 ---------- */
  Q.pages.cypress = function (ctx) {
    var params = ctx.params || {};
    var tab = params.tab || 'archive';
    if (!TABS.find(function (t) { return t.id === tab; })) tab = 'archive';

    var html = U.pageBanner('古柏数字平台', '守护千年绿荫，沉淀每一棵古柏的档案、故事与声音，让传承跨届延续。',
      '<a data-go="home">首页</a> / 古柏数字平台');

    html += '<section class="section container">' +
      '<div class="subtabs">' + TABS.map(function (t) {
        return '<button class="subtab ' + (tab === t.id ? 'active' : '') + '" data-cy-tab="' + t.id + '">' + U.ico(t.icon, 15) + ' ' + t.name + '</button>';
      }).join('') + '</div>' +
      '<div id="cypress-panel">' + renderTab(tab, params) + '</div>' +
    '</section>';

    return html;
  };

  function renderTab(tab, params) {
    switch (tab) {
      case 'culture': return tabCulture();
      case 'audio': return tabAudio();
      case 'knowledge': return tabKnowledge(params.cat);
      case 'scripts': return tabScripts();
      case 'courses': return tabCourses();
      case 'team': return tabTeam();
      case 'community': return tabCommunity();
      default: return tabArchive(params.cat);
    }
  }

  /* ---------- 古柏档案 ---------- */
  function tabArchive(cat) {
    var all = DB.get('cypresses');
    var cats = ['全部'].concat(all.map(function (c) { return c.cat; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    cat = cat && cat !== '全部' ? cat : '全部';
    var list = cat === '全部' ? all : all.filter(function (c) { return c.cat === cat; });

    return '' +
      '<div class="toolbar">' +
        '<div class="search-box"><input class="input" id="cy-search" placeholder="搜索古柏名称、地点…"></div>' +
        '<button class="btn btn-outline btn-sm" id="cy-fav-filter">' + U.ico('bookmark', 14) + ' 只看收藏</button>' +
        '<span class="small muted ml-auto">共 ' + list.length + ' 株（展示示例数据）</span>' +
      '</div>' +
      '<div class="board-tabs">' + cats.map(function (c) {
        return '<button class="board-tab ' + (cat === c ? 'active' : '') + '" data-cat="' + U.esc(c) + '">' + U.esc(c) + '</button>';
      }).join('') + '</div>' +
      '<div class="grid grid-3" id="cy-grid">' + list.map(function (c) {
        return '<div class="card card-hover cypress-card" data-cypress="' + c.id + '">' +
          '<div class="cypress-thumb ph ' + c.tone + '" data-label="' + U.esc(c.label) + '">' +
            U.badge(c.status, 'gold') +
            '<button class="btn-icon" style="position:absolute;top:9px;right:9px;color:#fff" data-fav="' + c.id + '" title="收藏">' + U.ico('bookmark', 17) + '</button>' +
          '</div>' +
          '<div class="cypress-body">' +
            '<div class="flex justify-between items-center"><h3>' + U.esc(c.name) + '</h3><span class="tiny muted">' + c.code + '</span></div>' +
            '<div class="loc">' + U.ico('location', 12) + ' ' + U.esc(c.loc) + '</div>' +
            '<div class="desc clamp-2">' + U.esc(c.desc) + '</div>' +
            '<div class="flex justify-between items-center"><div class="cypress-tags">' + c.tags.slice(0, 2).map(function (t) { return '<span class="tag">' + U.esc(t) + '</span>'; }).join('') + '</div>' +
              '<span class="text-green small">' + U.esc(c.age) + '</span></div>' +
          '</div>' +
        '</div>';
      }).join('') + '</div>' +
      (list.length ? '' : U.empty('没有找到古柏', '换个分类或关键词试试', '🌲'));
  }

  /* ---------- 文化长廊 ---------- */
  function tabCulture() {
    var cult = DB.get('knowledge').filter(function (k) { return k.cat === '文化历史'; });
    return '' +
      '<div class="card card-flat" style="padding:30px;margin-bottom:20px;background:linear-gradient(120deg,var(--green-900),var(--green-700));color:#fff;border:none">' +
        '<div class="grid grid-2" style="grid-template-columns:1.3fr .7fr;align-items:center">' +
          '<div><h2 style="color:#fff;margin-bottom:12px">千年蜀道，古柏苍苍</h2>' +
            '<p style="color:#d5e5d9;line-height:2">蜀道古柏，是活着的历史。它们见证过秦汉的车马、三国的烽烟、唐宋的诗文，也见证着今天一代代青年的守护。翠云廊绵延百余公里，万余株古柏夹道而立，被誉为"世界级的古柏长廊"。</p>' +
            '<p style="color:#d5e5d9;line-height:2;margin-bottom:0">古树名木是不可再生的自然与文化双重遗产。保护它们，就是守护一条看得见、摸得着的历史长河。</p></div>' +
          '<div class="ph gold" style="height:170px;border-radius:12px" data-label="蜀 道 古 柏"></div>' +
        '</div>' +
      '</div>' +
      U.sectionHead('文化专题', '从历史脉络到护柏传统', '') +
      '<div class="grid grid-2">' + cult.map(function (k) {
        return '<div class="knowledge-item"><div class="knowledge-icon">' + k.icon + '</div><div>' +
          '<h4 style="font-size:15px;margin-bottom:6px">' + U.esc(k.title) + '</h4>' +
          '<p class="small muted" style="margin:0;line-height:1.85">' + U.esc(k.summary) + '</p></div></div>';
      }).join('') + '</div>' +
      '<div class="card card-flat mt-24" style="padding:24px">' +
        '<h3 style="font-size:16px;margin-bottom:10px">三位一体 · 育人护柏</h3>' +
        '<div class="grid grid-3">' +
          '<div><div class="text-green" style="font-family:var(--font-serif);font-size:19px">专业讲解队</div><p class="small muted">把古柏故事讲规范、讲生动，让文化可听可感。</p></div>' +
          '<div><div class="text-gold" style="font-family:var(--font-serif);font-size:19px">体系化课程</div><p class="small muted">串起文化、生态与红色教育，让研学有体系、有收获。</p></div>' +
          '<div><div class="text-green" style="font-family:var(--font-serif);font-size:19px">数字平台</div><p class="small muted">沉淀档案与数据，让传承跨届延续、久久为功。</p></div>' +
        '</div>' +
      '</div>';
  }

  /* ---------- 语音导览 ---------- */
  function tabAudio() {
    var list = DB.get('audioGuides');
    return '' +
      '<div class="card card-flat" style="padding:18px 22px;margin-bottom:20px">' +
        '<div class="flex items-center gap-12"><div class="module-icon green" style="margin:0">' + U.ico('mic', 20) + '</div>' +
          '<div><h3 style="font-size:15px">边走边听，让古柏自己讲述</h3><div class="small muted">点击播放按钮体验语音导览（原型中为模拟播放）</div></div>' +
          '<button class="btn btn-outline btn-sm ml-auto" id="play-all">' + U.ico('play', 14) + ' 播放全部</button></div>' +
      '</div>' +
      list.map(function (a, i) {
        var bars = '';
        for (var j = 0; j < 18; j++) bars += '<i style="height:' + (5 + ((i * 7 + j * 13) % 18)) + 'px;animation-delay:' + (j * .04) + 's"></i>';
        return '<div class="audio-item" data-audio="' + a.id + '">' +
          '<button class="play-btn" data-play="' + a.id + '">' + U.ico('play', 16) + '</button>' +
          '<div class="audio-info"><h4>' + U.esc(a.title) + '</h4><p>' + U.esc(a.script) + '</p></div>' +
          '<div class="wave">' + bars + '</div>' +
          '<span class="small muted">' + a.duration + '</span>' +
        '</div>';
      }).join('');
  }

  /* ---------- 知识库 ---------- */
  function tabKnowledge(cat) {
    var all = DB.get('knowledge');
    var cats = ['全部'].concat(all.map(function (k) { return k.cat; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    cat = cat && cat !== '全部' ? cat : '全部';
    var list = cat === '全部' ? all : all.filter(function (k) { return k.cat === cat; });
    return '' +
      '<div class="board-tabs">' + cats.map(function (c) {
        return '<button class="board-tab ' + (cat === c ? 'active' : '') + '" data-kcat="' + U.esc(c) + '">' + U.esc(c) + '</button>';
      }).join('') + '</div>' +
      '<div class="grid grid-2">' + list.map(function (k) {
        return '<div class="knowledge-item" data-knowledge="' + k.id + '">' +
          '<div class="knowledge-icon">' + k.icon + '</div>' +
          '<div><div class="flex items-center gap-8"><h4 style="font-size:15px">' + U.esc(k.title) + '</h4>' + U.badge(k.cat, 'gold') + '</div>' +
          '<p class="small muted" style="margin:6px 0 0;line-height:1.85">' + U.esc(k.summary) + '</p></div></div>';
      }).join('') + '</div>';
  }

  /* ---------- 讲解词库 ---------- */
  function tabScripts() {
    return '' +
      '<div class="card card-flat" style="padding:16px 22px;margin-bottom:20px"><div class="flex items-center gap-12">' +
      '<div class="module-icon gold" style="margin:0">' + U.ico('edit', 19) + '</div>' +
      '<div><h3 style="font-size:15px">讲解词库</h3><div class="small muted">按受众与时长分类，可直接照读，欢迎补充与校对</div></div>' +
      '<button class="btn btn-outline btn-sm ml-auto" data-open-composer="dev">' + U.ico('plus', 14) + ' 投稿讲解词</button></div></div>' +
      DB.get('scripts').map(function (s) {
        return '<div class="script-item">' +
          '<div class="script-head">' + U.ico('book', 18) +
            '<h4>' + U.esc(s.title) + '</h4>' +
            U.badge(s.audience, 'green') + '<span class="small muted">' + s.duration + '</span>' +
            '<button class="btn btn-ghost btn-sm" data-fav="' + s.id + '">' + U.ico('bookmark', 15) + '</button>' +
            '<button class="btn btn-outline btn-sm" data-script="' + s.id + '">展开查看</button>' +
          '</div>' +
          '<div class="script-text" id="script-' + s.id + '" style="display:none">' + U.esc(s.text) + '</div>' +
        '</div>';
      }).join('');
  }

  /* ---------- 研学课程 ---------- */
  function tabCourses() {
    return '' +
      '<div class="card card-flat" style="padding:16px 22px;margin-bottom:20px"><div class="flex items-center gap-12">' +
      '<div class="module-icon green" style="margin:0">' + U.ico('calendar', 19) + '</div>' +
      '<div><h3 style="font-size:15px">研学活动与课程</h3><div class="small muted">文化 · 生态 · 红色教育，体系化课程设计</div></div>' +
      '<button class="btn btn-outline btn-sm ml-auto" data-open-composer="study">' + U.ico('plus', 14) + ' 分享课程</button></div></div>' +
      '<div class="grid grid-2">' + DB.get('courses').map(function (c) {
        return '<div class="card card-hover course-card" data-course="' + c.id + '">' +
          '<div class="course-cover ph ' + c.tone + '" data-label="' + U.esc(c.label) + '">' + U.badge(c.grade, 'gold') + '</div>' +
          '<div class="course-body"><h3>' + U.esc(c.title) + '</h3><div class="small text-green">' + U.esc(c.subtitle) + '</div>' +
          '<p class="desc small clamp-2">' + U.esc(c.desc) + '</p>' +
          '<div class="course-meta"><span>' + U.ico('book', 13) + ' ' + c.lessons + ' 课时</span><span>' + U.ico('clock', 13) + ' ' + c.duration + '</span><span class="ml-auto text-green">查看大纲 ' + U.ico('chevron', 13) + '</span></div>' +
          '</div></div>';
      }).join('') + '</div>';
  }

  /* ---------- 团队档案 ---------- */
  function tabTeam() {
    var acts = DB.get('activities');
    return '' +
      '<div class="personal-stats mb-24">' +
        '<div class="pstat"><div class="n">' + acts.length + '</div><div class="l">活动档案</div></div>' +
        '<div class="pstat"><div class="n">' + acts.reduce(function (s, a) { return s + a.members; }, 0) + '</div><div class="l">累计参与人次</div></div>' +
        '<div class="pstat"><div class="n">3</div><div class="l">团队分组</div></div>' +
        '<div class="pstat"><div class="n">12</div><div class="l">合作单位</div></div>' +
      '</div>' +
      '<div class="card card-flat" style="padding:26px 30px">' +
        U.sectionHead('团队活动档案', '从一次活动，到长期传承', '') +
        '<div class="timeline">' + acts.map(function (a) {
          return '<div class="tl-item"><div class="tl-date">' + a.date + '</div><h4>' + U.esc(a.title) + '</h4>' +
            '<p>' + U.esc(a.desc) + ' · ' + U.esc(a.team) + ' · ' + a.members + ' 人参与</p></div>';
        }).join('') + '</div>' +
      '</div>';
  }

  /* ---------- 保护交流 ---------- */
  function tabCommunity() {
    var posts = DB.get('posts').filter(function (p) { return p.board === 'protect' || p.board === 'study'; });
    return '' +
      '<div class="card card-flat" style="padding:16px 22px;margin-bottom:20px"><div class="flex items-center gap-12">' +
      '<div class="module-icon green" style="margin:0">' + U.ico('forum', 19) + '</div>' +
      '<div><h3 style="font-size:15px">古柏保护交流社区</h3><div class="small muted">巡护记录、保护经验、研学心得，都在这里交流</div></div>' +
      '<button class="btn btn-primary btn-sm ml-auto" data-open-composer="protect">' + U.ico('plus', 14) + ' 发起交流</button></div></div>' +
      '<div class="card card-flat" style="padding:10px 24px">' + posts.map(function (p) {
        return '<div class="post-row"><div class="post-stat"><div class="n">' + p.likes + '</div><div class="l">点赞</div></div>' +
          '<div class="post-main"><div class="post-title" data-post="' + p.id + '">' + U.esc(p.title) + '</div>' +
          '<div class="post-excerpt clamp-2">' + U.esc(p.excerpt) + '</div>' +
          '<div class="post-meta"><span>' + U.esc(p.author) + '</span><span>' + U.dateCN(p.date) + '</span><span>' + U.ico('comment', 12) + ' ' + DB.get('comments').filter(function (c) { return c.postId === p.id; }).length + '</span></div></div></div>';
      }).join('') + '</div>';
  }

  /* ---------- 详情弹窗 ---------- */
  Q.openCypress = function (id) {
    var c = DB.get('cypresses').find(function (x) { return x.id === id; });
    if (!c) return;
    var faved = U.favs().indexOf(c.id) >= 0;
    U.modal({
      title: c.name + ' · 古柏档案', wide: true,
      body: '<div class="grid grid-2" style="grid-template-columns:.9fr 1.1fr;gap:22px">' +
        '<div class="ph ' + c.tone + '" style="height:230px;border-radius:12px" data-label="' + U.esc(c.label) + '"></div>' +
        '<div>' +
          '<div class="flex items-center gap-8 mb-16">' + U.badge(c.status, 'gold') + U.badge(c.cat, 'green') + '<span class="tiny muted">' + c.code + '</span></div>' +
          '<h3 style="font-family:var(--font-serif);font-size:22px;margin-bottom:8px">' + U.esc(c.name) + '</h3>' +
          '<div class="small muted mb-16">' + U.esc(c.loc) + '</div>' +
          '<p style="font-size:14px;line-height:1.9">' + U.esc(c.desc) + '</p>' +
          '<div class="grid grid-2 mt-16 small">' +
            '<div><div class="muted">树龄</div><div style="font-weight:600">' + c.age + '</div></div>' +
            '<div><div class="muted">树高</div><div style="font-weight:600">' + c.height + '</div></div>' +
            '<div><div class="muted">胸围</div><div style="font-weight:600">' + c.girth + '</div></div>' +
            '<div><div class="muted">保护级别</div><div style="font-weight:600">' + c.status + '</div></div>' +
          '</div>' +
          '<div class="mt-16 flex gap-8 wrap">' + c.tags.map(function (t) { return '<span class="tag">' + U.esc(t) + '</span>'; }).join('') + '</div>' +
        '</div>' +
      '</div>',
      foot: '<button class="btn btn-outline" id="cy-fav">' + U.ico('bookmark', 15) + ' ' + (faved ? '取消收藏' : '收藏') + '</button>' +
        '<button class="btn btn-ghost" data-modal-close>关闭</button>' +
        '<button class="btn btn-primary" id="cy-audio">' + U.ico('mic', 15) + ' 听语音导览</button>',
      onMount: function (m) {
        m.querySelector('#cy-fav').onclick = function () { U.toggleFav(c.id); U.closeModal(); };
        m.querySelector('#cy-audio').onclick = function () { U.closeModal(); U.go('cypress', { tab: 'audio' }); };
      }
    });
  };

  /* ---------- 事件绑定 ---------- */
  Q.bindCypress = function (root) {
    root.querySelectorAll('[data-cy-tab]').forEach(function (el) {
      el.onclick = function () {
        var tab = el.getAttribute('data-cy-tab');
        var p = { tab: tab };
        if (tab === 'knowledge') p.cat = '全部';
        if (tab === 'archive') p.cat = '全部';
        U.go('cypress', p);
      };
    });
    root.querySelectorAll('[data-cat]').forEach(function (el) {
      el.onclick = function () { U.go('cypress', { tab: 'archive', cat: el.getAttribute('data-cat') }); };
    });
    root.querySelectorAll('[data-kcat]').forEach(function (el) {
      el.onclick = function () { U.go('cypress', { tab: 'knowledge', cat: el.getAttribute('data-kcat') }); };
    });
    root.querySelectorAll('[data-cypress]').forEach(function (el) {
      el.onclick = function (e) {
        if (e.target.closest('[data-fav]')) return;
        Q.openCypress(el.getAttribute('data-cypress'));
      };
    });
    root.querySelectorAll('[data-fav]').forEach(function (el) {
      el.onclick = function (e) { e.stopPropagation(); U.toggleFav(el.getAttribute('data-fav')); };
    });
    root.querySelectorAll('[data-script]').forEach(function (el) {
      el.onclick = function () {
        var box = document.getElementById('script-' + el.getAttribute('data-script'));
        var open = box.style.display !== 'none';
        box.style.display = open ? 'none' : 'block';
        el.textContent = open ? '展开查看' : '收起';
      };
    });
    root.querySelectorAll('[data-course]').forEach(function (el) {
      el.onclick = function () {
        var c = DB.get('courses').find(function (x) { return x.id === el.getAttribute('data-course'); });
        if (!c) return;
        U.modal({
          title: c.title, wide: true,
          body: '<div class="flex items-center gap-8 mb-16">' + U.badge(c.grade, 'green') + U.badge(c.lessons + ' 课时', 'gold') + U.badge(c.duration, 'gray') + '</div>' +
            '<h3 style="font-size:15px;margin-bottom:8px">' + U.esc(c.subtitle) + '</h3>' +
            '<p style="font-size:14px;line-height:1.9">' + U.esc(c.desc) + '</p>' +
            '<h4 style="font-size:14px;margin:18px 0 10px">课程大纲</h4>' +
            '<div class="timeline">' + c.outline.map(function (o, i) {
              return '<div class="tl-item"><div class="tl-date">第 ' + (i + 1) + ' 课</div><h4 style="font-size:14px">' + U.esc(o) + '</h4></div>';
            }).join('') + '</div>',
          foot: '<button class="btn btn-outline" data-modal-close>关闭</button><button class="btn btn-primary" id="cr-join">' + U.ico('plus', 15) + ' 加入学习计划</button>',
          onMount: function (m) {
            m.querySelector('#cr-join').onclick = function () {
              DB.push('plans', { id: Q.uid('pl'), title: '学习课程：' + c.title, desc: c.subtitle, due: '', progress: 0, tag: '学习', tagColor: 'blue' });
              U.closeModal(); U.toast('已加入我的学习计划');
            };
          }
        });
      };
    });

    /* 搜索与收藏筛选 */
    var search = root.querySelector('#cy-search');
    if (search) search.oninput = function () {
      var kw = search.value.trim().toLowerCase();
      root.querySelectorAll('#cy-grid .cypress-card').forEach(function (card) {
        var c = DB.get('cypresses').find(function (x) { return x.id === card.getAttribute('data-cypress'); });
        card.style.display = !kw || (c.name + c.loc + c.desc + c.tags.join('')).toLowerCase().indexOf(kw) >= 0 ? '' : 'none';
      });
    };
    var favFilter = root.querySelector('#cy-fav-filter');
    var showFav = false;
    if (favFilter) favFilter.onclick = function () {
      showFav = !showFav;
      favFilter.classList.toggle('active', showFav);
      root.querySelectorAll('#cy-grid .cypress-card').forEach(function (card) {
        var yes = U.favs().indexOf(card.getAttribute('data-cypress')) >= 0;
        card.style.display = !showFav || yes ? '' : 'none';
      });
      U.toast(showFav ? '仅显示收藏的古柏' : '显示全部古柏');
    };

    /* 语音模拟播放 */
    var timer = null;
    function stopAll() {
      root.querySelectorAll('.audio-item').forEach(function (x) { x.classList.remove('playing'); x.querySelector('.play-btn').innerHTML = U.ico('play', 16); });
      if (timer) { clearTimeout(timer); timer = null; }
    }
    root.querySelectorAll('[data-play]').forEach(function (btn) {
      btn.onclick = function () {
        var item = btn.closest('.audio-item');
        if (item.classList.contains('playing')) { stopAll(); return; }
        stopAll();
        item.classList.add('playing');
        btn.innerHTML = U.ico('pause', 16);
        U.toast('模拟播放：' + item.querySelector('h4').textContent);
        timer = setTimeout(stopAll, 8000);
      };
    });
    var playAll = root.querySelector('#play-all');
    if (playAll) playAll.onclick = function () {
      var first = root.querySelector('[data-play]');
      if (first) first.click();
    };
  };
})(window);
