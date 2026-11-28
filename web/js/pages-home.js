/* ============================================================
   青柏蜀光 · 首页 & 开源共建
   ============================================================ */
(function (global) {
  'use strict';
  var Q = global.QBSG, U = Q.ui, DB = Q.DB;

  /* 首页 Hero 插画：蜀道古柏意象 */
  function heroArt() {
    return '' +
    '<svg class="hero-art" viewBox="0 0 420 320" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#E8CE86" stop-opacity=".18"/><stop offset="1" stop-color="#E8CE86" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0d2b1c"/><stop offset="1" stop-color="#123b27"/></linearGradient>' +
        '<linearGradient id="hill2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1b5136"/><stop offset="1" stop-color="#0d2b1c"/></linearGradient>' +
        '<linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#6d4b2f"/><stop offset=".5" stop-color="#a87c4e"/><stop offset="1" stop-color="#5a3c25"/></linearGradient>' +
        '<radialGradient id="glow"><stop stop-color="#E8CE86" stop-opacity=".95"/><stop offset="1" stop-color="#E8CE86" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect width="420" height="320" fill="url(#sky)"/>' +
      '<circle cx="316" cy="82" r="70" fill="url(#glow)" opacity=".55"/>' +
      '<circle cx="316" cy="82" r="34" fill="#E8CE86" opacity=".92"/>' +
      '<path d="M0 232C60 196 118 214 176 190C238 164 300 182 360 158C390 146 408 150 420 154V320H0V232Z" fill="url(#hill1)"/>' +
      '<path d="M0 266C68 240 130 256 196 234C264 212 330 228 420 202V320H0V266Z" fill="url(#hill2)"/>' +
      /* 路面 */
      '<path d="M120 320C150 286 196 270 240 246C274 228 300 214 322 202" stroke="#E8CE86" stroke-opacity=".38" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      '<path d="M120 320C150 286 196 270 240 246C274 228 300 214 322 202" stroke="#E8CE86" stroke-opacity=".7" stroke-width="1.5" stroke-dasharray="6 8" fill="none"/>' +
      /* 左树 */
      '<path d="M84 288V156" stroke="url(#trunk)" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M84 200 58 176M84 184l24-22M84 224 54 204M84 210l28-20" stroke="#5a3c25" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="84" cy="146" rx="46" ry="34" fill="#256b47"/>' +
      '<ellipse cx="58" cy="164" rx="34" ry="24" fill="#2f8759"/>' +
      '<ellipse cx="110" cy="162" rx="32" ry="23" fill="#1b5136"/>' +
      '<ellipse cx="84" cy="122" rx="30" ry="22" fill="#43a46f" opacity=".88"/>' +
      /* 中树（主树） */
      '<path d="M214 296V118" stroke="url(#trunk)" stroke-width="18" stroke-linecap="round"/>' +
      '<path d="M214 182 178 150M214 166l34-30M214 216l-40-28M214 196l40-26" stroke="#6d4b2f" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="214" cy="104" rx="62" ry="44" fill="#1b5136"/>' +
      '<ellipse cx="178" cy="132" rx="46" ry="32" fill="#256b47"/>' +
      '<ellipse cx="250" cy="130" rx="44" ry="31" fill="#2f8759"/>' +
      '<ellipse cx="214" cy="74" rx="42" ry="30" fill="#43a46f" opacity=".9"/>' +
      '<ellipse cx="188" cy="88" rx="24" ry="17" fill="#5cb87f" opacity=".5"/>' +
      /* 右树 */
      '<path d="M352 304V186" stroke="url(#trunk)" stroke-width="12" stroke-linecap="round"/>' +
      '<ellipse cx="352" cy="176" rx="40" ry="30" fill="#1b5136"/>' +
      '<ellipse cx="326" cy="192" rx="30" ry="21" fill="#256b47"/>' +
      '<ellipse cx="378" cy="190" rx="28" ry="20" fill="#2f8759"/>' +
      '<ellipse cx="352" cy="156" rx="26" ry="18" fill="#43a46f" opacity=".85"/>' +
      /* 飞鸟 */
      '<path d="M120 70c6-6 12-6 18 0M144 60c5-5 10-5 15 0M108 92c4-4 8-4 12 0" stroke="#E8CE86" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>' +
    '</svg>';
  }

  /* ---------- 首页 ---------- */
  Q.pages.home = function () {
    var posts = DB.get('posts'), cypresses = DB.get('cypresses'), stats = DB.get('stats');
    var modules = [
      { key: 'opensource', icon: 'code', ic: 'green', title: '开源共建', desc: '代码公开透明，欢迎开发者共同开发、完善与持续迭代。', link: '查看项目', color: 'green' },
      { key: 'forum', icon: 'forum', ic: 'gold', title: '社区论坛', desc: '自由浏览、注册发帖、图文分享，评论回复与点赞互动。', link: '进入社区', color: 'gold' },
      { key: 'cypress', icon: 'tree', ic: 'green', title: '古柏数字平台', desc: '档案、文化、语音导览、知识库、讲解词库与研学课程。', link: '开始探索', color: 'green' },
      { key: 'personal', icon: 'user', ic: 'blue', title: '个人工作台', desc: '计划管理、任务管理、收藏与贡献记录，持续拓展。', link: '我的工作台', color: 'blue' }
    ];

    var html = '';
    /* Hero */
    html += '<div class="hero"><div class="container"><div class="hero-inner">' +
      '<div>' +
        '<div class="hero-eyebrow">' + U.ico('spark', 14) + ' 青少年护柏 · 数字传承平台</div>' +
        '<h1>青柏蜀光<br><span class="gold">让古柏说话</span></h1>' +
        '<p class="hero-lead">以「讲解队 · 研学课程 · 数字平台」三位一体，守护蜀道千年古柏，传承中华文脉。在这里，每一棵树都有自己的故事，每一个人都能成为传承者。</p>' +
        '<div class="hero-actions">' +
          '<button class="btn btn-gold btn-lg" data-go="cypress">' + U.ico('tree', 17) + ' 探索古柏平台</button>' +
          '<button class="btn btn-outline btn-lg" style="color:#fff;border-color:rgba(255,255,255,.45)" data-go="opensource">' + U.ico('code', 17) + ' 参与开源共建</button>' +
        '</div>' +
      '</div>' +
      '<div class="hero-visual">' + heroArt() +
        '<div class="hero-float f1">' + U.ico('tree', 16) + '<div><div class="small muted">在册古柏</div><strong>12,846 株</strong></div></div>' +
        '<div class="hero-float f2">' + U.ico('users', 16) + '<div><div class="small muted">参与志愿者</div><strong>1,200+ 人</strong></div></div>' +
      '</div>' +
    '</div></div></div>';

    /* 数据统计 */
    html += '<div class="container"><div class="stat-strip">' +
      '<div class="stat-item"><div class="stat-num">' + stats.talks + '<small>场</small></div><div class="stat-label">公益讲解</div></div>' +
      '<div class="stat-item"><div class="stat-num">' + stats.students + '<small>人</small></div><div class="stat-label">服务青少年</div></div>' +
      '<div class="stat-item"><div class="stat-num">' + stats.courses + '<small>门</small></div><div class="stat-label">研学课程</div></div>' +
      '<div class="stat-item"><div class="stat-num">' + (posts.length + 186) + '<small>篇</small></div><div class="stat-label">社区内容</div></div>' +
    '</div></div>';

    /* 四大模块 */
    html += '<section class="section container">' +
      U.sectionHead('四大模块，一体传承', '从代码共建到社区交流，从古柏档案到个人成长', '') +
      '<div class="grid grid-4">' + modules.map(function (m) {
        return '<div class="card card-hover module-card" data-go="' + m.key + '">' +
          '<div class="module-icon ' + m.ic + '">' + U.ico(m.icon, 22) + '</div>' +
          '<h3>' + m.title + '</h3><p>' + m.desc + '</p>' +
          '<span class="module-link">' + m.link + ' ' + U.ico('arrow', 14) + '</span>' +
        '</div>';
      }).join('') + '</div></section>';

    /* 古柏精选 + 社区新声 */
    var featured = cypresses.slice(0, 4);
    html += '<section class="section container" style="padding-top:8px"><div class="grid grid-2" style="grid-template-columns:1.15fr .85fr">' +
      '<div class="card card-flat" style="padding:22px">' +
        U.sectionHead('古柏精选', '穿越千年的绿色活化石', '<button class="btn btn-ghost btn-sm" data-go="cypress">查看全部 ' + U.ico('chevron', 13) + '</button>') +
        '<div class="grid grid-2">' + featured.map(function (c) {
          return '<div class="cypress-mini card-hover" data-cypress="' + c.id + '">' +
            '<div class="thumb ph ' + c.tone + '" data-label="' + U.esc(c.label) + '"><span class="badge badge-green" style="position:absolute;top:9px;left:9px">' + U.esc(c.cat) + '</span></div>' +
            '<div class="info"><h4>' + U.esc(c.name) + '</h4><p>' + U.esc(c.age) + ' · ' + U.esc(c.loc.split('·')[1] || '') + '</p></div>' +
          '</div>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="card card-flat" style="padding:22px">' +
        U.sectionHead('社区新声', '来自护柏一线的声音', '<button class="btn btn-ghost btn-sm" data-go="forum">更多 ' + U.ico('chevron', 13) + '</button>') +
        '<div class="mini-list">' + posts.slice(0, 5).map(function (p) {
          return '<div class="mini-item" data-post="' + p.id + '"><span class="mini-dot"></span><div>' +
            '<div class="mini-item-title clamp-2">' + U.esc(p.title) + '</div>' +
            '<div class="mini-meta">' + U.esc(p.author) + ' · ' + U.dateCN(p.date) + ' · ' + U.ico('heart', 11) + ' ' + p.likes + '</div>' +
          '</div></div>';
        }).join('') + '</div>' +
      '</div>' +
    '</div></section>';

    /* 近期活动 */
    var acts = DB.get('activities').slice(0, 3);
    html += '<section class="section container" style="padding-top:8px">' +
      U.sectionHead('近期活动', '讲解队、研学课程与团队行动', '') +
      '<div class="timeline card card-flat" style="padding:24px 26px">' + acts.map(function (a) {
        return '<div class="tl-item"><div class="tl-date">' + a.date + '</div><h4>' + U.esc(a.title) + '</h4><p>' + U.esc(a.desc) + ' · ' + U.esc(a.team) + ' · ' + a.members + ' 人参与</p></div>';
      }).join('') + '</div></section>';

    /* CTA */
    html += '<section class="section container" style="padding-top:8px"><div class="cta-banner">' +
      '<h2>青柏传薪火，蜀光照青春</h2>' +
      '<p>这是一堂行走的思政课，更是一场青春的接力。加入我们，让蜀道古柏常青常新。</p>' +
      '<div class="mt-24 flex gap-12 wrap"><button class="btn btn-gold btn-lg" data-go="forum">' + U.ico('forum', 17) + ' 加入社区</button>' +
      '<button class="btn btn-outline btn-lg" style="color:#fff;border-color:rgba(255,255,255,.45)" data-go="opensource">' + U.ico('code', 17) + ' 成为共建者</button></div>' +
    '</div></section>';

    return html;
  };

  /* ---------- 开源共建 ---------- */
  Q.pages.opensource = function (ctx) {
    var repos = DB.get('repositories'), contributors = DB.get('contributors');
    var devPosts = DB.get('posts').filter(function (p) { return p.board === 'dev' || p.board === 'idea'; });

    var html = U.pageBanner('开源共建', '代码公开、协同开发、持续迭代 —— 让技术成为文化传承的接力棒。',
      '<a data-go="home">首页</a> / 开源共建');

    html += '<section class="section container">' +
      U.sectionHead('参与中的项目', '所有代码公开可查看，欢迎 Fork、提 Issue 与 Pull Request', '') +
      '<div class="grid grid-2">' + repos.map(function (r) {
        return '<div class="card card-hover repo-card">' +
          '<div class="repo-top"><div class="repo-icon">' + U.ico('code', 20) + '</div>' +
          '<div><div class="repo-name">' + U.esc(r.name) + '</div><div class="small muted">qingbai-shuguang / ' + U.esc(r.name) + '</div></div></div>' +
          '<div class="repo-desc">' + U.esc(r.desc) + '</div>' +
          '<div class="repo-stats"><span>' + U.ico('star', 13) + ' ' + r.stars + '</span><span>⑂ ' + r.forks + '</span><span>⟲ ' + r.prs + ' PR</span><span class="ml-auto">' + U.ico('clock', 12) + ' ' + r.updated + '</span></div>' +
          '<div class="mt-12 flex items-center gap-8 small muted"><span class="lang-dot" style="background:' + r.langColor + '"></span>' + U.esc(r.lang) + '</div>' +
        '</div>';
      }).join('') + '</div></section>';

    html += '<section class="section container" style="padding-top:8px">' +
      U.sectionHead('如何参与共建', '四种方式，总有一种适合你', '') +
      '<div class="grid grid-4">' +
        '<div class="card step-card"><div class="step-num">1</div><h4>提功能建议</h4><p>在社区论坛发帖，或提交 Issue，告诉我们你想要什么。</p></div>' +
        '<div class="card step-card"><div class="step-num">2</div><h4>认领开发任务</h4><p>在「开源共建」板块认领任务，Fork 项目开始动手。</p></div>' +
        '<div class="card step-card"><div class="step-num">3</div><h4>补充内容</h4><p>古柏档案、讲解词、研学课程，欢迎专业校对与补充。</p></div>' +
        '<div class="card step-card"><div class="step-num">4</div><h4>提交改进</h4><p>发起 Pull Request，维护者审核后合并，持续迭代。</p></div>' +
      '</div></section>';

    html += '<section class="section container" style="padding-top:8px"><div class="grid grid-2" style="grid-template-columns:1fr 1.2fr">' +
      '<div class="card card-flat">' +
        U.sectionHead('贡献者', '每一个名字都值得被记住', '') +
        contributors.map(function (c) {
          return '<div class="contrib-item">' + U.avatar(c.name, { small: true, gold: c.color === 'gold' }) +
            '<div class="contrib-body"><div class="t"><strong>' + U.esc(c.name) + '</strong> <span class="tag">' + U.esc(c.role) + '</span></div>' +
            '<div class="m">' + U.esc(c.handle) + ' · 贡献 ' + c.items + ' 次</div></div></div>';
        }).join('') +
      '</div>' +
      '<div class="card card-flat">' +
        U.sectionHead('共建任务与建议', '正在讨论中的开发议题', '<button class="btn btn-outline btn-sm" data-open-post="p4">查看任务帖</button>') +
        '<div class="mini-list">' + devPosts.map(function (p) {
          return '<div class="mini-item" data-post="' + p.id + '"><span class="mini-dot"></span><div>' +
            '<div class="mini-item-title clamp-2">' + U.esc(p.title) + '</div>' +
            '<div class="mini-meta">' + U.esc(p.author) + ' · ' + p.likes + ' 赞 · ' + p.views + ' 浏览</div></div></div>';
        }).join('') + '</div>' +
        '<div class="mt-24"><button class="btn btn-primary btn-block" data-open-composer="dev">' + U.ico('plus', 16) + ' 发起共建议题</button></div>' +
      '</div>' +
    '</div></section>';

    html += '<section class="section container" style="padding-top:8px"><div class="cta-banner">' +
      '<h2>持续迭代，而不是一次性开发</h2>' +
      '<p>开源不只是公开代码，更是公开一种共同建设、共同守护的可能。期待你的第一行代码。</p>' +
      '<div class="mt-24"><button class="btn btn-gold btn-lg" data-open-composer="idea">' + U.ico('spark', 17) + ' 提出功能建议</button></div>' +
    '</div></section>';

    return html;
  };
})(window);
