/* ============================================================
   青柏蜀光 · 核心工具
   ============================================================ */
(function (global) {
  'use strict';
  var Q = global.QBSG = global.QBSG || {};

  /* ---------- HTML 转义 ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ---------- 图标（内联 SVG） ---------- */
  var paths = {
    tree: '<path d="M12 22v-5"/><path d="M12 17c-4 0-7-2.5-7-6 0-2 1-3.5 2.5-4.5C6.5 4.5 9 3 12 3s5.5 1.5 6.5 3.5C20 7.5 21 9 21 11c0 3.5-3 6-7 6"/><path d="M9 22h6"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M10 21v-6h4v6"/>',
    code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m13 5-2 14"/>',
    forum: '<path d="M20 15a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3z"/><path d="M8 9h8M8 13h5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    heart: '<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1z"/>',
    comment: '<path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/>',
    eye: '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
    play: '<path d="M7 4.5v15l13-7.5z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    pin: '<path d="M12 21v-7"/><path d="M8 3h8l-1 6 3 3H6l3-3z"/>',
    location: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><path d="M16 5.5a3.5 3.5 0 0 1 0 7"/><path d="M17 14.7c3 .6 5 2.3 5 5.3"/>',
    book: '<path d="M4 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4z"/><path d="M20 4h-3a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h3z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
    star: '<path d="m12 2.5 2.9 6 6.6 1-4.8 4.7 1.1 6.6-5.8-3.1-5.8 3.1 1.1-6.6-4.8-4.7 6.6-1z"/>',
    spark: '<path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h13l-3 4 3 4H5"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>'
  };

  function ico(name, size, extra) {
    var p = paths[name] || paths.spark;
    var s = size || 16;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' + (extra ? ' ' + extra : '') + '>' + p + '</svg>';
  }

  /* ---------- 路由 ---------- */
  function parseHash() {
    var h = (location.hash || '#/home').replace(/^#\/?/, '');
    var qi = h.indexOf('?');
    var path = qi >= 0 ? h.slice(0, qi) : h;
    var params = {};
    if (qi >= 0) {
      h.slice(qi + 1).split('&').forEach(function (kv) {
        if (!kv) return;
        var i = kv.indexOf('=');
        var k = i >= 0 ? kv.slice(0, i) : kv;
        var v = i >= 0 ? kv.slice(i + 1) : '';
        try { params[decodeURIComponent(k)] = decodeURIComponent(v); } catch (e) {}
      });
    }
    return { path: path || 'home', params: params };
  }
  function go(path, params) {
    var qs = '';
    if (params && Object.keys(params).length) {
      qs = '?' + Object.keys(params).map(function (k) {
        return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
      }).join('&');
    }
    location.hash = '#/' + path + qs;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function withParams(path, params) {
    var p = Object.assign({}, params || {});
    return go(path, p);
  }

  /* ---------- 提示 ---------- */
  function toast(msg, type) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' error' : '');
    el.innerHTML = (type === 'error' ? '⚠️ ' : '✓ ') + esc(msg);
    wrap.appendChild(el);
    setTimeout(function () { el.style.opacity = '0'; el.style.transform = 'translateX(20px)'; el.style.transition = 'all .25s'; }, 2600);
    setTimeout(function () { el.remove(); }, 3000);
  }

  /* ---------- 模态框 ---------- */
  function modal(opts) {
    closeModal();
    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML =
      '<div class="modal ' + (opts.wide ? 'modal-wide' : '') + '">' +
        '<div class="modal-head"><h3>' + esc(opts.title || '') + '</h3>' +
        '<button class="btn-icon" data-modal-close>' + ico('close', 18) + '</button></div>' +
        '<div class="modal-body">' + (opts.body || '') + '</div>' +
        (opts.foot !== null ? '<div class="modal-foot">' + (opts.foot || '<button class="btn btn-outline" data-modal-close>关闭</button>') + '</div>' : '') +
      '</div>';
    overlay.addEventListener('click', function (e) { if (e.target === overlay || e.target.closest('[data-modal-close]')) closeModal(); });
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    if (opts.onMount) opts.onMount(overlay);
    return overlay;
  }
  function closeModal() {
    var m = document.querySelector('.modal-overlay');
    if (m) m.remove();
    document.body.style.overflow = '';
  }
  function confirm(msg, cb) {
    modal({
      title: '请确认',
      body: '<p style="font-size:15px;line-height:1.8">' + esc(msg) + '</p>',
      foot: '<button class="btn btn-outline" data-modal-close>取消</button><button class="btn btn-danger" id="confirm-yes">确认</button>',
      onMount: function (m) {
        m.querySelector('#confirm-yes').onclick = function () { closeModal(); cb(); };
      }
    });
  }

  /* ---------- 通用小组件 ---------- */
  function avatar(text, opts) {
    opts = opts || {};
    var cls = 'avatar' + (opts.small ? ' avatar-sm' : '') + (opts.large ? ' avatar-lg' : '') + (opts.gold ? ' avatar-gold' : '');
    return '<div class="' + cls + '">' + esc((text || '青').slice(0, 1)) + '</div>';
  }
  function badge(text, type) { return '<span class="badge badge-' + (type || 'green') + '">' + esc(text) + '</span>'; }
  function empty(title, desc, iconName) {
    return '<div class="empty"><div class="empty-icon">' + (iconName || '🍃') + '</div><div class="empty-title">' + esc(title) + '</div>' + (desc ? '<div class="small">' + esc(desc) + '</div>' : '') + '</div>';
  }
  function sectionHead(title, sub, action) {
    return '<div class="section-head"><div><div class="section-title"><h2>' + esc(title) + '</h2></div>' +
      (sub ? '<div class="section-sub">' + esc(sub) + '</div>' : '') + '</div>' + (action || '') + '</div>';
  }
  function pageBanner(title, desc, crumb) {
    return '<div class="page-banner"><div class="container">' +
      (crumb ? '<div class="breadcrumb">' + crumb + '</div>' : '') +
      '<h1>' + esc(title) + '</h1><p>' + esc(desc) + '</p></div></div>';
  }
  function ph(tone, label, cls) {
    return '<div class="ph ' + (tone || '') + ' ' + (cls || '') + '" data-label="' + esc(label || '') + '"></div>';
  }
  function dateCN(s) {
    if (!s) return '';
    var p = s.split('-');
    return p.length === 3 ? (p[1].replace(/^0/, '') + '月' + p[2].replace(/^0/, '') + '日') : s;
  }
  function favs() { return Q.DB.get('favorites') || []; }
  function toggleFav(id) {
    var list = favs(), i = list.indexOf(id);
    if (i >= 0) { list.splice(i, 1); Q.DB.set('favorites', list); toast('已取消收藏'); return false; }
    list.push(id); Q.DB.set('favorites', list); toast('已加入收藏'); return true;
  }

  /* ---------- 导出 ---------- */
  Q.ui = {
    esc: esc, ico: ico, go: go, withParams: withParams, parseHash: parseHash,
    toast: toast, modal: modal, closeModal: closeModal, confirm: confirm,
    avatar: avatar, badge: badge, empty: empty, sectionHead: sectionHead,
    pageBanner: pageBanner, ph: ph, dateCN: dateCN, favs: favs, toggleFav: toggleFav
  };
  Q.pages = Q.pages || {};
})(window);
