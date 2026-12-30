/* ==========================================================================
   智慧燃气监管平台 · 共享脚本 app.js
   图标 / 应用外壳 / 会话与角色 / 图表 / 交互工具
   依赖 data.js（window.GAS）
   ========================================================================== */
(function () {
  'use strict';
  var GAS = window.GAS;

  /* ======================================================================
     一、SVG 图标集
     ====================================================================== */
  var P = {
    home:    '<path d="M3 11.2 12 3l9 8.2V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    spark:   '<path d="M12 3l2.1 5.4L20 10.5l-5.9 2.1L12 18l-2.1-5.4L4 10.5l5.9-2.1z"/><path d="M19 3v3M17.5 4.5h3"/>',
    screen:  '<rect x="3" y="4" width="18" height="12" rx="1.6"/><path d="M8 20h8M12 16v4"/>',
    grid:    '<rect x="3" y="3" width="7.5" height="7.5" rx="1.4"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.4"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.4"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.4"/>',
    book:    '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H11a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4z"/><path d="M20 4.5A1.5 1.5 0 0 0 18.5 3H13a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h7z"/>',
    database:'<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/><path d="M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    brain:   '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1V4z"/>',
    users:   '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5.5a3 3 0 0 1 0 5.6"/><path d="M18 20a6 6 0 0 0-2.2-4.6"/>',
    wrench:  '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 21l-3 0-9.4-9.4a4 4 0 0 0-5-5z"/>',
    map:     '<path d="M9 3 3 5.5v15L9 18l6 3 6-2.5v-15L15 6z"/><path d="M9 3v15M15 6v15"/>',
    layers:  '<path d="M12 3 3 8l9 5 9-5z"/><path d="M3 13l9 5 9-5M3 17.5 12 22l9-4.5"/>',
    gauge:   '<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 14l4-4"/><circle cx="12" cy="18" r="1.4"/>',
    shield:  '<path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    truck:   '<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    route:   '<circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8.4 6H14a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h6.6"/>',
    chart:   '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    chat:    '<path d="M20 12a8 8 0 0 1-8 8H7l-4 3v-6a8 8 0 0 1 8-8h1a8 8 0 0 1 8 8z"/><path d="M9 11h6M9 15h4"/>',
    quote:   '<path d="M9 7H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3l-2 4h3l2-4V9a2 2 0 0 0-2-2z" transform="translate(3 3)"/><path d="M18 7h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3l-2 4h3l2-4V9a2 2 0 0 0-2-2z" transform="translate(-3 3)"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    image:   '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="M3 17l5-5 4 4 3-3 6 6"/>',
    nav:     '<circle cx="12" cy="12" r="9"/><path d="M16 8l-2.2 6.2L8 16l2.2-6.2z"/>',
    device:  '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    plan:    '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 3h6v3H9zM8 11h8M8 15h5"/>',
    heart:   '<path d="M12 20s-7-4.4-7-9.6A4.4 4.4 0 0 1 12 6.6 4.4 4.4 0 0 1 19 10.4C19 15.6 12 20 12 20z"/>',
    medal:   '<circle cx="12" cy="9" r="5"/><path d="M9 13.5 7 22l5-3 5 3-2-8.5"/>',
    flame:   '<path d="M12 22c4 0 6-2.6 6-6 0-4-3-5-3-9-2 1.6-3 3.2-3 5 0-1.6-1-2.4-1-4-2 2-3 4.2-3 6.4 0 3 1.6 4.4.4 5.6C9 19 8 18 8 16c-1.4 1-2 2.4-2 3.6C6 21 8 22 12 22z"/>',
    wallet:  '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14h2"/>',
    sync:    '<path d="M20 11a8 8 0 0 0-14-5L4 8"/><path d="M4 5v4h4"/><path d="M4 13a8 8 0 0 0 14 5l2-2"/><path d="M20 19v-4h-4"/>',
    code:    '<path d="M9 7 4 12l5 5M15 7l5 5-5 5"/>',
    api:     '<path d="M7 8 3.5 12 7 16M17 8l3.5 4L17 16M14 5l-4 14"/>',
    meta:    '<circle cx="12" cy="4.5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 6.5v4M12 10.5 6.2 17M12 10.5 17.8 17"/>',
    flow:    '<circle cx="5" cy="6" r="2.2"/><circle cx="5" cy="18" r="2.2"/><rect x="14" y="10.5" width="7" height="7" rx="1.6"/><path d="M7.2 6H11a2 2 0 0 1 2 2v6.5M7.2 18H11a2 2 0 0 0 2-2v-1.5"/>',
    alert:   '<path d="M12 3.5 22 20H2z"/><path d="M12 9v5M12 17.2v.3"/>',
    check:   '<path d="M4 12.5 9 17.5 20 6.5"/>',
    close:   '<path d="M6 6l12 12M18 6 6 18"/>',
    search:  '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
    bell:    '<path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7z"/><path d="M10.5 20a1.8 1.8 0 0 0 3 0"/>',
    logout:  '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 12H3M6 8l-4 4 4 4"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    arrow:   '<path d="M5 12h14M13 6l6 6-6 6"/>',
    down:    '<path d="M12 5v14M6 13l6 6 6-6"/>',
    plus:    '<path d="M12 5v14M5 12h14"/>',
    edit:    '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/>',
    eye:     '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>',
    filter:  '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    info:    '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.3"/>',
    send:    '<path d="M21 3 3 10.5l7 3 3 7z"/><path d="M21 3 10 13.5"/>',
    mic:     '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    camera:  '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.2"/>',
    upload:  '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 17v3h16v-3"/>',
    lock:    '<rect x="4.5" y="10" width="15" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    flame2:  '<path d="M12 3c0 4-5 5-5 10a5 5 0 0 0 10 0c0-3-2-4-3-6-1 2-2 2-2 4"/>'
  };
  function icon(name, size, cls) {
    var d = P[name] || P.info;
    var s = size || 18;
    return '<svg class="ic ' + (cls || '') + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  }

  /* ======================================================================
     二、会话 / 角色
     ====================================================================== */
  var SKEY = 'gas_platform_session_v1';
  var Store = {
    get: function () { try { return JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch (e) { return null; } },
    set: function (v) { try { localStorage.setItem(SKEY, JSON.stringify(v)); } catch (e) {} },
    clear: function () { try { localStorage.removeItem(SKEY); } catch (e) {} }
  };

  function login(personaId) {
    var p = GAS.personaById(personaId);
    if (!p) return false;
    var role = GAS.roleById(p.role);
    Store.set({ personaId: p.id, ts: Date.now() });
    return { persona: p, role: role };
  }
  function session() {
    var s = Store.get();
    if (!s) return null;
    var p = GAS.personaById(s.personaId);
    if (!p) return null;
    return { persona: p, role: GAS.roleById(p.role) };
  }
  function requireSession() {
    var s = session();
    if (!s) { location.replace('index.html'); return null; }
    return s;
  }

  /* ======================================================================
     三、应用外壳（顶栏 + 侧栏）
     ====================================================================== */
  var SIDE_GROUPS = [
    { t: '总览', items: [
      { id: 'home',      name: '首页门户',   file: 'home.html',      icon: 'home' },
      { id: 'cockpit',   name: '驾驶舱',     file: 'cockpit.html',   icon: 'screen' },
      { id: 'workbench', name: '业务工作台', file: 'workbench.html', icon: 'grid' }
    ] },
    { t: '三大业务场景', items: [
      { id: 'agents', name: '智能体中心', file: 'agents.html', icon: 'spark' },
      { id: 'scene-user', name: '用户服务', file: 'agents.html?scene=user', icon: 'users' },
      { id: 'scene-pipe', name: '管网运营', file: 'agents.html?scene=pipe', icon: 'map' },
      { id: 'scene-gas',  name: '气源组织', file: 'agents.html?scene=gas',  icon: 'layers' }
    ] },
    { t: '能力支撑', items: [
      { id: 'knowledge',   name: '知识库',     file: 'knowledge.html',   icon: 'book' },
      { id: 'databank',    name: '数据底座',   file: 'databank.html',    icon: 'database' },
      { id: 'atlas',       name: '检查图册',   file: 'atlas.html',       icon: 'check' },
      { id: 'ai-platform', name: 'AI能力底座', file: 'ai-platform.html', icon: 'brain' }
    ] }
  ];

  function topbar(active) {
    var s = session();
    var role = s ? s.role : { name: '未登录', sub: '' };
    var navHtml = GAS.nav.map(function (n) {
      return '<a href="' + n.file + '" class="' + (n.id === active ? 'on' : '') + '">' +
        icon(n.icon, 16) + '<span class="nt">' + n.name + '</span></a>';
    }).join('');
    return '<header class="topbar">' +
      '<a class="brand" href="home.html">' +
        '<span class="brand-mark">燃</span>' +
        '<span class="brand-txt"><b>智慧燃气监管平台</b><span>' + (role ? role.sub : '') + '</span></span>' +
      '</a>' +
      '<nav class="nav">' + navHtml + '</nav>' +
      '<div class="top-right">' +
        '<button class="icon-btn" title="通知">' + icon('bell', 17) + '</button>' +
        '<div class="role-chip" id="roleChip" title="切换身份">' +
          '<span class="av">' + (s ? s.persona.name.slice(0, 1) : '游') + '</span>' +
          '<span><b>' + (s ? s.persona.name : '未登录') + '</b><span> · ' + (s ? s.persona.title : '') + '</span></span>' +
        '</div>' +
        '<button class="icon-btn" id="logoutBtn" title="退出登录">' + icon('logout', 17) + '</button>' +
      '</div>' +
    '</header>';
  }

  function sidebar(active) {
    var g = SIDE_GROUPS.map(function (grp) {
      var items = grp.items.map(function (it) {
        return '<a class="side-link ' + (it.id === active ? 'on' : '') + '" href="' + it.file + '">' +
          '<span class="dot"></span>' + it.name + '</a>';
      }).join('');
      return '<div class="side-group"><div class="side-title">' + grp.t + '</div>' + items + '</div>';
    }).join('');
    return '<aside class="sidebar">' + g +
      '<div class="side-group" style="margin-top:auto"><div class="side-title">服务入口</div>' +
      '<a class="side-link" href="miniapp.html"><span class="dot"></span>19厅小程序（外部用户）</a></div>' +
      '</aside>';
  }

  function mountShell(active) {
    var s = requireSession();
    if (!s) return null;
    document.body.insertAdjacentHTML('afterbegin', '<div class="bg-orbs"><i></i><i></i><i></i><i></i></div>');
    var shell = document.createElement('div');
    shell.className = 'app';
    shell.innerHTML = topbar(active) + '<div class="shell">' + sidebar(active) +
      '<main class="main" id="main"></main></div>';
    document.body.appendChild(shell);
    var lo = document.getElementById('logoutBtn');
    if (lo) lo.onclick = function () { Store.clear(); location.href = 'index.html'; };
    var rc = document.getElementById('roleChip');
    if (rc) rc.onclick = function () { Store.clear(); location.href = 'index.html'; };
    return s;
  }

  /* ======================================================================
     四、通用 UI 工具
     ====================================================================== */
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function toast(msg, type) {
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = msg;
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('on'); });
    setTimeout(function () { el.classList.remove('on'); setTimeout(function () { el.remove(); }, 300); }, 2200);
  }

  function ensureMask() {
    if (qs('.mask')) return qs('.mask');
    var m = document.createElement('div'); m.className = 'mask';
    m.onclick = function () { closeAll(); };
    document.body.appendChild(m);
    return m;
  }
  function openDrawer(title, bodyHtml, footHtml) {
    ensureMask().classList.add('on');
    var d = qs('#gasDrawer');
    if (!d) {
      d = document.createElement('div'); d.className = 'drawer'; d.id = 'gasDrawer';
      document.body.appendChild(d);
    }
    d.innerHTML = '<div class="drawer-head"><h3>' + title + '</h3>' +
      '<button class="icon-btn" onclick="App.closeAll()">' + icon('close', 17) + '</button></div>' +
      '<div class="drawer-body">' + bodyHtml + '</div>' +
      (footHtml ? '<div class="drawer-foot">' + footHtml + '</div>' : '');
    requestAnimationFrame(function () { d.classList.add('on'); });
    return d;
  }
  function openModal(title, bodyHtml, footHtml, wide) {
    ensureMask().classList.add('on');
    var m = qs('#gasModal');
    if (!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'gasModal'; document.body.appendChild(m); }
    if (wide) m.style.width = 'min(920px,94vw)'; else m.style.width = '';
    m.innerHTML = '<div class="drawer-head"><h3>' + title + '</h3>' +
      '<button class="icon-btn" onclick="App.closeAll()">' + icon('close', 17) + '</button></div>' +
      '<div class="drawer-body">' + bodyHtml + '</div>' +
      (footHtml ? '<div class="drawer-foot">' + footHtml + '</div>' : '');
    requestAnimationFrame(function () { m.classList.add('on'); });
    return m;
  }
  function closeAll() {
    var m = qs('.mask'); if (m) m.classList.remove('on');
    var d = qs('#gasDrawer'); if (d) d.classList.remove('on');
    var md = qs('#gasModal'); if (md) md.classList.remove('on');
  }

  /* ======================================================================
     五、SVG 图表（纯字符串生成，可打印/自适应）
     ====================================================================== */
  function uid() { return 'u' + Math.random().toString(36).slice(2, 8); }

  /* 折线图：series=[{name,color,data:[]}], labels=[] */
  function lineChart(opt) {
    var w = 720, h = opt.height || 240, pl = 44, pr = 16, pt = 18, pb = 30;
    var labels = opt.labels || [];
    var series = opt.series || [];
    var all = series.reduce(function (a, s) { return a.concat(s.data); }, []);
    var max = opt.max != null ? opt.max : Math.max.apply(null, all) * 1.12;
    var min = opt.min != null ? opt.min : Math.min.apply(null, all) * 0.9;
    if (max === min) max = min + 1;
    var iw = w - pl - pr, ih = h - pt - pb;
    var x = function (i) { return pl + (labels.length <= 1 ? iw / 2 : iw * i / (labels.length - 1)); };
    var y = function (v) { return pt + ih - (v - min) / (max - min) * ih; };
    var g = '';
    /* 网格与Y轴刻度 */
    for (var t = 0; t <= 4; t++) {
      var yy = pt + ih * t / 4, val = max - (max - min) * t / 4;
      g += '<line x1="' + pl + '" y1="' + yy + '" x2="' + (w - pr) + '" y2="' + yy + '" stroke="#e3eaf5"/>';
      g += '<text x="' + (pl - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10.5" fill="#8595ad">' + (Math.round(val * 10) / 10) + '</text>';
    }
    /* X轴标签 */
    labels.forEach(function (lb, i) {
      if (labels.length > 10 && i % Math.ceil(labels.length / 7) !== 0 && i !== labels.length - 1) return;
      g += '<text x="' + x(i) + '" y="' + (h - 9) + '" text-anchor="middle" font-size="10.5" fill="#8595ad">' + esc(lb) + '</text>';
    });
    /* 参考线 */
    (opt.refs || []).forEach(function (r) {
      var ry = y(r.value);
      if (ry < pt || ry > pt + ih) return;
      g += '<line x1="' + pl + '" y1="' + ry + '" x2="' + (w - pr) + '" y2="' + ry + '" stroke="' + (r.color || '#f04438') + '" stroke-dasharray="5 4" stroke-width="1.4" opacity=".8"/>' +
        '<text x="' + (w - pr) + '" y="' + (ry - 4) + '" text-anchor="end" font-size="10.5" fill="' + (r.color || '#f04438') + '">' + esc(r.label || '') + '</text>';
    });
    /* 曲线 */
    series.forEach(function (s) {
      var pts = s.data.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ');
      if (opt.area !== false) {
        var area = pl + ',' + (pt + ih) + ' ' + pts + ' ' + x(s.data.length - 1) + ',' + (pt + ih);
        g += '<polygon points="' + area + '" fill="' + s.color + '" opacity=".08"/>';
      }
      g += '<polyline points="' + pts + '" fill="none" stroke="' + s.color + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' + (s.dash ? ' stroke-dasharray="6 4"' : '') + '/>';
      if (opt.dots) s.data.forEach(function (v, i) { g += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="2.6" fill="#fff" stroke="' + s.color + '" stroke-width="2"/>'; });
    });
    var legend = series.map(function (s) {
      return '<span style="display:inline-flex;align-items:center;gap:6px;margin-right:14px;font-size:11.5px;color:#45566f">' +
        '<i style="width:14px;height:3px;border-radius:2px;background:' + s.color + ';display:inline-block"></i>' + esc(s.name) + '</span>';
    }).join('');
    return '<div class="chart-wrap"><svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto">' + g + '</svg>' +
      '<div style="margin-top:6px">' + legend + '</div></div>';
  }

  /* 柱状图 */
  function barChart(opt) {
    var data = opt.data || [], w = 720, h = opt.height || 220, pl = 44, pr = 16, pt = 16, pb = 34;
    var max = opt.max != null ? opt.max : Math.max.apply(null, data.map(function (d) { return d.v; })) * 1.15;
    var iw = w - pl - pr, ih = h - pt - pb, n = data.length;
    var bw = Math.min(48, iw / n * 0.56);
    var g = '';
    for (var t = 0; t <= 4; t++) {
      var yy = pt + ih * t / 4;
      g += '<line x1="' + pl + '" y1="' + yy + '" x2="' + (w - pr) + '" y2="' + yy + '" stroke="#e3eaf5"/>' +
        '<text x="' + (pl - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10.5" fill="#8595ad">' + Math.round(max - max * t / 4) + '</text>';
    }
    data.forEach(function (d, i) {
      var cx = pl + iw * (i + 0.5) / n;
      var bh = (d.v / max) * ih;
      var col = d.color || (opt.grad ? 'url(#gb' + opt._id + ')' : '#1877ff');
      g += '<rect x="' + (cx - bw / 2) + '" y="' + (pt + ih - bh) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + col + '"/>';
      g += '<text x="' + cx + '" y="' + (pt + ih - bh - 6) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#45566f">' + d.v + '</text>';
      g += '<text x="' + cx + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="#8595ad">' + esc(d.k) + '</text>';
    });
    var defs = opt.grad ? '<defs><linearGradient id="gb' + opt._id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1877ff"/><stop offset="1" stop-color="#12c2e9"/></linearGradient></defs>' : '';
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto">' + defs + g + '</svg>';
  }

  /* 环形图 */
  function donut(opt) {
    var data = opt.data || [], size = 190, r = 70, cx = size / 2, cy = size / 2, sw = 22;
    var total = data.reduce(function (a, d) { return a + d.v; }, 0) || 1;
    var off = 0, g = '', C = 2 * Math.PI * r;
    data.forEach(function (d) {
      var len = C * d.v / total;
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (d.color || '#1877ff') + '" stroke-width="' + sw + '" stroke-dasharray="' + len + ' ' + (C - len) + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
      off += len;
    });
    var legend = data.map(function (d) {
      return '<div style="display:flex;align-items:center;gap:8px;font-size:12px;padding:3px 0">' +
        '<i style="width:9px;height:9px;border-radius:3px;background:' + (d.color || '#1877ff') + ';display:inline-block"></i>' +
        '<span style="flex:1;color:#45566f">' + esc(d.k) + '</span>' +
        '<b>' + Math.round(d.v / total * 1000) / 10 + '%</b></div>';
    }).join('');
    return '<div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap">' +
      '<svg viewBox="0 0 ' + size + ' ' + size + '" style="width:170px;height:170px;flex-shrink:0">' + g +
      '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#0d1a2e">' + (opt.center || '') + '</text>' +
      '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="#8595ad">' + (opt.centerSub || '') + '</text>' +
      '</svg><div style="flex:1;min-width:160px">' + legend + '</div></div>';
  }

  /* 仪表/进度环 */
  function ring(opt) {
    var size = opt.size || 120, r = size / 2 - 9, sw = 10, cx = size / 2, cy = size / 2;
    var C = 2 * Math.PI * r, pct = Math.max(0, Math.min(1, opt.pct));
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" style="width:' + size + 'px;height:' + size + 'px">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#e3eaf5" stroke-width="' + sw + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (opt.color || '#1877ff') + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-dasharray="' + (C * pct) + ' ' + C + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>' +
      '<text x="' + cx + '" y="' + (cy + 2) + '" text-anchor="middle" font-size="' + (size / 5.4) + '" font-weight="800" fill="#0d1a2e">' + (opt.text || Math.round(pct * 100) + '%') + '</text>' +
      '<text x="' + cx + '" y="' + (cy + size / 5.2) + '" text-anchor="middle" font-size="10.5" fill="#8595ad">' + (opt.sub || '') + '</text></svg>';
  }

  /* 横向条形 */
  function hbars(opt) {
    var data = opt.data || [];
    var max = Math.max.apply(null, data.map(function (d) { return d.v; })) || 1;
    return data.map(function (d) {
      var pct = d.v / max * 100;
      var col = d.color || 'linear-gradient(90deg,#1877ff,#12c2e9)';
      return '<div style="margin-bottom:11px">' +
        '<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px"><span>' + esc(d.k) + '</span><b>' + d.v + (opt.unit || '') + '</b></div>' +
        '<div class="pbar"><i style="width:' + pct + '%;background:' + col + '"></i></div></div>';
    }).join('');
  }

  function sparkline(data, color, h) {
    h = h || 34; var w = 160;
    var max = Math.max.apply(null, data), min = Math.min.apply(null, data);
    if (max === min) max = min + 1;
    var pts = data.map(function (v, i) {
      return (i * w / (data.length - 1)) + ',' + (h - (v - min) / (max - min) * (h - 6) - 3);
    }).join(' ');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:' + h + 'px">' +
      '<polyline points="' + pts + '" fill="none" stroke="' + (color || '#1877ff') + '" stroke-width="2"/>' +
      '<polygon points="0,' + h + ' ' + pts + ' ' + w + ',' + h + '" fill="' + (color || '#1877ff') + '" opacity=".1"/></svg>';
  }

  /* ======================================================================
     六、渲染公用片段
     ====================================================================== */
  function scenePill(scene, active) {
    return '<div class="scene-pill ' + (scene.id === active ? 'on' : '') + '" data-scene="' + scene.id + '">' +
      '<span class="sq" style="background:' + scene.color + '"></span>' + scene.name + '</div>';
  }

  function agentCard(a) {
    return '<a class="agent-card" href="agent.html?id=' + a.id + '">' +
      '<div class="ac-ico" style="background:' + a.color + '">' + icon(a.icon, 21) + '</div>' +
      '<h4>' + esc(a.name) + '</h4>' +
      '<p>' + esc(a.tagline) + '</p>' +
      '<div class="tags mt8">' + (a.funcs || []).slice(0, 3).map(function (f) { return '<span class="chip n">' + esc(f.n.length > 10 ? f.n.slice(0, 10) + '…' : f.n) + '</span>'; }).join('') + '</div>' +
      '<div class="ac-foot"><span class="fn">' + a.funcs.length + ' 项功能 · ' + esc((GAS.sceneById(a.scene) || {}).short || '') + '</span>' +
      '<span class="go">进入 ' + icon('arrow', 13) + '</span></div></a>';
  }

  function kpiCard(k, cls) {
    return '<div class="kpi ' + (cls || '') + '">' +
      '<div class="lb">' + esc(k.label) + '</div>' +
      '<div class="vl">' + esc(k.value) + '<small>' + esc(k.unit || '') + '</small></div>' +
      '<div class="dt">' + (k.target ? '目标 ' + esc(k.target) : (k.trend ? '<b class="' + (k.dir || 'up') + '">' + esc(k.trend) + '</b> 环比' : '—')) + '</div></div>';
  }

  function statusChip(status) {
    var m = { '达标': 'g', '通过': 'g', '已闭环': 'g', '正常': 'g', '关注': 'o', '临期': 'o', '待优化': 'o', '整改中': 'o', '异常': 'r', '未通过': 'r', '超期': 'r', '高风险': 'r', '重大': 'r', '较大': 'o', '一般': 'n', '缺失': 'r', '已推送': 'g' };
    return '<span class="chip ' + (m[status] || 'n') + '">' + esc(status) + '</span>';
  }

  /* ======================================================================
     导出
     ====================================================================== */
  window.App = {
    icon: icon, Store: Store, login: login, session: session, requireSession: requireSession,
    mountShell: mountShell, topbar: topbar, sidebar: sidebar,
    qs: qs, qsa: qsa, esc: esc, num: num, toast: toast,
    openDrawer: openDrawer, openModal: openModal, closeAll: closeAll,
    lineChart: lineChart, barChart: barChart, donut: donut, ring: ring, hbars: hbars, sparkline: sparkline,
    scenePill: scenePill, agentCard: agentCard, kpiCard: kpiCard, statusChip: statusChip, uid: uid
  };
  /* 兼容 HTML 内联 onclick 调用 */
  window.closeAll = closeAll;
  window.toast = toast;
})();
