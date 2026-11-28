/* ============================================================
   青柏蜀光 · 应用入口
   路由 / 导航 / 账号 / 全局事件
   ============================================================ */
(function (global) {
  'use strict';
  var Q = global.QBSG, U = Q.ui, DB = Q.DB;

  var NAV = [
    { key: 'home', name: '首页', icon: 'home' },
    { key: 'opensource', name: '开源共建', icon: 'code' },
    { key: 'forum', name: '社区论坛', icon: 'forum' },
    { key: 'cypress', name: '古柏数字平台', icon: 'tree' },
    { key: 'personal', name: '个人工作台', icon: 'user' }
  ];

  var LOGO = '<svg viewBox="0 0 24 24" fill="none" stroke="#E8CE86" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M12 21v-5"/><path d="M12 16c-4 0-7-2.3-7-5.7 0-1.9 1-3.3 2.4-4.3C6.9 4.4 9.2 3 12 3s5.1 1.4 6.6 3c1.4 1 2.4 2.4 2.4 4.3 0 3.4-3 5.7-7 5.7"/><path d="M9 21h6"/></svg>';

  /* ---------- 布局 ---------- */
  function header(active) {
    var auth = DB.get('auth') || { loggedIn: true };
    return '<header class="site-header"><div class="container header-inner">' +
      '<a class="brand" data-go="home">' +
        '<span class="brand-mark">' + LOGO + '</span>' +
        '<span><span class="brand-name">青柏蜀光</span><span class="brand-sub" style="display:block">Qingbai Shuguang</span></span>' +
      '</a>' +
      '<nav class="main-nav">' + NAV.map(function (n) {
        return '<a class="nav-link ' + (active === n.key ? 'active' : '') + '" data-go="' + n.key + '">' + n.name + '</a>';
      }).join('') + '</nav>' +
      '<div class="header-actions">' +
        (auth.loggedIn
          ? '<button class="btn btn-outline btn-sm" data-go="personal">' + U.avatar(auth.name || DB.get('user').name, { small: true }) + ' ' + U.esc(auth.name || DB.get('user').name) + '</button>'
          : '<button class="btn btn-outline btn-sm" data-open-auth="login">登录</button><button class="btn btn-primary btn-sm" data-open-auth="register">注册</button>') +
        '<button class="btn btn-primary btn-sm" data-open-composer="notice">' + U.ico('plus', 15) + ' 发布</button>' +
      '</div>' +
    '</div></header>';
  }

  function footer() {
    return '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
        '<div class="footer-brand"><div class="flex items-center gap-12">' +
          '<span class="brand-mark">' + LOGO + '</span><span class="brand-name">青柏蜀光</span></div>' +
          '<p>守护千年绿荫，传承中华文脉。以讲解队、研学课程、数字平台三位一体，让蜀道古柏常青常新。</p>' +
        '</div>' +
        '<div class="footer-col"><h4>探索平台</h4>' +
          '<a data-go="cypress">古柏档案</a><a data-go="cypress" data-tab="audio">语音导览</a><a data-go="cypress" data-tab="courses">研学课程</a><a data-go="cypress" data-tab="knowledge">知识库</a></div>' +
        '<div class="footer-col"><h4>参与共建</h4>' +
          '<a data-go="opensource">开源项目</a><a data-go="forum">社区论坛</a><a data-open-composer="idea">功能建议</a><a data-go="personal">个人工作台</a></div>' +
        '<div class="footer-col"><h4>关于我们</h4>' +
          '<a data-go="home">项目介绍</a><a data-go="cypress" data-tab="team">团队档案</a><a data-go="cypress" data-tab="culture">文化长廊</a><a data-go="home">联系我们</a></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>© 2026 青柏蜀光 · 开源共建项目</span>' +
        '<span>当前为可运行原型，数据保存在本地浏览器 · 古柏内容均为演示示例</span></div>' +
    '</div></footer>';
  }

  /* ---------- 账号弹窗 ---------- */
  Q.openAuth = function (mode) {
    var isLogin = mode === 'login';
    U.modal({
      title: isLogin ? '登录' : '注册账号',
      body: '<div class="field"><label class="label">' + (isLogin ? '昵称' : '设置昵称') + '</label>' +
          '<input class="input" id="auth-name" placeholder="输入你的昵称" value="' + U.esc(DB.get('user').name) + '"></div>' +
        (isLogin ? '' : '<div class="field"><label class="label">选择身份</label><select class="select" id="auth-role">' +
          '<option>学生</option><option>志愿者</option><option>开发者</option><option>教师 / 研究者</option></select></div>') +
        '<div class="hint">原型阶段：无需密码，填写昵称即可进入。数据仅保存在本地浏览器。</div>',
      foot: '<button class="btn btn-outline" data-modal-close>取消</button><button class="btn btn-primary" id="auth-submit">' + (isLogin ? '登录' : '注册并进入') + '</button>',
      onMount: function (m) {
        m.querySelector('#auth-submit').onclick = function () {
          var name = m.querySelector('#auth-name').value.trim();
          if (!name) { U.toast('请输入昵称', 'error'); return; }
          var u = DB.get('user'); u.name = name; DB.set('user', u);
          DB.set('auth', { loggedIn: true, name: name });
          U.closeModal(); Q.render(); U.toast(isLogin ? '登录成功' : '注册成功，欢迎加入！');
        };
      }
    });
  };

  /* ---------- 渲染 ---------- */
  Q.render = function () {
    var route = U.parseHash();
    var path = route.path;
    if (!Q.pages[path]) path = 'home';
    var app = document.getElementById('app');
    var html = header(path) +
      '<div class="page" id="page-root">' + Q.pages[path](route) + '</div>' +
      footer();
    app.innerHTML = html;

    /* 模块事件绑定 */
    if (path === 'forum') Q.bindForum(app);
    if (path === 'cypress') Q.bindCypress(app);
    if (path === 'personal') Q.bindPersonal(app);

    /* 全局链接 */
    bindGlobal(app);

    /* 更新标题 */
    var titles = { home: '首页', opensource: '开源共建', forum: '社区论坛', cypress: '古柏数字平台', personal: '个人工作台' };
    document.title = titles[path] + ' · 青柏蜀光';
    window.scrollTo(0, 0);
  };

  function bindGlobal(root) {
    root.querySelectorAll('[data-go]').forEach(function (el) {
      el.onclick = function (e) {
        e.preventDefault();
        var key = el.getAttribute('data-go');
        var tab = el.getAttribute('data-tab');
        U.go(key, tab ? { tab: tab } : {});
      };
    });
    root.querySelectorAll('[data-open-composer]').forEach(function (el) {
      el.onclick = function () { Q.openComposer(el.getAttribute('data-open-composer')); };
    });
    root.querySelectorAll('[data-open-auth]').forEach(function (el) {
      el.onclick = function () { Q.openAuth(el.getAttribute('data-open-auth')); };
    });
    root.querySelectorAll('[data-post]').forEach(function (el) {
      if (el.getAttribute('data-bound')) return;
      el.setAttribute('data-bound', '1');
      el.onclick = function (e) { e.stopPropagation(); U.go('forum', { post: el.getAttribute('data-post') }); };
    });
  }

  /* ---------- 启动 ---------- */
  function init() {
    if (!DB.get('auth')) DB.set('auth', { loggedIn: true, name: DB.get('user').name });
    window.addEventListener('hashchange', Q.render);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') U.closeModal(); });
    Q.render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
