/* ============================================================
   青柏蜀光 · 个人工作台
   个人管理 / 计划 / 任务 / 收藏 / 贡献记录 / 账号
   ============================================================ */
(function (global) {
  'use strict';
  var Q = global.QBSG, U = Q.ui, DB = Q.DB;

  var TABS = [
    { id: 'plans', name: '我的计划', icon: 'flag' },
    { id: 'tasks', name: '任务管理', icon: 'check' },
    { id: 'favorites', name: '我的收藏', icon: 'bookmark' },
    { id: 'contrib', name: '贡献记录', icon: 'spark' },
    { id: 'settings', name: '账号设置', icon: 'user' }
  ];

  Q.pages.personal = function (ctx) {
    var params = ctx.params || {};
    var tab = params.tab || 'plans';
    if (!TABS.find(function (t) { return t.id === tab; })) tab = 'plans';
    var user = DB.get('user'), stats = DB.get('stats');

    var html = U.pageBanner('个人工作台', '沉淀你的计划、任务与贡献，让每一次参与都有痕迹。',
      '<a data-go="home">首页</a> / 个人工作台');

    html += '<section class="section container">' +
      '<div class="profile-header">' +
        U.avatar(user.name, { large: true, gold: true }) +
        '<div><h2>' + U.esc(user.name) + ' <span class="tag" style="background:rgba(255,255,255,.15);color:#fff">' + U.esc(user.handle) + '</span></h2>' +
          '<p>' + U.esc(user.bio) + '</p>' +
          '<div class="flex gap-8 wrap mt-8">' + user.badges.map(function (b) { return '<span class="badge badge-gold">' + U.esc(b) + '</span>'; }).join('') + '</div></div>' +
        '<div class="profile-level"><div class="lv">' + U.esc(user.level) + '</div><div class="xp">成长值 ' + user.xp + ' / ' + user.nextXp + '</div>' +
          '<div class="progress" style="width:140px;margin-top:6px;background:rgba(255,255,255,.2)"><div class="progress-bar" style="width:' + Math.round(user.xp / user.nextXp * 100) + '%"></div></div></div>' +
      '</div>' +

      '<div class="personal-stats mt-24">' +
        '<div class="pstat"><div class="n">' + stats.talks + '</div><div class="l">公益讲解场次</div></div>' +
        '<div class="pstat"><div class="n">' + stats.students + '</div><div class="l">服务青少年</div></div>' +
        '<div class="pstat"><div class="n">' + DB.get('posts').filter(function (p) { return p.author === user.name; }).length + '</div><div class="l">发布帖子</div></div>' +
        '<div class="pstat"><div class="n">' + U.favs().length + '</div><div class="l">我的收藏</div></div>' +
      '</div>' +

      '<div class="subtabs mt-32">' + TABS.map(function (t) {
        return '<button class="subtab ' + (tab === t.id ? 'active' : '') + '" data-p-tab="' + t.id + '">' + U.ico(t.icon, 15) + ' ' + t.name + '</button>';
      }).join('') + '</div>' +
      '<div id="personal-panel">' + renderTab(tab) + '</div>' +
    '</section>';

    return html;
  };

  function renderTab(tab) {
    switch (tab) {
      case 'tasks': return tabTasks();
      case 'favorites': return tabFavorites();
      case 'contrib': return tabContrib();
      case 'settings': return tabSettings();
      default: return tabPlans();
    }
  }

  /* ---------- 我的计划 ---------- */
  function tabPlans() {
    var plans = DB.get('plans');
    return '' +
      '<div class="flex justify-between items-center mb-16"><div class="small muted">共 ' + plans.length + ' 个进行中的计划</div>' +
      '<button class="btn btn-primary btn-sm" data-add-plan>' + U.ico('plus', 15) + ' 新建计划</button></div>' +
      (plans.length ? '<div class="grid grid-2">' + plans.map(function (p) {
        return '<div class="card plan-card">' +
          '<div class="flex justify-between items-start gap-12"><h3 style="font-size:16px">' + U.esc(p.title) + '</h3><span class="badge badge-' + p.tagColor + '">' + U.esc(p.tag) + '</span></div>' +
          '<p class="small muted clamp-2 mt-8">' + U.esc(p.desc) + '</p>' +
          '<div class="mt-16"><div class="flex justify-between small muted mb-8"><span>进度</span><span>' + p.progress + '%</span></div>' +
          '<div class="progress"><div class="progress-bar" style="width:' + p.progress + '%"></div></div></div>' +
          '<div class="plan-meta"><span>' + U.ico('calendar', 13) + ' 截止 ' + (p.due || '未设置') + '</span>' +
          '<button class="btn btn-ghost btn-sm ml-auto" data-plan-progress="' + p.id + '">更新进度</button>' +
          '<button class="btn-icon" data-del-plan="' + p.id + '" title="删除">' + U.ico('trash', 14) + '</button></div>' +
        '</div>';
      }).join('') + '</div>' : U.empty('还没有计划', '新建一个计划，开始行动吧', '📋'));
  }

  /* ---------- 任务管理 ---------- */
  function tabTasks() {
    var tasks = DB.get('tasks');
    var done = tasks.filter(function (t) { return t.done; }).length;
    return '' +
      '<div class="card card-flat" style="padding:18px 22px;margin-bottom:18px">' +
        '<div class="flex justify-between items-center mb-8"><span class="small muted">今日任务完成度</span><span class="small text-green">' + done + ' / ' + tasks.length + '</span></div>' +
        '<div class="progress"><div class="progress-bar" style="width:' + (tasks.length ? done / tasks.length * 100 : 0) + '%"></div></div>' +
      '</div>' +
      '<div class="card card-flat" style="padding:14px 24px">' +
        '<div class="flex justify-between items-center mb-8"><h3 style="font-size:15px">任务清单</h3>' +
        '<button class="btn btn-primary btn-sm" data-add-task>' + U.ico('plus', 15) + ' 添加任务</button></div>' +
        tasks.map(function (t) {
          return '<div class="task-item">' +
            '<button class="task-check ' + (t.done ? 'done' : '') + '" data-toggle-task="' + t.id + '">' + (t.done ? U.ico('check', 13) : '') + '</button>' +
            '<div class="task-body"><div class="task-title ' + (t.done ? 'done' : '') + '">' + U.esc(t.title) + '</div>' +
              '<div class="task-meta"><span class="tag">' + U.esc(t.tag) + '</span><span>' + U.ico('calendar', 12) + ' ' + U.dateCN(t.due) + '</span></div></div>' +
            '<button class="btn-icon" data-del-task="' + t.id + '" title="删除">' + U.ico('trash', 15) + '</button>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  /* ---------- 我的收藏 ---------- */
  function tabFavorites() {
    var fav = U.favs();
    var items = [];
    DB.get('cypresses').forEach(function (c) { if (fav.indexOf(c.id) >= 0) items.push({ id: c.id, type: '古柏档案', title: c.name, desc: c.age + ' · ' + c.loc, icon: 'tree', go: 'cypress', tab: 'archive' }); });
    DB.get('scripts').forEach(function (s) { if (fav.indexOf(s.id) >= 0) items.push({ id: s.id, type: '讲解词', title: s.title, desc: s.audience + ' · ' + s.duration, icon: 'edit', go: 'cypress', tab: 'scripts' }); });
    DB.get('courses').forEach(function (c) { if (fav.indexOf(c.id) >= 0) items.push({ id: c.id, type: '研学课程', title: c.title, desc: c.grade + ' · ' + c.duration, icon: 'calendar', go: 'cypress', tab: 'courses' }); });
    DB.get('posts').forEach(function (p) { if (fav.indexOf(p.id) >= 0) items.push({ id: p.id, type: '帖子', title: p.title, desc: p.author + ' · ' + U.dateCN(p.date), icon: 'forum', go: 'forum', tab: '' }); });

    return (items.length ? '<div class="card card-flat" style="padding:10px 24px">' + items.map(function (it) {
      return '<div class="knowledge-item" data-fav-go="' + it.go + '" data-fav-tab="' + it.tab + '" style="cursor:pointer">' +
        '<div class="knowledge-icon">' + U.ico(it.icon, 19) + '</div>' +
        '<div class="flex-1"><div class="flex items-center gap-8"><h4 style="font-size:15px">' + U.esc(it.title) + '</h4>' + U.badge(it.type, 'green') + '</div>' +
        '<p class="small muted" style="margin:4px 0 0">' + U.esc(it.desc) + '</p></div>' +
        '<button class="btn-icon" data-unfav="' + it.id + '" title="取消收藏">' + U.ico('bookmark', 16) + '</button></div>';
    }).join('') + '</div>' : U.empty('还没有收藏', '在古柏档案、讲解词库或帖子中点击收藏', '🔖'));
  }

  /* ---------- 贡献记录 ---------- */
  function tabContrib() {
    var user = DB.get('user');
    var myPosts = DB.get('posts').filter(function (p) { return p.author === user.name; });
    var myComments = DB.get('comments').filter(function (c) { return c.author === user.name; });
    return '' +
      '<div class="grid grid-3 mb-24">' +
        '<div class="pstat"><div class="n">' + myPosts.length + '</div><div class="l">发布帖子</div></div>' +
        '<div class="pstat"><div class="n">' + myComments.length + '</div><div class="l">发表评论</div></div>' +
        '<div class="pstat"><div class="n">' + user.xp + '</div><div class="l">成长值</div></div>' +
      '</div>' +
      '<div class="card card-flat" style="padding:22px 26px">' +
        U.sectionHead('我的发布', '每一次分享，都是一次传承', '') +
        (myPosts.length ? '<div class="mini-list">' + myPosts.map(function (p) {
          return '<div class="mini-item" data-post="' + p.id + '"><span class="mini-dot"></span><div>' +
            '<div class="mini-item-title">' + U.esc(p.title) + '</div><div class="mini-meta">' + p.date + ' · ' + p.likes + ' 赞</div></div></div>';
        }).join('') + '</div>' : U.empty('还没有发布内容', '去社区论坛发第一帖吧', '✍️')) +
      '</div>' +
      '<div class="card card-flat mt-24" style="padding:22px 26px">' +
        U.sectionHead('成长足迹', '加入时间 ' + user.joined, '') +
        '<div class="timeline">' +
          '<div class="tl-item"><div class="tl-date">' + DB.today() + '</div><h4>持续参与数字平台共建</h4><p>成长值 ' + user.xp + '，距离下一等级还需 ' + (user.nextXp - user.xp) + '。</p></div>' +
          '<div class="tl-item"><div class="tl-date">2026-09-27</div><h4>参与「一棵树的中国史」研学营</h4><p>作为讲解志愿者服务 86 名学生。</p></div>' +
          '<div class="tl-item"><div class="tl-date">' + user.joined + '</div><h4>加入青柏蜀光志愿者团队</h4><p>成为古柏守护与文明传承的一员。</p></div>' +
        '</div>' +
      '</div>';
  }

  /* ---------- 账号设置 ---------- */
  function tabSettings() {
    var u = DB.get('user');
    return '' +
      '<div class="card card-flat" style="padding:26px;max-width:640px">' +
        '<h3 style="font-size:16px;margin-bottom:18px">个人资料</h3>' +
        '<div class="field"><label class="label">昵称</label><input class="input" id="set-name" value="' + U.esc(u.name) + '"></div>' +
        '<div class="field"><label class="label">简介</label><textarea class="textarea" id="set-bio" style="min-height:80px">' + U.esc(u.bio) + '</textarea></div>' +
        '<div class="field"><label class="label">加入时间</label><input class="input" value="' + u.joined + '" disabled></div>' +
        '<div class="flex gap-10"><button class="btn btn-primary" id="save-profile">保存修改</button>' +
        '<button class="btn btn-danger" id="reset-data">重置演示数据</button></div>' +
        '<div class="hint mt-16">提示：当前为原型版本，所有数据保存在本地浏览器中。重置将恢复初始示例数据。</div>' +
      '</div>';
  }

  /* ---------- 事件绑定 ---------- */
  Q.bindPersonal = function (root) {
    root.querySelectorAll('[data-p-tab]').forEach(function (el) {
      el.onclick = function () { U.go('personal', { tab: el.getAttribute('data-p-tab') }); };
    });

    /* 计划 */
    var addPlan = root.querySelector('[data-add-plan]');
    if (addPlan) addPlan.onclick = function () {
      U.modal({
        title: '新建计划',
        body: '<div class="field"><label class="label">计划名称</label><input class="input" id="np-title" placeholder="例如：完成翠云廊春季巡护"></div>' +
          '<div class="field"><label class="label">说明</label><textarea class="textarea" id="np-desc" style="min-height:80px" placeholder="简单描述计划内容"></textarea></div>' +
          '<div class="field"><label class="label">截止日期</label><input class="input" type="date" id="np-due"></div>' +
          '<div class="field"><label class="label">标签</label><select class="select" id="np-tag"><option value="护柏">护柏</option><option value="开发">开发</option><option value="研学">研学</option><option value="学习">学习</option></select></div>',
        foot: '<button class="btn btn-outline" data-modal-close>取消</button><button class="btn btn-primary" id="np-submit">创建计划</button>',
        onMount: function (m) {
          m.querySelector('#np-submit').onclick = function () {
            var t = m.querySelector('#np-title').value.trim();
            if (!t) { U.toast('请填写计划名称', 'error'); return; }
            var color = { 护柏: 'green', 开发: 'blue', 研学: 'gold', 学习: 'gray' };
            var tag = m.querySelector('#np-tag').value;
            DB.push('plans', { id: Q.uid('pl'), title: t, desc: m.querySelector('#np-desc').value.trim(), due: m.querySelector('#np-due').value, progress: 0, tag: tag, tagColor: color[tag] });
            U.closeModal(); Q.render(); U.toast('计划已创建');
          };
        }
      });
    };
    root.querySelectorAll('[data-plan-progress]').forEach(function (el) {
      el.onclick = function () {
        var id = el.getAttribute('data-plan-progress');
        var p = DB.get('plans').find(function (x) { return x.id === id; });
        if (!p) return;
        U.modal({
          title: '更新进度 · ' + p.title,
          body: '<div class="field"><label class="label">当前进度：<span id="pp-val">' + p.progress + '%</span></label>' +
            '<input type="range" id="pp-range" min="0" max="100" step="5" value="' + p.progress + '" style="width:100%;accent-color:var(--green-700)"></div>',
          foot: '<button class="btn btn-outline" data-modal-close>取消</button><button class="btn btn-primary" id="pp-submit">保存</button>',
          onMount: function (m) {
            var range = m.querySelector('#pp-range');
            range.oninput = function () { m.querySelector('#pp-val').textContent = range.value + '%'; };
            m.querySelector('#pp-submit').onclick = function () {
              DB.update('plans', id, { progress: Number(range.value) });
              U.closeModal(); Q.render(); U.toast('进度已更新');
            };
          }
        });
      };
    });
    root.querySelectorAll('[data-del-plan]').forEach(function (el) {
      el.onclick = function () {
        var id = el.getAttribute('data-del-plan');
        U.confirm('确定删除这个计划吗？', function () { DB.remove('plans', id); Q.render(); U.toast('已删除'); });
      };
    });

    /* 任务 */
    var addTask = root.querySelector('[data-add-task]');
    if (addTask) addTask.onclick = function () {
      U.modal({
        title: '添加任务',
        body: '<div class="field"><label class="label">任务内容</label><input class="input" id="nt-title" placeholder="要做什么？"></div>' +
          '<div class="field"><label class="label">标签</label><input class="input" id="nt-tag" placeholder="例如：护柏、社区、学习"></div>' +
          '<div class="field"><label class="label">截止日期</label><input class="input" type="date" id="nt-due"></div>',
        foot: '<button class="btn btn-outline" data-modal-close>取消</button><button class="btn btn-primary" id="nt-submit">添加</button>',
        onMount: function (m) {
          m.querySelector('#nt-submit').onclick = function () {
            var t = m.querySelector('#nt-title').value.trim();
            if (!t) { U.toast('请填写任务内容', 'error'); return; }
            DB.push('tasks', { id: Q.uid('t'), title: t, done: false, due: m.querySelector('#nt-due').value || DB.today(), tag: m.querySelector('#nt-tag').value.trim() || '其他' });
            U.closeModal(); Q.render(); U.toast('任务已添加');
          };
        }
      });
    };
    root.querySelectorAll('[data-toggle-task]').forEach(function (el) {
      el.onclick = function () {
        var id = el.getAttribute('data-toggle-task');
        var t = DB.get('tasks').find(function (x) { return x.id === id; });
        if (t) { DB.update('tasks', id, { done: !t.done }); Q.render(); }
      };
    });
    root.querySelectorAll('[data-del-task]').forEach(function (el) {
      el.onclick = function () { DB.remove('tasks', el.getAttribute('data-del-task')); Q.render(); U.toast('已删除'); };
    });

    /* 收藏 */
    root.querySelectorAll('[data-unfav]').forEach(function (el) {
      el.onclick = function (e) { e.stopPropagation(); U.toggleFav(el.getAttribute('data-unfav')); Q.render(); };
    });
    root.querySelectorAll('[data-fav-go]').forEach(function (el) {
      el.onclick = function (e) {
        if (e.target.closest('[data-unfav]')) return;
        var go = el.getAttribute('data-fav-go'), tab = el.getAttribute('data-fav-tab');
        U.go(go, tab ? { tab: tab } : {});
      };
    });
    root.querySelectorAll('[data-post]').forEach(function (el) {
      el.onclick = function (e) { e.stopPropagation(); U.go('forum', { post: el.getAttribute('data-post') }); };
    });

    /* 设置 */
    var save = root.querySelector('#save-profile');
    if (save) save.onclick = function () {
      var u = DB.get('user');
      u.name = root.querySelector('#set-name').value.trim() || u.name;
      u.bio = root.querySelector('#set-bio').value.trim();
      DB.set('user', u); U.toast('资料已保存'); Q.render();
    };
    var reset = root.querySelector('#reset-data');
    if (reset) reset.onclick = function () {
      U.confirm('确定重置所有演示数据吗？你发布的帖子、计划和任务将被清除。', function () {
        DB.reset(); U.toast('演示数据已重置'); Q.render();
      });
    };
  };
})(window);
