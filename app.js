/* وثيق — أرشيف الدورات الذكي | مركز التعليم المستمر · شعبة التدريب · جامعة الأنبار */
(function () {
  'use strict';

  /* ---------- الثوابت ---------- */
  var CATS = ['علمي', 'إنساني', 'تطبيقي', 'هندسي', 'زراعي', 'طبي', 'متعدد'];
  var FEES = ['مجانية', 'غير مجانية'];
  var TONES = {
    'تطبيقي': ['#D9EEF3', '#BFE2EA', '#0B5563'], 'إنساني': ['#F6EAD9', '#EDD6B6', '#6E4512'],
    'علمي': ['#DCE5F7', '#C3D3F2', '#1E3A8A'], 'هندسي': ['#E4E0F5', '#CFC7EE', '#4A3A8C'],
    'زراعي': ['#DDF1E2', '#C1E4CB', '#1F5F32'], 'طبي': ['#F6E1E6', '#EDC6D0', '#7F1D3A'], 'متعدد': ['#E3E8EF', '#CAD3E0', '#334155']
  };
  var MONTHS = ['', 'كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];
  var DEFAULT_MODEL = 'claude-sonnet-5-5';
  var DEFAULT_GEMINI = 'gemini-3.8-flash';
  var K_COURSES = 'wathiq.courses.v1', K_SET = 'wathiq.settings.v1';

  /* ---------- التخزين ---------- */
  function load(key, def) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function store(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { toast('تعذّر الحفظ: مساحة التخزين ممتلئة'); return false; } }
  var courses = load(K_COURSES, []);
  var settings = Object.assign({ provider: 'gemini', geminiKey: '', geminiModel: DEFAULT_GEMINI, apiKey: '', model: DEFAULT_MODEL, sound: true }, load(K_SET, {}));
  function activeKey() { return settings.provider === 'gemini' ? settings.geminiKey : settings.apiKey; }
  function saveCourses() { return store(K_COURSES, courses); }
  function saveSettings() { store(K_SET, settings); }

  /* ---------- أدوات ---------- */
  var app = document.getElementById('app');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function digits(s) { return String(s == null ? '' : s).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }); }
  function num(v) { return parseInt(digits(v).replace(/[^0-9]/g, ''), 10) || 0; }
  function uid() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function lectCount(c) { return c.lc !== undefined && c.lc !== '' ? num(c.lc) : (c.lect || []).length; }
  function numDate(c) { return [c.num, c.date].filter(Boolean).map(esc).join(' · '); }
  var ICON = {
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    cam: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="4"/></svg>',
    gal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/></svg>',
    home: '<path d="M3 11l9-7 9 7v9H3z"/>', arch: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    stats: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', set: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>',
    pen: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B1220" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    xl: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B1220" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 8l6 8M15 8l-6 8"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DBE3FF" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    tick: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>'
  };
  function svgNav(p) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }

  /* ---------- الأصوات ---------- */
  var ac = null;
  function ctx() {
    if (!settings.sound) return null;
    try { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ac = ac || new AC(); if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; }
  }
  function blip(f, at, vol, dec, type) {
    var a = ctx(); if (!a) return;
    try {
      var t = a.currentTime + (at || 0), o = a.createOscillator(), g = a.createGain();
      o.type = type || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dec + 0.05);
    } catch (e) {}
  }
  function glide(f0, f1, at, dur, vol) {
    var a = ctx(); if (!a) return;
    try {
      var t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.1);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.15);
    } catch (e) {}
  }
  var sfx = {
    tap: function () { blip(1046, 0, 0.03, 0.06); },
    nav: function () { blip(660, 0, 0.05, 0.09); blip(880, 0.07, 0.05, 0.12); },
    back: function () { blip(784, 0, 0.05, 0.09); blip(587, 0.07, 0.05, 0.12); },
    ok: function () { [523.25, 659.25, 783.99].forEach(function (f, i) { blip(f, i * 0.09, 0.05, 0.2); }); },
    save: function () { blip(659, 0, 0.05, 0.1); blip(988, 0.08, 0.05, 0.25); },
    err: function () { blip(330, 0, 0.05, 0.15); blip(262, 0.12, 0.05, 0.25); },
    shutter: function () {
      var a = ctx(); if (!a) return;
      try {
        var n = Math.floor(a.sampleRate * 0.07), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
        for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
        var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
        f.type = 'lowpass'; f.frequency.value = 3000; g.gain.value = 0.18; s.buffer = b; s.connect(f); f.connect(g); g.connect(a.destination); s.start();
      } catch (e) {}
    },
    intro: function () {
      blip(523.25, 0.14, 0.05, 0.2); blip(659.25, 0.6, 0.05, 0.2);
      glide(440, 880, 0.95, 0.3, 0.02);
      blip(98, 1.25, 0.09, 0.25); glide(880, 1318.5, 1.8, 0.3, 0.018); blip(1318.5, 1.85, 0.012, 0.28);
      blip(1760, 2.2, 0.02, 0.05); blip(2093, 2.68, 0.025, 0.03);
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { blip(f, 2.5 + i * 0.04, 0.025, 0.36, 'triangle'); });
    }
  };
  var laser = null;
  function laserStart() {
    var a = ctx(); if (!a) return;
    try {
      laserStop();
      var t = a.currentTime, out = a.createGain();
      out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.5, t + 0.6); out.connect(a.destination);
      var len = a.sampleRate * 2, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      var noise = a.createBufferSource(); noise.buffer = buf; noise.loop = true;
      var bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.value = 1500;
      var ng = a.createGain(); ng.gain.value = 0.03;
      var lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 1 / 3.6; lg.gain.value = 700; lfo.connect(lg); lg.connect(bp.frequency);
      noise.connect(bp); bp.connect(ng); ng.connect(out);
      var pad = a.createOscillator(), pg = a.createGain(); pad.frequency.value = 523.25; pg.gain.value = 0.012; pad.connect(pg); pg.connect(out);
      [noise, lfo, pad].forEach(function (n) { n.start(t); });
      var notes = [1318.5, 1568, 1760, 1568], k = 0;
      laser = { out: out, nodes: [noise, lfo, pad], tick: setInterval(function () { blip(notes[k++ % 4], 0, 0.008, 0.18); }, 700) };
    } catch (e) {}
  }
  function laserStop() {
    if (!laser) return;
    clearInterval(laser.tick);
    try { var t = ac.currentTime; laser.out.gain.cancelScheduledValues(t); laser.out.gain.setValueAtTime(Math.max(laser.out.gain.value, 0.0002), t); laser.out.gain.exponentialRampToValueAtTime(0.0001, t + 0.4); laser.nodes.forEach(function (n) { n.stop(t + 0.45); }); } catch (e) {}
    laser = null;
  }

  /* ---------- إشعار ونافذة ---------- */
  var toastT;
  function toast(msg) { var el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 2600); }
  function confirmBox(msg, okLabel, onOk, onNo) {
    var m = document.getElementById('modal');
    m.innerHTML = '<div class="box" role="dialog" aria-modal="true"><p>' + esc(msg) + '</p><div class="acts"><button class="btn-main press" data-a="ok">' + esc(okLabel) + '</button><button class="btn-sec press" data-a="no">إلغاء</button></div></div>';
    m.classList.add('show');
    m.onclick = function (e) { var b = e.target.closest('button'); if (!b && e.target !== m) return; m.classList.remove('show'); if (b && b.dataset.a === 'ok') onOk(); else if (onNo) onNo(); };
  }

  /* ---------- التنقل ---------- */
  var ORDER = ['home', 'scan', 'review', 'archive', 'stats', 'settings', 'edit'];
  var state = { screen: 'home', dir: 'fwd', filter: 'الكل', q: '', draft: null, editId: null, image: null };
  var history = [];
  function go(screen, opts) {
    opts = opts || {};
    var dir = ORDER.indexOf(screen) >= ORDER.indexOf(state.screen) ? 'fwd' : 'back';
    if (!opts.silent) (dir === 'fwd' ? sfx.nav : sfx.back)();
    if (state.screen !== 'scan' && screen !== state.screen && !opts.replace) history.push(state.screen);
    if (state.screen === 'scan' && screen !== 'scan') laserStop();
    state.screen = screen; state.dir = dir;
    render();
    window.scrollTo(0, 0);
  }
  function goBack() {
    if (document.getElementById('modal').classList.contains('show')) { document.getElementById('modal').classList.remove('show'); return true; }
    if (state.screen === 'home') return false;
    if (state.screen === 'scan') { abortRead(); }
    var prev = history.pop() || 'home';
    if (prev === 'scan' || prev === 'review' && state.screen === 'review') prev = 'home';
    go(prev, { replace: true });
    return true;
  }

  /* ---------- القوالب ---------- */
  function navBar(active) {
    var items = [['home', 'الرئيسية', ICON.home], ['archive', 'الأرشيف', ICON.arch], ['stats', 'الإحصائيات', ICON.stats], ['settings', 'الإعدادات', ICON.set]];
    return '<nav class="nav" aria-label="التنقل الرئيسي">' + items.map(function (it) {
      return '<button class="press' + (active === it[0] ? ' on' : '') + '" data-go="' + it[0] + '"' + (active === it[0] ? ' aria-current="page"' : '') + '>' + svgNav(it[2]) + it[1] + '</button>';
    }).join('') + '</nav>';
  }
  function courseCard(c) {
    var t = TONES[c.cat] || TONES['علمي'];
    return '<button class="course press" data-edit="' + esc(c.id) + '" style="background:' + t[0] + '">' +
      '<span class="strip" style="background:' + t[1] + ';color:' + t[2] + '"><span style="display:flex;gap:6px;align-items:center"><b class="tag">' + esc(c.cat || 'بدون تصنيف') + '</b>' +
      (c.fee ? '<span class="pill ' + (c.fee === 'مجانية' ? 'free' : 'paid') + '">' + esc(c.fee) + '</span>' : '') + '</span><span>' + numDate(c) + '</span></span>' +
      '<span class="body"><span class="name">' + esc(c.name || 'دورة بدون اسم') + '</span><span class="meta">' +
      '<span><small>تاريخ الدورة</small>' + esc(c.cdate || '—') + '</span><span><small>المحاضرون</small>' + lectCount(c) + '</span><span><small>الحضور</small>' + esc(c.att || '0') + '</span></span>' +
      '<span class="edit">' + ICON.pen + 'فتح للتعديل</span></span></button>';
  }
  function glyphSVG() {
    return '<svg class="glyph" viewBox="0 0 110 110" aria-hidden="true"><defs><linearGradient id="hmGlow" gradientUnits="userSpaceOnUse" x1="0" y1="-1.8" x2="0" y2="1.6"><stop offset="0" stop-color="#8FB0FF" stop-opacity="0"/><stop offset="1" stop-color="#8FB0FF" stop-opacity=".6"/></linearGradient></defs>' +
      '<g transform="translate(55 44) rotate(45) scale(20)">' +
      '<line x1=".45" y1="-4" x2=".45" y2="5" stroke="#fff" stroke-opacity=".22" stroke-width=".04"/><line x1="1" y1="-4" x2="1" y2="5" stroke="#fff" stroke-opacity=".22" stroke-width=".04"/>' +
      '<rect class="hm-glow" x=".45" y="-1.8" width=".55" height="3.4" fill="url(#hmGlow)" opacity="0"/>' +
      '<path class="hm-head" d="M-1 -1H1V1H-1Z M-.25 -.25V.25H.25V-.25Z" fill="#fff" fill-rule="evenodd"/>' +
      '<rect class="hm-outline" x="-1" y="-1" width="2" height="2" fill="none" stroke="#fff" stroke-width=".05" stroke-dasharray="8" opacity="0"/>' +
      '<g class="hm-slide"><rect class="hm-tail" x=".45" y="1" width=".55" height="1.4" fill="#6E98FF"/><g transform="translate(.725 1.7) rotate(-45) scale(.02)"><polygon class="hm-play" points="-6,-9 -6,9 10,0" fill="#FFC828" opacity="0"/></g></g></g></svg>';
  }

  function vHome() {
    var att = courses.reduce(function (a, c) { return a + num(c.att); }, 0);
    var lec = courses.reduce(function (a, c) { return a + lectCount(c); }, 0);
    var last = courses.slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); })[0];
    return '<div class="screen">' +
      '<header class="band home-head">' + glyphSVG() +
      '<img class="uoa-big" src="img/uoa-white.png" alt="شعار جامعة الأنبار">' +
      '<div class="seal-row"><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="64" height="64"><div><b>مركز التعليم المستمر</b><span>شعبة التدريب</span></div></div>' +
      '<div style="display:flex;flex-direction:column"><h1 style="margin:0"><button class="glyph-btn press" data-act="replay" aria-label="وثيق — إعادة عرض الافتتاحية"><span class="sr">وثيق</span></button></h1>' +
      '<div class="tag-row"><p>أرشيف الدورات الذكي</p><small>م.م.تيسير الراوي</small></div></div>' +
      '<div class="stats3"><button class="press" data-go="archive"><strong>' + courses.length + '</strong><small>دورة مؤرشفة ‹</small></button>' +
      '<button class="press" data-go="archive"><strong>' + att + '</strong><small>مشاركاً</small></button>' +
      '<button class="press" data-go="archive"><strong>' + lec + '</strong><small>محاضرين</small></button></div></header>' +
      '<section class="section"><h2>قراءة كتاب أمر جامعي جديد</h2><div class="tiles">' +
      '<button class="tile press" data-act="camera"><span class="ring" aria-hidden="true"></span><span class="in"><span class="ic">' + ICON.cam + '</span><span><b>تصوير الكتاب</b><small>التقاط صورة الأمر</small></span></span></button>' +
      '<button class="tile rev press" data-act="gallery"><span class="ring" aria-hidden="true"></span><span class="in"><span class="ic">' + ICON.gal + '</span><span><b>من الاستوديو</b><small>رفع صورة محفوظة</small></span></span></button>' +
      '</div></section>' +
      '<section class="section"><h2>آخر ما تمت أرشفته<button class="press" data-go="archive">عرض الكل</button></h2>' +
      (last ? courseCard(last) : '<div class="empty">لا توجد دورات بعد. صوّر أول كتاب أمر جامعي للبدء.</div>') +
      '<button class="btn-sec press" data-act="manual" style="align-self:center;margin-top:4px">إدخال دورة يدوياً</button>' +
      '</section></div>';
  }

  function vScan() {
    return '<div class="scan no-nav">' +
      '<div class="band-row"><button class="ico-back press" data-act="cancel-scan" aria-label="إلغاء">' + '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div style="display:flex;flex-direction:column;align-items:center"><b>مسح كتاب الأمر</b><small style="display:flex;align-items:center;gap:6px;color:#DBE3FF"><span class="eq"><i style="height:6px"></i><i style="height:12px"></i><i style="height:8px"></i></span>مسح ليزري</small></div>' +
      '<img src="img/uoa-white.png" alt="شعار جامعة الأنبار" width="38" height="44" style="object-fit:contain"></div>' +
      '<div class="scan-frame"><div class="scan-img"><img src="' + (state.image ? state.image.preview : '') + '" alt="صورة كتاب الأمر"><div class="laser"></div><i class="corner c1"></i><i class="corner c2"></i><i class="corner c3"></i><i class="corner c4"></i></div></div>' +
      '<div class="steps"><div class="step"><span class="dot-ok">' + ICON.tick + '</span>تجهيز الصورة</div>' +
      '<div class="step"><span class="dot-wait"></span><span id="scan-msg">قراءة العدد والتاريخ ومتن الأمر…</span></div><div class="bar"><i></i></div></div></div>';
  }

  function vReview(isNew) {
    var c = state.draft;
    var t = TONES[c.cat] || ['#FFFFFF', '#E8EEFB', '#1E3A8A'];
    var fields = [['num', 'العدد', 0], ['date', 'التاريخ', 0], ['cdate', 'تاريخ الدورة', 0], ['dur', 'المدة', 0], ['lc', 'المحاضرون', 0], ['att', 'الحضور', 0], ['place', 'مكان الإقامة', 1]];
    return '<div class="screen no-nav">' +
      '<header class="band" style="padding-bottom:52px;border-radius:0"><div class="band-row"><button class="ico-back press" data-act="back" aria-label="رجوع">' + ICON.back + '</button>' +
      '<div style="flex:1"><h1 style="font-size:18px">' + (isNew ? 'مراجعة البيانات' : 'تعديل بيانات الدورة') + '</h1><div class="sub">' + (isNew ? 'تمت القراءة · يرجى مراجعة الحقول قبل الحفظ' : 'من الأرشيف · جميع الحقول قابلة للتعديل') + '</div></div>' +
      '<img src="img/uoa-white.png" alt="شعار جامعة الأنبار" width="34" height="40" style="object-fit:contain"></div></header>' +
      '<div class="rv-body">' +
      '<div class="card-title" id="title-card" style="background:' + t[0] + '"><div class="strip" id="title-strip" style="background:' + t[1] + ';color:' + t[2] + '"><span style="display:flex;gap:6px;align-items:center"><b id="t-cat" class="tag">' + esc(c.cat || 'بدون تصنيف') + '</b><span id="t-fee">' + (c.fee ? '<span class="pill ' + (c.fee === 'مجانية' ? 'free' : 'paid') + '">' + esc(c.fee) + '</span>' : '') + '</span></span><span>' + numDate(c) + '</span></div>' +
      '<label class="sr" for="f-name">اسم الدورة</label><input id="f-name" data-f="name" value="' + esc(c.name) + '" placeholder="اسم الدورة"></div>' +
      '<div class="sheet s1"><h2>بيانات الكتاب والدورة</h2><div class="grid2">' +
      fields.map(function (f) { return '<div class="frow' + (f[2] ? ' wide' : '') + '"><label for="f-' + f[0] + '">' + f[1] + '</label><input id="f-' + f[0] + '" data-f="' + f[0] + '" value="' + esc(f[0] === 'lc' ? (c.lc === '' && !(c.lect || []).length ? '' : lectCount(c)) : c[f[0]]) + '"></div>'; }).join('') +
      '</div><label class="sr" for="f-lect">أسماء المحاضرين</label><textarea id="f-lect" class="lect" data-f="lect" placeholder="أسماء المحاضرين — اسم في كل سطر">' + esc((c.lect || []).join('\n')) + '</textarea></div>' +
      '<div class="sheet s2"><h2>التصنيف ونوع الدورة<small>' + (isNew && c.suggested ? 'اقتراح تلقائي: ' + esc(c.suggested) : 'اختيار يدوي') + '</small></h2>' +
      '<div class="seg two" role="group" aria-label="نوع الدورة">' + FEES.map(function (f) { return '<button class="press' + (c.fee === f ? ' on' : '') + '" data-fee="' + f + '" aria-pressed="' + (c.fee === f) + '">' + f + '</button>'; }).join('') + '</div>' +
      '<div class="seg four" role="group" aria-label="التصنيف">' + CATS.map(function (k) { return '<button class="press' + (c.cat === k ? ' on' : '') + '" data-cat="' + k + '" aria-pressed="' + (c.cat === k) + '">' + k + '</button>'; }).join('') + '</div></div>' +
      (isNew ? '' : '<button class="btn-danger press" data-act="delete">حذف الدورة من الأرشيف</button>') +
      '</div><div class="foot"><button class="btn-main press" data-act="save">' + ICON.check + (isNew ? 'حفظ في الأرشيف' : 'حفظ التعديلات') + '</button>' +
      '<button class="btn-sec press" data-act="' + (isNew ? 'rescan' : 'back') + '">' + (isNew ? 'إعادة المسح' : 'إلغاء') + '</button></div></div>';
  }

  function floaters() {
    var D = { doc: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6', stack: 'M8 3h10v14H8z M5 6v15h11', folder: 'M3 7h6l2 2h10v10H3z', box: 'M3 4h18v5H3z M5 9v11h14V9 M10 13h4', cabinet: 'M5 3h14v18H5z M5 12h14 M10 7h4 M10 16h4', check: 'M6 3h12v18H6z M9 12l2 2 4-4' };
    var items = [['folder', 78, 8, 50], ['doc', 6, 14, 40], ['box', 82, 26, 44], ['stack', 10, 34, 48], ['cabinet', 74, 46, 42], ['check', 40, 52, 36], ['doc', 48, 20, 30], ['folder', 16, 60, 38], ['box', 30, 72, 34], ['check', 84, 64, 32], ['stack', 60, 80, 38], ['doc', 8, 86, 36], ['cabinet', 70, 92, 34]];
    return '<div class="floaters" aria-hidden="true">' + items.map(function (i) {
      return '<svg style="left:' + i[1] + '%;top:' + i[2] + '%;width:' + i[3] + 'px;height:' + i[3] + 'px;color:#E3E8F1;opacity:1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + D[i[0]] + '"/></svg>';
    }).join('') + '</div>';
  }

  function filtered() {
    var f = state.filter, q = digits(state.q.trim());
    return courses.slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); }).filter(function (c) {
      if (f !== 'الكل' && c.cat !== f && c.fee !== f) return false;
      if (!q) return true;
      return [c.name, c.num, c.place, (c.lect || []).join(' ')].join(' ').indexOf(q) !== -1;
    });
  }
  function vArchive() {
    var list = filtered();
    return '<div class="screen">' +
      '<header class="band" style="display:flex;flex-direction:column;gap:12px"><div class="band-row"><div><h1><img src="img/wathiq-icon.png" alt="" width="34" height="34">الأرشيف</h1><div class="sub">شعبة التدريب · ' + courses.length + ' دورة · اضغط على الدورة لتعديلها</div></div>' +
      '<img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="50" height="50"></div>' +
      '<div class="search">' + ICON.search + '<input id="q" type="search" aria-label="بحث" placeholder="ابحث باسم الدورة أو العدد أو المحاضر" value="' + esc(state.q) + '"></div>' +
      '<div class="chips">' + ['الكل'].concat(CATS, FEES).map(function (l) { return '<button class="press' + (state.filter === l ? ' on' : '') + '" data-filter="' + l + '">' + l + '</button>'; }).join('') + '</div></header>' +
      '<div class="list" id="list">' + listHTML(list) + '</div></div>';
  }
  function listHTML(list) {
    return (list.length ? list.map(courseCard).join('') : '<div class="empty">' + (courses.length ? 'لا توجد دورات مطابقة' : 'الأرشيف فارغ حالياً') + '</div>') +
      (courses.length ? '<button class="export press" data-act="export">' + ICON.xl + 'تصدير الأرشيف إلى Excel</button>' : '');
  }

  function bars(title, pairs) {
    var max = Math.max.apply(null, [1].concat(pairs.map(function (p) { return p[1]; })));
    return '<div class="panel"><h2>' + title + '</h2>' + (pairs.length ? pairs.map(function (p) {
      return '<div class="brow"><span>' + esc(p[0]) + '</span><span class="track"><i style="width:' + Math.max(4, Math.round(p[1] / max * 100)) + '%"></i></span><b>' + p[1] + '</b></div>';
    }).join('') : '<p class="note">لا توجد بيانات بعد</p>') + '</div>';
  }
  function vStats() {
    var att = courses.reduce(function (a, c) { return a + num(c.att); }, 0), lec = courses.reduce(function (a, c) { return a + lectCount(c); }, 0);
    var cnt = function (k, v) { return courses.filter(function (c) { return (c[k] || '') === v; }).length; };
    var months = {};
    courses.forEach(function (c) { var p = digits(c.cdate || '').split(/[\/\-.]/); var m = p.length === 3 ? (p[0].length === 4 ? p[1] : p[1]) : ''; m = parseInt(m, 10); if (m >= 1 && m <= 12) months[m] = (months[m] || 0) + 1; });
    return '<div class="screen"><header class="band" style="padding-bottom:50px;border-radius:0"><div class="band-row"><div><h1><img src="img/wathiq-icon.png" alt="" width="34" height="34">الإحصائيات</h1><div class="sub">شعبة التدريب · ملخص الأرشيف</div></div><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="50" height="50"></div></header>' +
      '<div style="margin-top:-36px;padding:0 16px;display:flex;flex-direction:column;gap:12px">' +
      '<div class="panel"><h2>ملخص عام</h2><div class="grid2">' +
      [['عدد الدورات', courses.length], ['المشاركون', att], ['المحاضرون', lec], ['متوسط الحضور', courses.length ? Math.round(att / courses.length) : 0]].map(function (k) { return '<div class="kv">' + k[0] + '<b>' + k[1] + '</b></div>'; }).join('') + '</div></div>' +
      bars('حسب التصنيف', CATS.map(function (c) { return [c, cnt('cat', c)]; }).filter(function (p) { return p[1]; })) +
      bars('حسب نوع الدورة', [['مجانية', cnt('fee', 'مجانية')], ['غير مجانية', cnt('fee', 'غير مجانية')], ['غير محدد', cnt('fee', '')]]) +
      bars('حسب شهر الإقامة', Object.keys(months).sort(function (a, b) { return a - b; }).map(function (m) { return [MONTHS[m], months[m]]; })) +
      bars('الحضور لكل دورة', courses.map(function (c) { return [c.name || '—', num(c.att)]; })) +
      '</div></div>';
  }

  function vSettings() {
    return '<div class="screen"><header class="band" style="padding-bottom:50px;border-radius:0"><div class="band-row"><div><h1><img src="img/wathiq-icon.png" alt="" width="34" height="34">الإعدادات</h1><div class="sub">قراءة الكتب بالذكاء الاصطناعي والأصوات</div></div><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="50" height="50"></div></header>' +
      '<div style="margin-top:-36px;padding:0 16px;display:flex;flex-direction:column;gap:12px">' +
      '<div class="panel"><h2>قراءة كتب الأوامر</h2>' +
      '<div class="seg two" role="group" aria-label="خدمة القراءة">' + [['gemini', 'Google Gemini'], ['claude', 'Anthropic Claude']].map(function (p) { return '<button class="press' + (settings.provider === p[0] ? ' on' : '') + '" data-provider="' + p[0] + '" aria-pressed="' + (settings.provider === p[0]) + '">' + p[1] + '</button>'; }).join('') + '</div>' +
      (settings.provider === 'gemini' ?
        '<label class="field">مفتاح Gemini API<input id="s-gkey" type="password" autocomplete="off" placeholder="AIza..." value="' + esc(settings.geminiKey) + '"></label>' +
        '<label class="field">النموذج<input id="s-gmodel" autocomplete="off" value="' + esc(settings.geminiModel) + '"></label>' +
        '<p class="note">أنشئ المفتاح مجاناً من aistudio.google.com ← Get API key ← Create API key. يُحفظ على هذا الهاتف فقط، ويُرسَل مع صورة الكتاب مباشرة إلى Google عند القراءة.</p>'
      :
        '<label class="field">مفتاح Anthropic API<input id="s-key" type="password" autocomplete="off" placeholder="sk-ant-..." value="' + esc(settings.apiKey) + '"></label>' +
        '<label class="field">النموذج<input id="s-model" autocomplete="off" value="' + esc(settings.model) + '"></label>' +
        '<p class="note">أنشئ المفتاح من platform.claude.com ← API keys، مع شحن رصيد. يُحفظ على هذا الهاتف فقط، ويُرسَل مع صورة الكتاب مباشرة إلى Anthropic عند القراءة.</p>') +
      '<button class="btn-main press" data-act="save-settings">' + ICON.check + 'حفظ الإعدادات</button></div>' +
      '<div class="panel"><h2>الأصوات</h2><label class="switch">أصوات الأزرار والمسح والافتتاحية<input id="s-sound" type="checkbox"' + (settings.sound ? ' checked' : '') + '></label></div>' +
      '<div class="panel"><h2>البيانات</h2><p class="note">تُحفظ الدورات على هذا الهاتف فقط. صدّر الأرشيف إلى Excel دورياً كنسخة احتياطية.</p>' +
      '<button class="btn-sec press" data-act="export" style="width:100%">تصدير نسخة Excel الآن</button></div>' +
      '<div class="panel"><h2>عن التطبيق</h2><p class="note">وثيق — أرشيف الدورات الذكي، الإصدار 1.3.1<br>مركز التعليم المستمر · شعبة التدريب · جامعة الأنبار<br>م.م.تيسير الراوي</p></div>' +
      '</div></div>';
  }

  function render() {
    var s = state.screen, html;
    if (s === 'home') html = vHome();
    else if (s === 'scan') html = vScan();
    else if (s === 'review') html = vReview(true);
    else if (s === 'edit') html = vReview(false);
    else if (s === 'archive') html = vArchive();
    else if (s === 'stats') html = vStats();
    else html = vSettings();
    var tab = ['home', 'archive', 'stats', 'settings'].indexOf(s) !== -1;
    app.innerHTML = (s === 'scan' ? '' : floaters()) + '<div class="view ' + state.dir + '">' + html + '</div>' + (tab ? navBar(s) : '');
  }

  /* ---------- الصور ---------- */
  function readImage(file) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onerror = function () { rej(new Error('تعذّر فتح الصورة')); };
      fr.onload = function () {
        var img = new Image();
        img.onerror = function () { rej(new Error('صيغة الصورة غير مدعومة')); };
        img.onload = function () {
          function draw(max, q) { var s = Math.min(1, max / Math.max(img.width, img.height)); var cv = document.createElement('canvas'); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); return cv.toDataURL('image/jpeg', q); }
          res({ full: draw(1600, 0.85), preview: draw(700, 0.8), thumb: draw(240, 0.7) });
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  /* ---------- القراءة بالذكاء الاصطناعي ---------- */
  var PROMPT = 'هذه صورة كتاب "أمر جامعي" عراقي صادر عن مركز التعليم المستمر في جامعة الأنبار، يمنح شهادة مشاركة في دورة تدريبية. اقرأ الكتاب بدقة واستخرج الحقول التالية، واكتب كل الأرقام بالأرقام الإنجليزية (0-9):\n' +
    '- num: رقم الكتاب من حقل "العدد" أعلى الكتاب كما هو مكتوب (مثل م.ت.م/11972)\n' +
    '- date: تاريخ الكتاب من حقل "التاريخ" أعلى الكتاب بصيغة YYYY/M/D\n' +
    '- name: اسم الدورة التدريبية (عادة بين قوسين بعد "الموسومة بـ")\n' +
    '- cdate: تاريخ إقامة الدورة من متن الكتاب بصيغة YYYY/M/D\n' +
    '- dur: مدة الدورة كما وردت (مثل: ثلاثة أيام، أسبوع واحد)\n' +
    '- place: مكان إقامة الدورة كما ورد بعد كلمة "المقامة في"\n' +
    '- lecturers: قائمة أسماء المحاضرين مع ألقابهم العلمية كما وردت تحت "المحاضرون"\n' +
    '- attendees: عدد المشاركين كرقم، وهو آخر رقم تسلسل في عبارة قائمة المشاركين (تبدأ بالتسلسل 1 وتنتهي بالتسلسل N)\n' +
    '- category: أنسب تصنيف للدورة من هذه القائمة فقط: علمي، إنساني، تطبيقي، هندسي، زراعي، طبي، متعدد\n' +
    'إذا لم تجد حقلاً فاتركه نصاً فارغاً. أعد كائن JSON واحداً فقط بهذه المفاتيح دون أي شرح.';
  var reading = null;
  function abortRead() { if (reading) { reading.abort(); reading = null; } laserStop(); }
  function parseJSON(text) { var m2 = String(text || '').match(/\{[\s\S]*\}/); if (!m2) throw new Error('لم تُفهم نتيجة القراءة'); return JSON.parse(m2[0]); }
  function aiRead(dataUrl) {
    if (settings.provider !== 'gemini') return claudeRead(dataUrl);
    var first = settings.geminiModel || DEFAULT_GEMINI;
    var models = [first, first, 'gemini-3.6-flash', 'gemini-3.5-flash-lite'].filter(function (m, i, arr) { return i < 2 || arr.indexOf(m) === i; });
    var i = 0;
    var attempt = function () {
      var m = models[i];
      var msg = document.getElementById('scan-msg');
      if (msg && i > 0) msg.textContent = 'الخدمة مزدحمة، إعادة المحاولة' + (m !== first ? ' بنموذج بديل' : '') + '…';
      return geminiRead(dataUrl, m).catch(function (e) {
        if (e.busy && ++i < models.length && reading) return new Promise(function (r) { setTimeout(r, 2000); }).then(attempt);
        throw e;
      });
    };
    return attempt();
  }
  function geminiRead(dataUrl, modelName) {
    var ctrl = new AbortController(); reading = ctrl;
    var timer = setTimeout(function () { ctrl.abort(); }, 90000);
    var model = encodeURIComponent(modelName || settings.geminiModel || DEFAULT_GEMINI);
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
      method: 'POST', signal: ctrl.signal,
      headers: { 'content-type': 'application/json', 'x-goog-api-key': settings.geminiKey },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inline_data: { mime_type: 'image/jpeg', data: dataUrl.split(',')[1] } }, { text: PROMPT }] }],
        generationConfig: { temperature: 0, responseMimeType: 'application/json' } })
    }).then(function (r) {
      clearTimeout(timer);
      return r.json().then(function (j) {
        if (!r.ok) {
          var m = (j && j.error && j.error.message) || ('HTTP ' + r.status);
          if (r.status === 400 && /API key/i.test(m)) m = 'مفتاح Gemini غير صحيح';
          else if (r.status === 403) m = 'المفتاح لا يملك صلاحية استخدام Gemini API';
          else if (r.status === 404) m = 'اسم النموذج غير موجود، راجعه في الإعدادات';
          else if (r.status === 429) m = 'تجاوزت الحد المسموح مؤقتاً، أعد المحاولة بعد قليل';
          else if (r.status === 503 || r.status === 500 || /high demand|overloaded|unavailable/i.test(m)) m = 'خدمة Gemini مزدحمة حالياً، أعد المحاولة بعد قليل';
          var err = new Error(m); err.busy = (r.status === 503 || r.status === 500 || r.status === 429); throw err;
        }
        var parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
        return parseJSON(parts.map(function (x) { return x.text || ''; }).join(''));
      });
    }, function (e) { clearTimeout(timer); throw (e.name === 'AbortError' ? new Error('أُلغيت القراءة أو انتهت مهلتها') : new Error('تعذّر الاتصال بالإنترنت')); });
  }
  function claudeRead(dataUrl) {
    var ctrl = new AbortController(); reading = ctrl;
    var timer = setTimeout(function () { ctrl.abort(); }, 90000);
    return fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', signal: ctrl.signal,
      headers: { 'content-type': 'application/json', 'x-api-key': settings.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: settings.model || DEFAULT_MODEL, max_tokens: 1024, messages: [{ role: 'user', content: [
        { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: dataUrl.split(',')[1] } },
        { type: 'text', text: PROMPT }] }] })
    }).then(function (r) {
      clearTimeout(timer);
      return r.json().then(function (j) {
        if (!r.ok) { var m = (j && j.error && j.error.message) || ('HTTP ' + r.status); if (r.status === 401) m = 'مفتاح API غير صحيح'; throw new Error(m); }
        return parseJSON((j.content || []).map(function (b) { return b.text || ''; }).join(''));
      });
    }, function (e) { clearTimeout(timer); throw (e.name === 'AbortError' ? new Error('أُلغيت القراءة أو انتهت مهلتها') : new Error('تعذّر الاتصال بالإنترنت')); });
  }
  function draftFrom(r, img) {
    var lect = Array.isArray(r.lecturers) ? r.lecturers.filter(Boolean).map(String) : String(r.lecturers || '').split(/\n|،|,/).map(function (s) { return s.trim(); }).filter(Boolean);
    var cat = CATS.indexOf(r.category) !== -1 ? r.category : '';
    return { id: uid(), num: digits(r.num || ''), date: digits(r.date || ''), name: r.name || '', cdate: digits(r.cdate || ''), dur: r.dur || '', place: r.place || '',
      lect: lect, lc: lect.length ? String(lect.length) : '', att: String(num(r.attendees) || ''), cat: cat, suggested: cat, fee: '', thumb: img ? img.thumb : '' };
  }
  function startRead(file) {
    if (!file) return;
    readImage(file).then(function (img) {
      state.image = img; go('scan', { silent: true });
      if (!activeKey()) {
        laserStop(); sfx.err();
        confirmBox('لم يُضبط مفتاح القراءة بالذكاء الاصطناعي بعد. اضبطه من الإعدادات، أو أدخل بيانات الدورة يدوياً.', 'إدخال يدوي', function () { state.draft = draftFrom({}, img); go('review'); }, function () { go('home'); });
        return;
      }
      setTimeout(laserStart, 200);
      aiRead(img.full).then(function (r) {
        reading = null; laserStop(); sfx.ok();
        state.draft = draftFrom(r, img); go('review', { silent: true });
      }, function (e) {
        reading = null; laserStop(); if (state.screen !== 'scan') return; sfx.err();
        confirmBox('تعذّرت القراءة: ' + e.message + '. هل تريد إدخال البيانات يدوياً؟', 'إدخال يدوي', function () { state.draft = draftFrom({}, img); go('review'); }, function () { go('home'); });
      });
    }, function (e) { toast(e.message); });
  }

  /* ---------- Excel ---------- */
  function exportExcel() {
    if (!window.XLSX) { toast('مكتبة Excel غير متوفرة'); return; }
    if (!courses.length) { toast('الأرشيف فارغ'); return; }
    var head = ['ت', 'العدد', 'تاريخ الكتاب', 'اسم الدورة', 'تاريخ الدورة', 'المدة', 'مكان الإقامة', 'عدد المحاضرين', 'أسماء المحاضرين', 'عدد الحضور', 'التصنيف', 'نوع الدورة'];
    var rows = courses.slice().sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); }).map(function (c, i) {
      return [i + 1, c.num, c.date, c.name, c.cdate, c.dur, c.place, lectCount(c), (c.lect || []).join(' ، '), num(c.att), c.cat, c.fee];
    });
    var ws = XLSX.utils.aoa_to_sheet([head].concat(rows));
    ws['!cols'] = [5, 16, 12, 40, 12, 12, 34, 10, 40, 10, 10, 12].map(function (w) { return { wch: w }; });
    var att = courses.reduce(function (a, c) { return a + num(c.att); }, 0);
    var st = [['المؤشر', 'القيمة'], ['عدد الدورات', courses.length], ['مجموع المشاركين', att], ['مجموع المحاضرين', courses.reduce(function (a, c) { return a + lectCount(c); }, 0)], [], ['التصنيف', 'عدد الدورات']]
      .concat(CATS.map(function (k) { return [k, courses.filter(function (c) { return c.cat === k; }).length]; }))
      .concat([[], ['نوع الدورة', 'عدد الدورات'], ['مجانية', courses.filter(function (c) { return c.fee === 'مجانية'; }).length], ['غير مجانية', courses.filter(function (c) { return c.fee === 'غير مجانية'; }).length]]);
    var ws2 = XLSX.utils.aoa_to_sheet(st); ws2['!cols'] = [{ wch: 20 }, { wch: 14 }];
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'الدورات'); XLSX.utils.book_append_sheet(wb, ws2, 'إحصائيات');
    wb.Workbook = { Views: [{ RTL: true }] };
    var d = new Date(), name = 'wathiq-archive-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '.xlsx';
    var P = window.Capacitor && window.Capacitor.Plugins;
    if (P && P.Filesystem && P.Share && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      var b64 = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });
      P.Filesystem.writeFile({ path: name, data: b64, directory: 'CACHE' }).then(function (r) {
        sfx.save(); toast('تم تجهيز ملف Excel');
        return P.Share.share({ title: 'أرشيف الدورات — وثيق', text: 'ملف أرشيف الدورات من تطبيق وثيق', files: [r.uri], dialogTitle: 'حفظ أو مشاركة ملف Excel' });
      }).catch(function (e) { if (!/cancel/i.test(String(e && e.message))) toast('تعذّر تصدير الملف'); });
    } else {
      XLSX.writeFile(wb, name); sfx.save(); toast('تم تصدير ملف Excel بنجاح');
    }
  }

  /* ---------- قراءة النموذج ---------- */
  function readForm() {
    var c = state.draft;
    app.querySelectorAll('[data-f]').forEach(function (el) {
      var k = el.dataset.f;
      if (k === 'lect') c.lect = el.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      else c[k] = el.value.trim();
    });
    c.num = digits(c.num); c.date = digits(c.date); c.cdate = digits(c.cdate); c.att = digits(c.att); c.lc = digits(c.lc);
  }
  function refreshTitle() {
    var c = state.draft, t = TONES[c.cat] || ['#FFFFFF', '#E8EEFB', '#1E3A8A'];
    var card = document.getElementById('title-card'), strip = document.getElementById('title-strip');
    if (!card) return;
    card.style.background = t[0]; strip.style.background = t[1]; strip.style.color = t[2];
    document.getElementById('t-cat').textContent = c.cat || 'بدون تصنيف';
    document.getElementById('t-fee').innerHTML = c.fee ? '<span class="pill ' + (c.fee === 'مجانية' ? 'free' : 'paid') + '">' + esc(c.fee) + '</span>' : '';
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !app.contains(b)) return;
    var d = b.dataset;
    if (d.go) { if (d.go === state.screen) { sfx.tap(); return; } go(d.go); return; }
    if (d.edit) { var c = courses.find(function (x) { return x.id === d.edit; }); if (c) { state.draft = JSON.parse(JSON.stringify(c)); state.editId = c.id; go('edit'); } return; }
    if (d.filter) { sfx.tap(); state.filter = d.filter; app.querySelectorAll('.chips button').forEach(function (x) { x.classList.toggle('on', x.dataset.filter === d.filter); }); document.getElementById('list').innerHTML = listHTML(filtered()); return; }
    if (d.provider) { sfx.tap(); settings.provider = d.provider; saveSettings(); render(); return; }
    if (d.fee || d.cat) {
      sfx.tap(); readForm();
      if (d.fee) state.draft.fee = state.draft.fee === d.fee ? '' : d.fee; else state.draft.cat = d.cat;
      var sel = d.fee ? '[data-fee]' : '[data-cat]', val = d.fee ? state.draft.fee : state.draft.cat;
      app.querySelectorAll(sel).forEach(function (x) { var on = (x.dataset.fee || x.dataset.cat) === val; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      refreshTitle(); return;
    }
    switch (d.act) {
      case 'camera': sfx.shutter(); document.getElementById('in-camera').click(); break;
      case 'gallery': sfx.tap(); document.getElementById('in-gallery').click(); break;
      case 'manual': state.image = null; state.draft = draftFrom({}, null); go('review'); break;
      case 'replay': showSplash(); break;
      case 'cancel-scan': abortRead(); go('home'); break;
      case 'back': goBack(); break;
      case 'rescan': document.getElementById('in-camera').click(); break;
      case 'save': {
        readForm(); var c2 = state.draft; var now = Date.now();
        if (!c2.name) { sfx.err(); toast('يرجى كتابة اسم الدورة'); document.getElementById('f-name').focus(); return; }
        var dup = courses.find(function (x) { return x.num && x.num === c2.num && x.id !== c2.id; });
        var doSave = function () {
          var rec = Object.assign({}, c2); delete rec.suggested; rec.updatedAt = now;
          var i = courses.findIndex(function (x) { return x.id === rec.id; });
          if (i === -1) { rec.createdAt = now; courses.push(rec); } else courses[i] = rec;
          if (saveCourses()) { sfx.save(); toast(i === -1 ? 'تم الحفظ في الأرشيف' : 'تم حفظ التعديلات'); history = ['home']; go('archive', { silent: true, replace: true }); }
        };
        if (dup && state.screen === 'review') confirmBox('يوجد في الأرشيف كتاب بالعدد نفسه (' + c2.num + '). هل تريد حفظه مع ذلك؟', 'حفظ', doSave); else doSave();
        break;
      }
      case 'delete': confirmBox('هل تريد حذف هذه الدورة من الأرشيف نهائياً؟', 'حذف', function () { courses = courses.filter(function (x) { return x.id !== state.editId; }); saveCourses(); sfx.back(); toast('تم حذف الدورة'); go('archive', { silent: true, replace: true }); }); break;
      case 'export': exportExcel(); break;
      case 'save-settings':
        if (settings.provider === 'gemini') { settings.geminiKey = document.getElementById('s-gkey').value.trim(); settings.geminiModel = document.getElementById('s-gmodel').value.trim() || DEFAULT_GEMINI; }
        else { settings.apiKey = document.getElementById('s-key').value.trim(); settings.model = document.getElementById('s-model').value.trim() || DEFAULT_MODEL; }
        saveSettings(); sfx.save(); toast('تم حفظ الإعدادات'); break;
    }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'q') { state.q = e.target.value; document.getElementById('list').innerHTML = listHTML(filtered()); }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 's-sound') { settings.sound = e.target.checked; saveSettings(); if (settings.sound) sfx.tap(); }
    if (e.target.id === 'in-camera' || e.target.id === 'in-gallery') { var f = e.target.files && e.target.files[0]; e.target.value = ''; startRead(f); }
  });

  /* ---------- الافتتاحية ---------- */
  function showSplash() {
    var old = document.querySelector('.splash'); if (old) old.remove();
    var el = document.createElement('div'); el.className = 'splash'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="sp-blue"></div>' +
      '<svg viewBox="0 0 390 844"><defs><linearGradient id="spB" gradientUnits="userSpaceOnUse" x1="0" y1="-1.6" x2="0" y2="1.5"><stop offset="0" stop-color="#3E6BE0" stop-opacity="0"/><stop offset="1" stop-color="#3E6BE0" stop-opacity=".55"/></linearGradient></defs>' +
      '<g class="sp-grid"><line x1="-400" y1="356.5" x2="800" y2="356.5" stroke="#fff" stroke-opacity=".18"/><line x1="195" y1="-200" x2="195" y2="1000" stroke="#fff" stroke-opacity=".18"/></g>' +
      '<g transform="translate(195 356.5) rotate(45) scale(48)">' +
      '<g class="sp-grid"><line x1="-1" y1="-12" x2="-1" y2="12" stroke="#fff" stroke-opacity=".3" stroke-width=".025"/><line x1="1" y1="-12" x2="1" y2="12" stroke="#fff" stroke-opacity=".3" stroke-width=".025"/><line x1="-12" y1="-1" x2="12" y2="-1" stroke="#fff" stroke-opacity=".3" stroke-width=".025"/><line x1="-12" y1="1" x2="12" y2="1" stroke="#fff" stroke-opacity=".3" stroke-width=".025"/></g>' +
      '<g class="sp-beam"><rect x=".45" y="-1.6" width=".55" height="3.1" fill="url(#spB)"/><line x1=".45" y1="-12" x2=".45" y2="12" stroke="#fff" stroke-opacity=".22" stroke-width=".02"/><line x1="1" y1="-12" x2="1" y2="12" stroke="#fff" stroke-opacity=".22" stroke-width=".02"/></g>' +
      '<path class="sp-head" d="M-1 -1H1V1H-1Z M-.25 -.25V.25H.25V-.25Z" fill="#fff" fill-rule="evenodd" stroke="#fff" stroke-width=".04"/>' +
      '<g class="sp-slide"><rect class="sp-tail" x=".45" y="1" width=".55" height="1.4" fill="#3E6BE0" stroke="#8FB0FF" stroke-width=".04"/><g transform="translate(.725 1.7) rotate(-45) scale(.022)"><polygon class="sp-play" points="-6,-9 -6,9 10,0" fill="#FFC828"/></g></g></g></svg>' +
      '<div class="sp-menu"><div>wathiq <svg width="12" height="12" viewBox="0 0 12 12"><polygon points="1,0 1,12 11,6" fill="#FFC828"/></svg></div><div>SHARE</div><div style="color:#8E9AC2">EDIT</div></div>' +
      '<div class="brand"><b>وثيق</b><small>WATHIQ</small></div><button class="skip">تخطي</button>';
    document.body.appendChild(el);
    sfx.intro();
    var done = function () { if (el.parentNode) el.remove(); };
    el.querySelector('.skip').onclick = function () { sfx.tap(); done(); };
    setTimeout(done, 3600);
  }

  /* ---------- البدء ---------- */
  render();
  showSplash();
  var P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.App) P.App.addListener('backButton', function () { if (!goBack()) P.App.exitApp(); });
  if (P && P.StatusBar) { try { P.StatusBar.setBackgroundColor({ color: '#2F4FA3' }); P.StatusBar.setStyle({ style: 'DARK' }); } catch (e) {} }
})();
