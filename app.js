/* وثيق — أرشيف الدورات الذكي | مركز التعليم المستمر · شعبة التدريب · جامعة الأنبار */
(function () {
  'use strict';

  /* ---------- الثوابت ---------- */
  var CATS = ['علمي', 'إنساني', 'تطبيقي', 'هندسي', 'زراعي', 'طبي', 'قانوني', 'إداري'];
  var FEES = ['مجانية', 'غير مجانية'];
  var TONES = {
    'تطبيقي': ['#D9EEF3', '#BFE2EA', '#0B5563'], 'إنساني': ['#F6EAD9', '#EDD6B6', '#6E4512'],
    'علمي': ['#DCE5F7', '#C3D3F2', '#1E3A8A'], 'هندسي': ['#E4E0F5', '#CFC7EE', '#4A3A8C'],
    'زراعي': ['#DDF1E2', '#C1E4CB', '#1F5F32'], 'طبي': ['#F6E1E6', '#EDC6D0', '#7F1D3A'], 'قانوني': ['#F3E7D3', '#E6D0AE', '#7A4A0E'], 'إداري': ['#E1ECEF', '#C6DCE1', '#1D4E5C'], 'متعدد': ['#E3E8EF', '#CAD3E0', '#334155']
  };
  var CI = {
 'علمي':'<path d="M9 3h6"/><path d="M10 3v6.5L5.2 17.8A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-3.2L14 9.5V3"/><path d="M7.5 15h9"/><circle cx="10.5" cy="17.6" r=".6" fill="currentColor"/><circle cx="13.6" cy="18.4" r=".6" fill="currentColor"/>',
 'إنساني':'<path d="M12 6.5C10.3 5 7.8 4.4 4 4.6v13c3.8-.2 6.3.4 8 1.9 1.7-1.5 4.2-2.1 8-1.9v-13c-3.8-.2-6.3.4-8 1.9z"/><path d="M12 6.5v13"/>',
 'تطبيقي':'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.6"/>',
 'هندسي':'<path d="M3.5 20.5 20.5 3.5v17z"/><path d="M15.5 20.5v-5h5"/><path d="M8 16l1.2 1.2M11 13l1.2 1.2M14 10l1.2 1.2"/>',
 'زراعي':'<path d="M12 21V8"/><path d="M12 8c0-2.5 1.2-4.2 3-5 .3 2.4-.8 4.3-3 5z"/><path d="M12 12.5c-2.6.2-4.4-1-5.2-3 2.4-.4 4.3.6 5.2 3zM12 12.5c2.6.2 4.4-1 5.2-3-2.4-.4-4.3.6-5.2 3zM12 17c-2.6.2-4.4-1-5.2-3 2.4-.4 4.3.6 5.2 3zM12 17c2.6.2 4.4-1 5.2-3-2.4-.4-4.3.6-5.2 3z"/>',
 'طبي':'<path d="M6 3.5H5a1.5 1.5 0 0 0-1.5 1.5v4a5 5 0 0 0 10 0V5A1.5 1.5 0 0 0 12 3.5h-1"/><path d="M8.5 14v1.5a5 5 0 0 0 10 0V13"/><circle cx="18.5" cy="11" r="2"/>',
 'قانوني':'<path d="M12 3.5v17M7.5 20.5h9M5 6.5h14"/><path d="M12 5l0 0"/><path d="M6 6.5 3 13a3 3 0 0 0 6 0zM18 6.5 15 13a3 3 0 0 0 6 0z"/>',
 'إداري':'<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3 12.5h18"/><path d="M10.5 12.5v1.5h3v-1.5"/>'
};
  function catIcon(c,sz){var p=CI[c];if(!p)return '';return '<svg class="ci" width="'+(sz||15)+'" height="'+(sz||15)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}

  /* محرّرو الكتب: الاسم المختصر المكتوب على الكتاب ← الاسم الكامل */
  var EDITORS = [['تيسير', 'م.م.تيسير سمير جاسم', '#2F6FD8'], ['سحر', 'م.م.سحر هادي حسن', '#B23C7A'], ['همام', 'السيد همام عبدالستار صبحي', '#12806A']];
  var BY_LABEL = 'حُرِّرَ الأمر بواسطة:';
  function edOf(k) { for (var i = 0; i < EDITORS.length; i++) if (EDITORS[i][0] === k) return EDITORS[i]; return null; }
  function edFull(k) { var e = edOf(k); return e ? e[1] : ''; }
  function edMatch(t) {
    var n = String(t || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
    if (/تيسير|تسير/.test(n)) return 'تيسير'; if (/سحر/.test(n)) return 'سحر'; if (/همام|هام/.test(n)) return 'همام'; return '';
  }
  /* رمز المحرر: ريشة قلم داخل دائرة بلونه مع الحرف الأول */
  function edIcon(k, sz) {
    var e = edOf(k); sz = sz || 18; if (!e) return '<svg class="ci" width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1L19.5 7.5a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M14.5 6.5l3 3"/></svg>';
    return '<svg class="ci edi" width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="' + e[2] + '"/><path d="M8.6 17.6l2.4-.6 6.4-6.4a1.3 1.3 0 0 0-1.8-1.8l-6.4 6.4z" fill="none" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><text x="8.2" y="11.2" font-size="8" font-weight="700" fill="#fff" font-family="inherit" text-anchor="middle">' + e[0].charAt(0) + '</text></svg>';
  }

  var MONTHS = ['', 'كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];
  var DEFAULT_MODEL = 'claude-sonnet-5-5';
  var DEFAULT_GEMINI = 'gemini-3.6-flash';
  var K_COURSES = 'wathiq.courses.v1', K_SET = 'wathiq.settings.v1';

  /* ---------- التخزين ---------- */
  function load(key, def) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function store(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { toast('تعذّر الحفظ: مساحة التخزين ممتلئة'); return false; } }
  var courses = load(K_COURSES, []);
  var trash = courses.filter(function (c) { return c && c.trashed; }); courses = courses.filter(function (c) { return c && !c.trashed; });
  var settings = Object.assign({ provider: 'gemini', geminiKey: '', geminiModel: DEFAULT_GEMINI, apiKey: '', model: DEFAULT_MODEL, sound: true }, load(K_SET, {}));
  if (!settings.v2) { if (!settings.geminiModel || settings.geminiModel === 'gemini-3.8-flash') settings.geminiModel = DEFAULT_GEMINI; settings.v2 = true; store(K_SET, settings); }
  function activeKey() { return settings.provider === 'gemini' ? settings.geminiKey : settings.apiKey; }
  /* التخزين المقسّم (8.3.5): الدرج الصغير (localStorage) يحمل نص الكتب فقط،
     والصورة المصغّرة وقائمة المشاركين تُحفظ في الدرج الكبير (IndexedDB) بالمفتاح 'x:' + id */
  var localReady = !courses.concat(trash).some(function (c) { return c && c._x; }), xSig = {};
  function slim(c) { var o = {}; for (var k in c) if (k !== 'thumb' && k !== 'parts' && k !== '_x') o[k] = c[k]; o._x = 1; return o; }
  function xOf(c) { return { thumb: c.thumb || null, parts: c.parts || null }; }
  function xKey(c) { return (c.thumb ? c.thumb.length + c.thumb.slice(-24) : '') + '|' + JSON.stringify(c.parts || null); }
  function saveCourses() {
    var all = courses.concat(trash);
    if (!localReady) return true; /* لم تُحمَّل الأجزاء بعد: لا نكتب فوقها */
    var put = [];
    all.forEach(function (c) { var k = xKey(c); if (xSig[c.id] !== k) { xSig[c.id] = k; put.push(c); } });
    if (put.length) idb.putMany(put.map(function (c) { return ['x:' + c.id, xOf(c)]; })).catch(function () {
      put.forEach(function (c) { delete xSig[c.id]; });
      store(K_COURSES, all); /* احتياط: إن تعذّر الدرج الكبير نعود للحفظ الكامل */
    });
    return store(K_COURSES, all.map(slim));
  }
  function hydrate() {
    var all = courses.concat(trash), need = all.filter(function (c) { return c._x; });
    if (!need.length) {
      /* ترحيل من الإصدارات السابقة: انقل الأجزاء أولاً ثم خفّف الدرج الصغير */
      localReady = true;
      if (!all.some(function (c) { return c.thumb || c.parts; })) return Promise.resolve();
      return idb.putMany(all.map(function (c) { return ['x:' + c.id, xOf(c)]; })).then(function () {
        all.forEach(function (c) { xSig[c.id] = xKey(c); }); store(K_COURSES, all.map(slim));
      }, function () {});
    }
    return idb.getMany(need.map(function (c) { return 'x:' + c.id; })).then(function (vals) {
      need.forEach(function (c, i) { var v = vals[i]; if (v) { if (v.thumb) c.thumb = v.thumb; if (v.parts) c.parts = v.parts; } delete c._x; xSig[c.id] = xKey(c); });
      localReady = true;
    }, function () { all.forEach(function (c) { delete c._x; }); });
  }

  /* ---------- المزامنة السحابية (Firebase) ---------- */
  var FB_CONFIG = { apiKey: 'AIzaSyCdkOrQOak27kW0PDieW457TJtEL1uuWT8', authDomain: 'wathiq-ccb63.firebaseapp.com', projectId: 'wathiq-ccb63', storageBucket: 'wathiq-ccb63.firebasestorage.app', messagingSenderId: '1092209303070', appId: '1:1092209303070:web:6825a6a22f77f9097fd80f' };
  var cloud = (function () {
    var api = { ready: false, user: null, status: 'off', last: 0, pendingRender: false };
    var db = null, auth = null, unsub = null, migrated = false;
    function clean(c) { var o = JSON.parse(JSON.stringify(c)); delete o._x; delete o.suggested; delete o.doubt; delete o.bySug; delete o.docType;
      if (o.hist) o.hist.forEach(function (e) { if (e.ch) e.ch = e.ch.map(function (x) { return Array.isArray(x) ? { f: x[0], a: x[1], b: x[2] } : x; }); });
      return o; }
    function shrink(data, maxLen) {
      return new Promise(function (res) {
        if (!data || data.length <= maxLen) { res(data); return; }
        var img = new Image();
        img.onload = function () {
          var w = img.width, h = img.height, q = 0.8, cv = document.createElement('canvas'), out = data;
          for (var k = 0; k < 8 && out.length > maxLen; k++) {
            var sc = Math.min(1, 1600 / Math.max(w, h)) * Math.pow(0.85, k);
            cv.width = Math.round(w * sc); cv.height = Math.round(h * sc);
            cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
            out = cv.toDataURL('image/jpeg', Math.max(0.45, q - k * 0.06));
          }
          res(out.length <= maxLen ? out : null);
        };
        img.onerror = function () { res(null); };
        img.src = data;
      });
    }
    function quietRender() {
      var a = document.activeElement, typing = a && /INPUT|TEXTAREA|SELECT/.test(a.tagName);
      if (['home', 'archive', 'lecturers', 'lecturer', 'stats', 'settings'].indexOf(state.screen) === -1 || typing) { api.pendingRender = true; return; }
      api.pendingRender = false; render();
    }
    function listen() {
      if (unsub) unsub();
      api.status = 'sync';
      unsub = db.collection('courses').onSnapshot({ includeMetadataChanges: true }, function (snap) {
        var remote = snap.docs.map(function (d) { return d.data(); });
        var fromServer = !snap.metadata.fromCache;
        if (fromServer && !migrated) {
          migrated = true;
          if (settings.migratedFor === api.user) { /* سبق الرفع من هذا الجهاز: السحابة هي المرجع */ }
          else {
          settings.migratedFor = api.user; saveSettings();
          var ids = {}; remote.forEach(function (c) { ids[c.id] = 1; });
          var extra = courses.concat(trash).filter(function (c) { return c && c.id && !ids[c.id]; });
          if (extra.length) {
            extra.forEach(function (c) { api.put(c); idb.get(c.id).then(function (d) { if (d) api.putImage(c.id, d); }, function () {}); });
            toast('تم رفع ' + extra.length + ' دورة من هذا الجهاز إلى الأرشيف المشترك');
            remote = remote.concat(extra);
          }
          }
        }
        var changed = JSON.stringify(remote.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; })) !== JSON.stringify(courses.concat(trash).sort(function (a, b) { return a.id < b.id ? -1 : 1; }));
        api.status = snap.metadata.hasPendingWrites ? 'pending' : (fromServer ? 'ok' : 'offline'); api.last = Date.now(); paintDot();
        if (fromServer && api.onFresh) { var cb = api.onFresh; api.onFresh = null; cb(); }
        if (changed && (fromServer || migrated)) {
          var remoteEdit = !snap.metadata.hasPendingWrites && snap.docChanges().length && courses.length;
          var had = {}; courses.concat(trash).forEach(function (c) { had[c.id] = 1; });
          var added = api.seen && fromServer ? remote.filter(function (c) { return !had[c.id] && !c.trashed && c.lastBy && c.lastBy !== api.user; }) : [];
          courses = remote.filter(function (c) { return !c.trashed; }); trash = remote.filter(function (c) { return c.trashed; }); localReady = true; saveCourses(); purgeOld(); quietRender();
          if (added.length) syncNote(added);
          else if (remoteEdit && fromServer && snap.docChanges().some(function (ch) { return !ch.doc.metadata.hasPendingWrites; }) && api.seen) toast('تم تحديث الأرشيف من جهاز آخر');
        } else if (state.screen === 'settings') quietRender();
        api.seen = true;
      }, function (e) { api.status = 'error'; paintDot(); toast('تعذّرت المزامنة: ' + (e.code === 'permission-denied' ? 'لا توجد صلاحية — راجع قواعد الحماية في Firebase' : e.message)); if (state.screen === 'settings') quietRender(); });
    }
    api.init = function () {
      if (!window.firebase || !firebase.initializeApp) { api.status = 'nolib'; return; }
      try {
        firebase.initializeApp(FB_CONFIG);
        db = firebase.firestore();
        db.enablePersistence().catch(function () {});
        auth = firebase.auth();
        api.ready = true;
        if (!settings.noGate) gate('wait');
        auth.onAuthStateChanged(function (u) {
          if (!settings.noGate) gate(u ? null : 'login');
          api.user = u ? (u.email || 'مستخدم') : null;
          if (u) { migrated = false; api.seen = false; listen(); api.pullShared(); } else { if (unsub) unsub(); unsub = null; api.status = 'off'; }
          paintDot();
          if (state.screen === 'settings') quietRender();
        });
      } catch (e) { api.status = 'nolib'; }
    };
    api.signIn = function (email, pass) {
      if (!api.ready) return Promise.reject(new Error('مكتبة المزامنة غير متوفرة في هذه النسخة'));
      return auth.signInWithEmailAndPassword(email, pass).catch(function (e) {
        var m = { 'auth/invalid-credential': 'البريد أو كلمة المرور غير صحيحة', 'auth/wrong-password': 'كلمة المرور غير صحيحة', 'auth/user-not-found': 'الحساب غير موجود', 'auth/invalid-email': 'صيغة البريد غير صحيحة', 'auth/network-request-failed': 'لا يوجد اتصال بالإنترنت', 'auth/too-many-requests': 'محاولات كثيرة، حاول بعد قليل' }[e.code];
        throw new Error(m || e.message);
      });
    };
    api.signOut = function () { return auth ? auth.signOut() : Promise.resolve(); };
    api.reset = function (email) { return auth ? auth.sendPasswordResetEmail(email) : Promise.reject(new Error('غير متوفر')); };
    api.on = function () { return !!(api.ready && api.user); };
    api.put = function (c) { if (!api.on() || c._x) return; try { db.collection('courses').doc(c.id).set(clean(c)).catch(function (e) { toast('تعذّر رفع الدورة: ' + e.message); }); } catch (e) { toast('تعذّر رفع الدورة: ' + e.message); } };
    api.del = function (id) { if (!api.on()) return; db.collection('courses').doc(id).delete().catch(function () {}); db.collection('images').doc(id).delete().catch(function () {}); };
    api.putImage = function (id, data) {
      if (!api.on() || !data) return;
      shrink(data, 900000).then(function (d) { if (d) db.collection('images').doc(id).set({ data: d, at: Date.now() }).catch(function () {}); });
    };
    api.getImage = function (id) {
      if (!api.on()) return Promise.resolve(null);
      return db.collection('images').doc(id).get().then(function (s) { var d = s.exists ? s.data().data : null; if (d) idb.put(id, d).catch(function () {}); return d; }, function () { return null; });
    };
    /* إعدادات خدمة ملفات Google مشتركة بين كل أجهزة الشعبة (بعد تسجيل الدخول فقط) */
    var SHARED = function () { return db.collection('images').doc('_wathiq_config'); };
    api.pushShared = function () {
      if (!api.on() || !settings.gsUrl || !settings.gsKey) return;
      SHARED().set({ cfg: { gsUrl: settings.gsUrl, gsKey: settings.gsKey }, at: Date.now(), by: api.user }).catch(function () {});
    };
    api.pullShared = function () {
      if (!api.on()) return;
      SHARED().get().then(function (snap) {
        var c = snap.exists && snap.data() && snap.data().cfg;
        if (c && c.gsUrl && c.gsKey && (c.gsUrl !== settings.gsUrl || c.gsKey !== settings.gsKey)) {
          settings.gsUrl = c.gsUrl; settings.gsKey = c.gsKey; saveSettings();
          if (state.screen === 'settings') quietRender();
        } else if (!c && settings.gsUrl && settings.gsKey) api.pushShared();
      }).catch(function () {});
    };
    api.pushAll = function () { courses.concat(trash).forEach(function (c) { api.put(c); }); return courses.length; };
    api.resync = function (cb) { if (!api.on()) return false; api.onFresh = cb; listen(); return true; };
    api.flush = function () { if (api.pendingRender) quietRender(); };
    return api;
  })();
  /* إشعار المزامنة: من أضاف كتاباً جديداً من جهاز آخر */
  function syncNote(L) {
    var c = L[0], who = userName(c.lastBy), el = document.createElement('button');
    el.className = 'snote press'; el.innerHTML = '<i>' + kIcon(isWS(c) ? 'ws' : 'course', 20) + '</i><span><b>' + (L.length === 1 ? 'أضاف ' + esc(who) + ' كتاباً' : 'أُضيف ' + L.length + ' كتب من أجهزة أخرى') + '</b><small>' + esc(L.length === 1 ? '«' + (c.name || 'بدون اسم') + '» · الآن' : L.slice(0, 2).map(function (x) { return x.name || ''; }).join('، ') + (L.length > 2 ? '…' : '')) + '</small></span><em>' + (L.length === 1 ? 'فتح' : 'عرض') + '</em>';
    var old = document.querySelector('.snote'); if (old) old.remove();
    document.body.appendChild(el); hap('note'); try { sfx.ok(); } catch (e) {}
    requestAnimationFrame(function () { el.classList.add('show'); });
    var t = setTimeout(hide, 6000);
    function hide() { clearTimeout(t); el.classList.remove('show'); setTimeout(function () { el.remove(); }, 350); }
    el.onclick = function () { hide(); if (L.length === 1) openCourse(c.id); else { state.sort = 'arch'; go('archive'); } };
  }
  function getImage(id) { return idb.get(id).then(function (d) { return d || cloud.getImage(id); }, function () { return cloud.getImage(id); }); }
  function saveSettings() { store(K_SET, settings); }
  /* ---------- سلة المهملات ---------- */
  var TRASH_DAYS = 30;
  function stamp2(rec) { rec.lastBy = cloud.user || 'هذا الجهاز'; rec.lastAt = Date.now(); return rec; }
  function trashCourse(id, quiet) {
    var c = courses.find(function (x) { return x.id === id; }); if (!c) return;
    courses = courses.filter(function (x) { return x.id !== id; });
    c.trashed = Date.now(); stamp2(c); trash.push(c); saveCourses(); cloud.put(c); if (quiet) return; hap('del');
    toast('نُقلت إلى سلة المهملات — يمكن استرجاعها خلال ' + TRASH_DAYS + ' يوماً');
  }
  function restoreCourse(id) {
    var c = trash.find(function (x) { return x.id === id; }); if (!c) return;
    trash = trash.filter(function (x) { return x.id !== id; });
    delete c.trashed; stamp2(c); courses.push(c); saveCourses(); cloud.put(c); haptic(15); sfx.ok(); toast('تم استرجاع «' + (c.name || 'الدورة') + '»');
  }
  function purgeCourse(id) { trash = trash.filter(function (x) { return x.id !== id; }); saveCourses(); cloud.del(id); idb.del(id).catch(function () {}); idb.del('x:' + id).catch(function () {}); delete xSig[id]; }
  function purgeOld() { var lim = Date.now() - TRASH_DAYS * 864e5; trash.filter(function (c) { return c.trashed < lim; }).forEach(function (c) { purgeCourse(c.id); }); }
  function haptic(ms) { try { if (settings.haptic !== false && navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) {} }
  /* اهتزاز مميّز لكل نوع من الإجراءات */
  var HP = { save: [14, 50, 22], del: [45], sel: [7], note: [10, 70, 10], err: [25, 40, 25, 40, 25], tick: [5] };
  function hap(k) { haptic(HP[k] || 12); }
  var SYNC_ST = { ok: ['ok', 'متصل ومتزامن'], pending: ['wait', 'جارٍ رفع التغييرات…'], sync: ['wait', 'جارٍ الاتصال…'], offline: ['warn', 'دون إنترنت — تُرفع التغييرات عند عودة الاتصال'], error: ['err', 'خطأ في المزامنة'], off: ['off', 'المزامنة غير مفعّلة'], nolib: ['off', 'المزامنة غير متوفرة'] };
  function syncDot() { var st = SYNC_ST[cloud.status] || SYNC_ST.off; return '<i class="sdot ' + st[0] + '" role="img" aria-label="' + st[1] + '" title="' + st[1] + '"></i>'; }
  function paintDot() { var st = SYNC_ST[cloud.status] || SYNC_ST.off; Array.prototype.forEach.call(document.querySelectorAll('.sdot'), function (el) { el.className = 'sdot ' + st[0]; el.setAttribute('aria-label', st[1]); el.title = st[1]; }); }
  function dupOf(c) {
    var n = numParts(c.num)[0]; if (!n) return null;
    var y = (parseDate(c.date) || {}).y;
    return courses.find(function (x) { if (x.id === c.id || numParts(x.num)[0] !== n) return false; var y2 = (parseDate(x.date) || {}).y; return !y || !y2 || y === y2; }) || null;
  }
  /* تطابق تام بالعدد والتاريخ (يوم/شهر/سنة) */
  function sameDate(a, b) { var p = parseDate(a.date), q = parseDate(b.date); return !!(p && q && p.y === q.y && p.m === q.m && p.d === q.d); }
  /* تطبيع النص العربي ومقارنة تشابه الأسماء (لكشف التعارض) */
  function normAr(t) { return String(t || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^\u0621-\u064Aa-z0-9\s]/gi, ' ').replace(/\s+/g, ' ').trim(); }
  var STOPW = { 'في': 1, 'من': 1, 'على': 1, 'الى': 1, 'عن': 1, 'و': 1, 'مع': 1, 'دوره': 1, 'ورشه': 1, 'عمل': 1 };
  function tokens(t) { return normAr(t).split(' ').map(function (w) { return w.replace(/^(وال|بال|لل|ال|و)(?=.{3,})/, ''); }).filter(function (w) { return w.length > 1 && !STOPW[w]; }); }
  function nameSim(a, b) { var A = tokens(a), B = tokens(b); if (!A.length || !B.length) return 0; var set = {}; B.forEach(function (w) { set[w] = 1; }); var n = A.filter(function (w) { return set[w]; }).length; return 2 * n / (A.length + B.length); }
  function similarOf(c) {
    if (!c.name) return null; var now = Date.now(), best = null, bs = 0;
    courses.forEach(function (x) { if (x.id === c.id) return; var at = archAt(x); if (!at || Math.abs(now - at) > 7 * 864e5) return; var sc = nameSim(x.name, c.name); if (sc >= 0.75 && sc > bs) { bs = sc; best = x; } });
    return best;
  }
  function agoDays(at) { var d = Math.floor((Date.now() - at) / 864e5); return d <= 0 ? 'اليوم' : d === 1 ? 'أمس' : d === 2 ? 'قبل يومين' : 'قبل ' + d + ' أيام'; }
  /* سجل التعديلات */
  var HFIELDS = [['name', 'الاسم'], ['num', 'العدد'], ['date', 'تاريخ الكتاب'], ['cdate', 'تاريخ الإقامة'], ['dur', 'المدة'], ['place', 'مكان الإقامة'], ['att', 'الحضور'], ['male', 'الذكور'], ['female', 'الإناث'], ['cat', 'التصنيف'], ['fee', 'نوع الدورة'], ['by', 'المحرر'], ['kind', 'النوع']];
  function hval(k, v) { if (k === 'by') return v ? edFull(v) : 'غير محدد'; if (k === 'kind') return v === 'ws' ? 'ورشة' : 'دورة'; return String(v == null || v === '' ? '—' : v); }
  function diffRec(o, n) {
    var ch = [];
    var add = function (f, a, b) { ch.push({ f: f, a: a, b: b }); };
    HFIELDS.forEach(function (f) { var a = o[f[0]] == null ? '' : String(o[f[0]]), b = n[f[0]] == null ? '' : String(n[f[0]]); if (a !== b) add(f[1], hval(f[0], o[f[0]]), hval(f[0], n[f[0]])); });
    var la = (o.lect || []).join('،'), lb = (n.lect || []).join('،'); if (la !== lb) add('المحاضرون', (o.lect || []).length + ' أسماء', (n.lect || []).length + ' أسماء');
    var pa = (o.parts || []).length, pb = (n.parts || []).length; if (pa !== pb || JSON.stringify(o.parts || []) !== JSON.stringify(n.parts || [])) add('قائمة الحضور', pa + ' اسماً', pb + ' اسماً');
    if (!o.hasImage && n.hasImage) add('صورة الكتاب', 'غير مرفقة', 'مرفقة');
    return ch;
  }
  function addHist(rec, ent) { ent.at = ent.at || Date.now(); ent.by = cloud.user || 'هذا الجهاز'; rec.hist = (rec.hist || []).concat([ent]).slice(-40); return rec; }
  function histSheet(c) {
    var H = (c.hist || []).slice().reverse();
    var when = function (t) { return new Date(t).toLocaleString('ar-IQ-u-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }); };
    var T = { 'new': 'أُرشف لأول مرة', rep: 'حلّ محل نسخة سابقة', bulk: 'تعديل جماعي' };
    return '<div class="sheet s6 hist' + (state.histOpen ? ' open' : '') + '"><button class="htoggle press" data-act="htoggle" aria-expanded="' + !!state.histOpen + '"><span>' + MI.clock + 'سجل التعديلات</span><i>' + H.length + '</i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<div class="hwrap"><div class="hin">' + (H.length ? '<ol class="hlist">' + H.map(function (e) {
        return '<li><div class="hh"><b>' + esc(userName(e.by)) + '</b><small>' + when(e.at) + '</small></div>' + (T[e.t] ? '<span class="ht">' + T[e.t] + (e.note ? ' — ' + esc(e.note) : '') + '</span>' : '') +
          (e.ch || []).map(function (x) { if (Array.isArray(x)) x = { f: x[0], a: x[1], b: x[2] }; return '<div class="hc"><em>' + esc(x.f) + '</em><s>' + esc(x.a) + '</s><span>←</span><b>' + esc(x.b) + '</b></div>'; }).join('') + '</li>';
      }).join('') + '</ol>' : '<p class="note">لا يوجد سجل لهذا الكتاب بعد — يبدأ التسجيل من الإصدار 8.1 مع أول تعديل.</p>') + '</div></div></div>';
  }
  function exactDupOf(c) {
    var n = numParts(c.num)[0]; if (!n) return null;
    return courses.find(function (x) { return x.id !== c.id && numParts(x.num)[0] === n && sameDate(x, c); }) || null;
  }
  var THEMES = {
    seal: ['الأصلي', 'linear-gradient(160deg, #2F4FA8 0%, #3C3F94 55%, #5A3E80 100%)', '#1E3A8A', '#2F5BD3', '#7FA3F5', '#DCE5F7', '#EEF3FD', '#26468F', '#172F6E', '#3459B8'],
    emerald: ['زمردي', 'linear-gradient(160deg, #1F8466 0%, #156250 55%, #0E4640 100%)', '#0F5A45', '#1F8A66', '#7FD1B0', '#D8F0E6', '#EEF8F3', '#1B6B52', '#0F4536', '#23876A'],
    wine: ['عنابي', 'linear-gradient(160deg, #9A2F42 0%, #75223A 55%, #4E1A33 100%)', '#6E1F35', '#A4324A', '#E9A3B1', '#F6DCE2', '#FBEFF2', '#7A2436', '#4E1626', '#9A2F42'],
    royal: ['بنفسجي', 'linear-gradient(160deg, #6446B4 0%, #4C3394 55%, #30236A 100%)', '#3F2A85', '#6A4FD0', '#B8A6F4', '#E5DEFA', '#F3F0FD', '#4C3595', '#2D2063', '#6446B4'],
    teal: ['فيروزي', 'linear-gradient(160deg, #158A9A 0%, #0F6A7E 55%, #0B4C60 100%)', '#0B4A5E', '#138CA0', '#80D5E0', '#D6F0F3', '#EEF9FA', '#106B7B', '#0A4250', '#158A9A'],
    night: ['ليلي', 'linear-gradient(160deg, #36425A 0%, #242C3D 55%, #151A25 100%)', '#1E2533', '#46587A', '#A9B8D2', '#E1E6EE', '#F1F4F8', '#2B3445', '#141923', '#3A4760'],
    gold: ['ذهبي', 'linear-gradient(160deg, #A9802A 0%, #86621B 55%, #5E4413 100%)', '#6B4E12', '#B08A2E', '#E8C877', '#F5ECD5', '#FBF6EA', '#8A6820', '#5A4210', '#A9802A']
  };
  function applyTheme() {
    var t = THEMES[settings.theme] || THEMES.seal, r = document.documentElement.style;
    ['--band', '--blue', '--mid', '--soft', '--tint', '--row', '--deep', '--deep2', '--pocket'].forEach(function (k, i) { r.setProperty(k, t[i + 1]); });
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t[8];
  }
  /* نمط الواجهة: الكلاسيكي الحالي أو «الهادئ» بألوان ناعمة */
  function applyUI() {
    var soft = settings.ui === 'soft';
    document.body.classList.toggle('soft', soft);
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = soft ? '#F3F3F8' : (THEMES[settings.theme] || THEMES.seal)[8];
  }
  function applyDark() {
    var on = false;
    document.body.classList.toggle('dark', on);
    var mt = document.querySelector('meta[name=theme-color]'); if (mt && on) mt.content = '#0A0F24'; else if (!on) applyTheme();
  }
  setInterval(function () { if (settings.dark === 'auto') applyDark(); }, 600000);
  function applyScale() {
    var w = window.innerWidth, h = window.innerHeight, mode = settings.display || 'auto', z = 1;
    var desk = mode === 'auto' && w >= 1000 && w > h * 1.15 && !(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    if (!desk && (mode === 'tablet' || (mode === 'auto' && Math.min(w, h) >= 600))) z = Math.max(1.15, Math.min(w / 430, h / 860, 2.4));
    var was = document.body.classList.contains('desk');
    document.body.classList.toggle('desk', desk);
    if (was !== desk && typeof state !== 'undefined' && state && state.screen && app && app.firstChild) render();
    document.documentElement.style.setProperty('--z', z);
    document.body.classList.toggle('tablet', z > 1);
    document.body.style.zoom = z > 1 ? z : '';
  }

  /* ---------- أدوات ---------- */
  var app = document.getElementById('app');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function digits(s) { return String(s == null ? '' : s).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }); }
  function num(v) { return parseInt(digits(v).replace(/[^0-9]/g, ''), 10) || 0; }
  function uid() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function lectCount(c) { return c.lc !== undefined && c.lc !== '' ? num(c.lc) : (c.lect || []).length; }
  function numDate(c) { return [c.num, c.date].filter(Boolean).map(esc).join(' · '); }
  function parseDate(str) {
    var t = digits(str || ''), m = t.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
    if (m) return { y: +m[1], m: +m[2], d: +m[3] };
    m = t.match(/(\d{1,2})\D+(\d{1,2})\D+(\d{4})/);
    if (m) return { y: +m[3], m: +m[2], d: +m[1] };
    return null;
  }
  function cDate(c) { var d = parseDate(c.cdate) || parseDate(c.date); if (d && (d.m < 1 || d.m > 12)) d = null; if (d) d.key = d.y * 10000 + d.m * 100 + d.d; return d; }
  function inPeriod(c, y, m) { if (y === 'all') return true; var d = cDate(c); if (!d || d.y !== +y) return false; return m === 'all' || d.m === +m; }
  function years() { var ys = {}; courses.forEach(function (c) { var d = cDate(c); if (d) ys[d.y] = 1; }); return Object.keys(ys).map(Number).sort(function (a, b) { return b - a; }); }
  function periodSelects(id) {
    var ys = years();
    return '<div class="period"><label class="sr" for="' + id + '-y">السنة</label><select id="' + id + '-y" data-period="y"><option value="all">كل السنوات</option>' +
      ys.map(function (y) { return '<option value="' + y + '"' + (String(state.year) === String(y) ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select>' +
      '<label class="sr" for="' + id + '-m">الشهر</label><select id="' + id + '-m" data-period="m"' + (state.year === 'all' ? ' disabled' : '') + '><option value="all">كل الأشهر</option>' +
      MONTHS.slice(1).map(function (n, i) { return '<option value="' + (i + 1) + '"' + (String(state.month) === String(i + 1) ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></div>';
  }
  var REQUIRED = [['name', 'اسم الدورة'], ['num', 'العدد'], ['cdate', 'تاريخ الدورة'], ['att', 'الحضور'], ['cat', 'التصنيف'], ['fee', 'نوع الدورة']];
  function missing(c) { return REQUIRED.filter(function (r) { return !String(c[r[0]] || '').trim(); }).map(function (r) { return r[1]; }); }
  function normName(n) { return String(n || '').replace(/\s+/g, ' ').trim(); }
  var ABC = ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'];
  function bareName(n) { return normName(n).replace(/^([^\s]*\.)+\s*/, ''); }
  function firstLetter(n) { var c = bareName(n).charAt(0); c = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ى': 'ي', 'ة': 'ه', 'ؤ': 'و', 'ئ': 'ي' }[c] || c; return ABC.indexOf(c) !== -1 ? c : '#'; }
  function titleOf(n) {
    var t = normName(n).replace(/\s/g, '').replace(/^ا/, 'أ');
    if (/^أ\.?د\./.test(t)) return 'أ.د.';
    if (/^أ\.?م\.?د\./.test(t)) return 'أ.م.د.';
    if (/^م\.?د\./.test(t)) return 'م.د.';
    if (/^م\.?م\./.test(t)) return 'م.م.';
    return 'أخرى';
  }
  function lecturers() {
    var map = {};
    courses.forEach(function (c) { (c.lect || []).forEach(function (n) { n = normName(n); if (!n) return; var k = n.replace(/[\s.]/g, ''); if (!map[k]) map[k] = { name: n, key: k, courses: [], att: 0 }; map[k].courses.push(c); map[k].att += num(c.att); }); });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.courses.length - a.courses.length || b.att - a.att; });
  }
  /* صور الكتب الأصلية في IndexedDB */
  var idb = (function () {
    var dbp;
    function open() { return dbp || (dbp = new Promise(function (res, rej) { var r = indexedDB.open('wathiq', 1); r.onupgradeneeded = function () { r.result.createObjectStore('images'); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; })); }
    function run(mode, fn) { return open().then(function (db) { return new Promise(function (res, rej) { var t = db.transaction('images', mode), req = fn(t.objectStore('images')); t.oncomplete = function () { res(req && req.result); }; t.onerror = function () { rej(t.error); }; }); }); }
    return {
      put: function (k, v) { return run('readwrite', function (st) { return st.put(v, k); }); },
      get: function (k) { return run('readonly', function (st) { return st.get(k); }); },
      putMany: function (pairs) { return open().then(function (db) { return new Promise(function (res, rej) { var t = db.transaction('images', 'readwrite'), st = t.objectStore('images'); pairs.forEach(function (p) { st.put(p[1], p[0]); }); t.oncomplete = function () { res(); }; t.onerror = function () { rej(t.error); }; t.onabort = function () { rej(t.error); }; }); }); },
      getMany: function (keys) { return open().then(function (db) { return new Promise(function (res, rej) { var t = db.transaction('images'), st = t.objectStore('images'), out = new Array(keys.length); keys.forEach(function (k, i) { var r = st.get(k); r.onsuccess = function () { out[i] = r.result; }; }); t.oncomplete = function () { res(out); }; t.onerror = function () { rej(t.error); }; }); }); },
      del: function (k) { return run('readwrite', function (st) { return st.delete(k); }); },
      all: function () { return open().then(function (db) { return new Promise(function (res, rej) { var out = {}, t = db.transaction('images'), cur = t.objectStore('images').openCursor(); cur.onsuccess = function () { var c = cur.result; if (c) { out[c.key] = c.value; c.continue(); } }; t.oncomplete = function () { res(out); }; t.onerror = function () { rej(t.error); }; }); }); }
    };
  })();
  /* حفظ ملف ومشاركته (Excel / PDF / نسخة احتياطية) */
  function saveFile(name, b64, mime, title) {
    var P = window.Capacitor && window.Capacitor.Plugins;
    if (P && P.Filesystem && P.Share && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      return P.Filesystem.writeFile({ path: name, data: b64, directory: 'CACHE' }).then(function (r) {
        return P.Share.share({ title: title, files: [r.uri], dialogTitle: 'حفظ أو مشاركة الملف' }).catch(function () {});
      });
    }
    var bin = atob(b64), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    try {
      var file = new File([arr], name, { type: mime });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) && 'ontouchend' in document) return navigator.share({ files: [file], title: title }).catch(function () {});
    } catch (e) {}
    var url = URL.createObjectURL(new Blob([arr], { type: mime })), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    return Promise.resolve();
  }
  function utf8b64(str) { var bytes = new TextEncoder().encode(str), bin = '', CH = 0x8000; for (var i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH)); return btoa(bin); }
  function stamp() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  /* دورات مركزنا: الدورات التي مكان إقامتها الرئيسي «مركز التعليم المستمر» (لا التي فيها المركز شريكاً) */
  var CENTER = 'مركز التعليم المستمر';
  var CEN_LOGO = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMTQ5IDI5MjgiPjxwYXRoIGZpbGw9IiMxQjM2NUQiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMjkxNkwwIDI5MjRMMiAyOTI2TDIxNDggMjkyNkwyMTQ4IDI5MTNMMjEyOSAyOTAzTDIxMDcgMjg3Nkw0MyAyODc2TDIxIDI5MDJMOCAyOTExTDIgMjkxM1pNMTMyMyAyODUwTDEzMjMgMjg1N0wxMzI1IDI4NTlMMjEwMSAyODU4TDIxMDEgMjg0OUwyMDk5IDI4NDhMMTMyNSAyODQ4Wk00NyAyODUwTDQ3IDI4NTdMNDkgMjg1OUw4MjMgMjg1OUw4MjUgMjg1N0w4MjUgMjg1MEw4MjMgMjg0OEw0OSAyODQ4Wk04ODYgMjc1NEw4ODUgMjg0NUw4ODggMjg0OEwxMjYzIDI4NDdMMTI2MiAyNzUzWk03MzMgMjczMkw2ODUgMjczMkw2NzYgMjc1MEw2NzggMjc1Mkw2ODkgMjc0Mkw3MjEgMjc0Mkw3MjMgMjc0NEw2OTYgMjgyMEw2OTYgMjgyM0w3MDEgMjgyNEw3MDQgMjgyMUw3MTcgMjc4MEw3MzQgMjczNFpNMTU3MyAyNzMxTDE1NjUgMjczNUwxNTU1IDI3NDdMMTU1MCAyNzY0TDE1NDkgMjc4M0wxNTUyIDI3OTlMMTU1OSAyODE0TDE1NzAgMjgyM0wxNTgzIDI4MjRMMTU5NCAyODE4TDE2MDQgMjgwM0wxNjA4IDI3ODVMMTYwOCAyNzY1TDE2MDEgMjc0NUwxNTkxIDI3MzRMMTU4NSAyNzMxWk0xNTc3IDI3MzRMMTU4MyAyNzM1TDE1OTEgMjc0M0wxNTk2IDI3NjhMMTU5NiAyNzg1TDE1OTMgMjgwNUwxNTg5IDI4MTRMMTU4MiAyODIwTDE1NzUgMjgyMEwxNTY3IDI4MTNMMTU2MyAyODAxTDE1NjEgMjc4MUwxNTYzIDI3NTRMMTU2NiAyNzQ0TDE1NzEgMjczN1pNMTQ0NSAyNzMxTDE0NDAgMjczMUwxNDIzIDI3NDBMMTQyMyAyNzQyTDE0MzIgMjc0MkwxNDM1IDI3NDZMMTQzNSAyODE1TDE0MzAgMjgyMEwxNDI0IDI4MjFMMTQyNSAyODIzTDE0NTYgMjgyMkwxNDQ4IDI4MTlMMTQ0NSAyODE0Wk01MDIgMjczMUw0OTggMjczMUw0ODAgMjc0MEw0ODAgMjc0Mkw0ODggMjc0MUw0OTIgMjc0NUw0OTMgMjc4Mkw0OTIgMjgxNkw0ODggMjgyMEw0ODIgMjgyMUw0ODIgMjgyM0w1MTMgMjgyM0w1MTMgMjgyMUw1MDYgMjgxOUw1MDMgMjgxNVpNMTY0NCAyNzMwTDE2MzMgMjczNEwxNjI0IDI3NDRMMTYyNCAyNzU5TDE2MjkgMjc2N0wxNjM5IDI3NzZMMTYzOSAyNzc4TDE2MjUgMjc5MUwxNjIyIDI3OThMMTYyMiAyODA2TDE2MjQgMjgxMkwxNjMzIDI4MjFMMTY0MSAyODI0TDE2NTUgMjgyNEwxNjY3IDI4MThMMTY3NCAyODA4TDE2NzUgMjc5N0wxNjcyIDI3ODlMMTY1NiAyNzc0TDE2NTYgMjc3MkwxNjcxIDI3NThMMTY3MyAyNzQ4TDE2NzAgMjc0MEwxNjY0IDI3MzRMMTY1MyAyNzMwWk0xNjQ0IDI3ODBMMTY2MSAyNzk0TDE2NjYgMjgwNEwxNjY0IDI4MTNMMTY1OCAyODE5TDE2NTMgMjgyMUwxNjQyIDI4MjBMMTYzNSAyODE0TDE2MzIgMjgwOEwxNjMyIDI3OTNMMTYzNiAyNzg2Wk0xNjQ0IDI3MzRMMTY1NSAyNzM1TDE2NjMgMjc0M0wxNjYzIDI3NTVMMTY2MCAyNzYxTDE2NTIgMjc2OUwxNjQ1IDI3NjZMMTYzNSAyNzU2TDE2MzMgMjc1MUwxNjMzIDI3NDRMMTYzNSAyNzQwWk0xNTIyIDI3MzBMMTUxOSAyNzMxTDE1MTAgMjc0MkwxNDc4IDI3ODhMMTQ3NiAyNzk1TDE0NzggMjc5OUwxNTEzIDI3OTlMMTUxNiAyODAyTDE1MTcgMjgyM0wxNTI2IDI4MjJMMTUyNiAyODAxTDE1MjggMjc5OUwxNTM4IDI3OThMMTUzNyAyNzkwTDE1MjggMjc5MEwxNTI2IDI3ODhMMTUyNiAyNzMyWk0xNTE0IDI3NDdMMTUxNiAyNzQ5TDE1MTUgMjc4OEwxNTEzIDI3OTBMMTQ4NiAyNzkwTDE0ODYgMjc4NVpNNjMzIDI3MzBMNjIxIDI3MzRMNjE0IDI3NDFMNjExIDI3NDlMNjEzIDI3NjJMNjI2IDI3NzdMNjEzIDI3OTBMNjEwIDI3OTZMNjEwIDI4MDlMNjE5IDI4MjBMNjI1IDI4MjNMNjQ0IDI4MjRMNjU0IDI4MTlMNjYyIDI4MDdMNjYzIDI4MDFMNjYwIDI3OTBMNjQzIDI3NzNMNjU3IDI3NjBMNjYwIDI3NTRMNjYwIDI3NDZMNjU1IDI3MzdMNjQ1IDI3MzFaTTYzMCAyNzgxTDYzNSAyNzgyTDY0OSAyNzk1TDY1MyAyODAzTDY1MiAyODEzTDY0MSAyODIxTDYzMyAyODIxTDYyOCAyODE5TDYyMSAyODEyTDYxOSAyODA2TDYyMSAyNzkxWk02MzIgMjczNEw2NDMgMjczNUw2NDggMjczOUw2NTEgMjc0Nkw2NDkgMjc1OEw2MzkgMjc2OUw2MzAgMjc2NEw2MjEgMjc1Mkw2MjIgMjc0MUw2MjcgMjczNlpNNTc0IDI3MzFMNTYyIDI3MzBMNTUzIDI3MzNMNTQzIDI3NDJMNTM4IDI3NTJMNTM4IDI3NzJMNTQxIDI3NzhMNTQ4IDI3ODVMNTU5IDI3ODlMNTY5IDI3ODhMNTc1IDI3ODVMNTgwIDI3ODdMNTc0IDI4MDBMNTY4IDI4MDhMNTU2IDI4MThMNTQ0IDI4MjJMNTQyIDI4MjVMNTU2IDI4MjNMNTY5IDI4MTZMNTg0IDI4MDFMNTkxIDI3ODlMNTk1IDI3NzJMNTk0IDI3NTZMNTg3IDI3NDFMNTgwIDI3MzRaTTU2MSAyNzM1TDU2OCAyNzM1TDU3MiAyNzM3TDU3NyAyNzQyTDU4MiAyNzU2TDU4MiAyNzc2TDU3MCAyNzgzTDU2NCAyNzgzTDU1NyAyNzgwTDU1MiAyNzc0TDU0OSAyNzY2TDU0OSAyNzQ4TDU1MiAyNzQyWk0xOTM4IDI2ODNMMTkyNyAyNjg5TDE5MTkgMjY5OUwxOTE1IDI3MTFMMTkxNiAyNzI1TDE5MjEgMjczNUwxOTMyIDI3NDVMMTkzOSAyNzQ4TDE5NTcgMjc0OEwxOTY1IDI3NDVMMTk3NiAyNzM1TDE5ODAgMjcyN0wxOTgyIDI3MTdMMTk4MCAyNzA0TDE5NzYgMjY5NkwxOTY3IDI2ODdMMTk1NCAyNjgyWk0zODkgMjY4MkwzNzcgMjY4NkwzNjcgMjY5NUwzNjEgMjcwN0wzNjAgMjcxOUwzNjQgMjczMkwzNzQgMjc0M0wzODQgMjc0OEwzOTcgMjc0OUw0MDkgMjc0NUw0MjEgMjczNEw0MjYgMjcyMkw0MjYgMjcwOUw0MTggMjY5M0w0MTEgMjY4N0wzOTkgMjY4MlpNMTE0NSAyNDI2TDExNDQgMjQ5OEwxMTQ5IDI3MzVMMTE1MiAyNzM5TDEyMjMgMjczOUwxMjI1IDI3MzhMMTIyNSAyNzEwTDEyMTkgMjU4OEwxMjE1IDI0NTVMMTIwNSAyNDQ5Wk0xMDAzIDI0MjZMOTU3IDI0NDNMOTM0IDI0NTNMOTMzIDI0NTZMOTIyIDI3MzRMOTIzIDI3MzhMOTI1IDI3MzlMOTk4IDI3MzhMMTAwNCAyNDc2Wk0xMDE4IDI0MjVMMTAxNiAyNDI3TDEwMTEgMjczN0wxMDEzIDI3MzlMMTEzNSAyNzM5TDExMzcgMjczN0wxMTM3IDI2OTNMMTEzMSAyNDI2Wk0xNDEgMjM3OUwxNDIgMjM4NEwxNDggMjM5MUwxNjYgMjQyNkwxNzUgMjQ1M0wxODAgMjQ4OUwxNzkgMjUyMEwxNzUgMjU0M0wxNjkgMjU2MkwxNTkgMjU4NEwxNDAgMjYxMkwxMTQgMjYzOEw5NiAyNjUwTDcyIDI2NjFMNDggMjY2OEwzMyAyNjcwTDQgMjY2OUw4IDI2NzNMMzIgMjY4NEw1OSAyNjkxTDk1IDI2OTFMMTIyIDI2ODRMMTQyIDI2NzVMMTYzIDI2NjFMMTg2IDI2MzhMMjA0IDI2MTFMMjE2IDI1ODRMMjIyIDI1NjFMMjI1IDI1MjZMMjIyIDI0OTZMMjEzIDI0NjRMMTk4IDI0MzRMMTgxIDI0MTFMMTY4IDIzOThaTTExNTEgMjM2NUwxMTUxIDI0MTVMMTIyMCAyNDQ0TDEyMjYgMjQ0NEwxMjI1IDIzOTVMMTIwNiAyMzg2Wk05OTcgMjM2NUw5MjMgMjM5NUw5MjMgMjQ0NEw5OTEgMjQxOEw5OTcgMjQxNFpNMTAwOSAyMzYzTDEwMTAgMjQxM0wxMTM5IDI0MTJMMTEzOCAyMzYyWk01OTUgMjI2M0w1ODQgMjI2OUw1NzQgMjI4M0w1NzQgMjMwNkw1NzggMjMxNEw1OTEgMjMyNUw2MDAgMjMyOEw2MTEgMjMyOEw2MTggMjMyNkw2MjUgMjMyMkw2MzYgMjMwOEw2MzggMjMwMkw2MzggMjI4OEw2MzYgMjI4MUw2MjcgMjI2OUw2MTYgMjI2M1pNMTQ2OSAyMTk0TDE0NDQgMjIyOUwxNDI3IDIyNDVMMTQxMSAyMjU2TDE0MjMgMjI3N0wxNDI2IDIyOTZMMTQyNiAyNDQ2TDE0MjMgMjQ1N0wxNDE2IDI0NjhMMTM4MyAyNDkyTDEzNzIgMjUwNEwxMzU4IDI1MzNMMTM1NCAyNTUzTDEzNTQgMjY2OUwxMzU3IDI2NzVMMTM2NSAyNjgzTDEzNzkgMjY4N0wxNzU2IDI2ODdMMTc2OSAyNjg0TDE3NzkgMjY3NUwxNzgzIDI2NjFMMTc4MiAyNDQyTDE3ODAgMjQ0MUwxNzYwIDI0NDZMMTczMiAyNDU4TDE3MDMgMjQ3OUwxNjg4IDI0OTZMMTY3NSAyNTE4TDE2NjcgMjU0MkwxNjYzIDI1NjJMMTY2MiAyNjAzTDE2NjAgMjYwNUwxNjE4IDI2MDZMMTYwMiAyNjAyTDE1ODMgMjU5MEwxNTcwIDI1NzZMMTU1OCAyNTU0TDE1NTEgMjUyNkwxNTUxIDI1MDVMMTU1NSAyNDg3TDE1NjMgMjQ3MUwxNTc2IDI0NTdMMTU5NCAyNDQ5TDE2MDkgMjQ0OUwxNjIzIDI0NTRMMTYzMSAyNDYwTDE2MzQgMjQ1OUwxNjIyIDI0MzNMMTYwMiAyNDA5TDE2MDIgMjM4MEwxNTk0IDIzNjNMMTU5MiAyMzY0TDE1ODkgMjM3OEwxNTgwIDIzOTRMMTU3MSAyNDA0TDE1NTIgMjQxOUwxNTMxIDI0NDJMMTUxOSAyNDY0TDE1MTMgMjQ4MkwxNTEwIDI0OThMMTUxMCAyNTMxTDE1MTMgMjU0N0wxNTIyIDI1NzNMMTUzMSAyNTkwTDE1NDEgMjYwNEwxNDg4IDI2MDVMMTQ3OSAyNjAwTDE0NzMgMjU5M0wxNDcwIDI1ODVMMTQ2OSAyNTM5Wk0xNzEzIDI1NDdMMTczMyAyNTQ3TDE3NDAgMjU1MUwxNzUwIDI1NjRMMTc1MyAyNTc1TDE3NTAgMjU4OUwxNzQwIDI2MDFMMTczMyAyNjA1TDE3MTMgMjYwNUwxNzAzIDI1OTlMMTY5NSAyNTg4TDE2OTMgMjU4MUwxNjk1IDI1NjVMMTY5OCAyNTU5TDE3MDYgMjU1MVpNMTQwMSAyNTQ3TDE0MjAgMjU0N0wxNDI5IDI1NTJMMTQ0MCAyNTY2TDE0NDEgMjU4M0wxNDM5IDI1ODhMMTQzMCAyNjAwTDE0MjEgMjYwNUwxNDAxIDI2MDVMMTM5NCAyNjAxTDEzODYgMjU5M0wxMzgxIDI1ODBMMTM4MyAyNTY1TDEzODYgMjU1OUwxMzk1IDI1NTBaTTE0MTIgMjA5M0wxNDAxIDIwOTlMMTM5NCAyMTA3TDEzODkgMjEyMEwxMzkwIDIxMzRMMTM5NyAyMTQ3TDE0MDYgMjE1NEwxNDIwIDIxNThMMTQzMiAyMTU3TDE0NDMgMjE1MUwxNDUyIDIxNDBMMTQ1NSAyMTMyTDE0NTUgMjExOEwxNDQ5IDIxMDVMMTQ0MCAyMDk3TDE0MjYgMjA5MlpNMTQxMiAyMDA2TDE0MDIgMjAxMUwxMzkzIDIwMjFMMTM4OSAyMDMxTDEzOTAgMjA1MEwxMzk3IDIwNjFMMTQwOSAyMDY5TDE0MTcgMjA3MUwxNDMyIDIwNzBMMTQ0MyAyMDY0TDE0NTAgMjA1NkwxNDU1IDIwNDNMMTQ1NSAyMDMyTDE0NTAgMjAyMEwxNDM4IDIwMDlMMTQyOCAyMDA1Wk0xMTMzIDE4NzRMMTEzMiAxODg2TDExNDEgMjI4M0wxMTQxIDIzNDdMMTE0OCAyMzUyTDExNjcgMjM1OEwxMjA4IDIzNzZMMTIxMCAyMzc1TDEyMDkgMjMyMkwxMjAwIDIxMzFMMTE5MiAxOTAzTDExNzggMTg5NEwxMTM2IDE4NzRaTTEwMTQgMTg3M0w5NTkgMTkwMEw5NTYgMTkwNEw5NDAgMjI5MUw5NDAgMjMyNUw5MzcgMjM2N0w5MzggMjM3NUwxMDAwIDIzNTJMMTAwNiAyMzQ4TDEwMTYgMTg3NFpNMTAzMCAxODcwTDEwMjggMTg3MUwxMDE4IDIzNDhMMTAyMCAyMzUwTDExMjggMjM1MEwxMTMwIDIzNDdMMTEyMCAxODcyTDExMTggMTg3MFpNMTEzNSAxODM4TDExMzQgMTg0NEwxMTM2IDE4NjJMMTE5NSAxODkxTDExOTkgMTg5MEwxMTk5IDE4NzFMMTE5NyAxODY3Wk0xMDE0IDE4MzlMMTAxMiAxODM4TDk1MSAxODY3TDk0OSAxODcwTDk0OSAxODkwTDk1MyAxODkxTDEwMTIgMTg2MkwxMDE0IDE4NTlaTTEwMjUgMTgzOEwxMDI2IDE4NTdMMTAyOSAxODU5TDExMjEgMTg1OUwxMTIzIDE4NTdMMTEyMyAxODM2TDExMjAgMTgzNEwxMDI4IDE4MzRaTTExMjcgMTU5OUwxMTI2IDE2MTJMMTEzMSAxODIxTDExMzggMTgyN0wxMTg4IDE4NTFMMTE4OSAxODM0TDExODEgMTYyN0wxMTgwIDE2MjVMMTEzMCAxNTk5Wk0xMDIxIDE1OTlMMTAxOCAxNTk5TDk2OSAxNjI0TDk2NyAxNjI3TDk2MSAxODA2TDk1OCAxODUwTDk2MCAxODUxTDEwMTMgMTgyNkwxMDE3IDE4MjFaTTEwMzUgMTU5NEwxMDMzIDE1OTdMMTAzMyAxNjUyTDEwMjggMTgyMUwxMDMwIDE4MjNMMTExOCAxODIzTDExMTkgMTc4M0wxMTE1IDE1OTZMMTExMiAxNTk0Wk0xMTM3IDE1NTBMMTEyNyAxNTgzTDExMjggMTU4NkwxMTgxIDE2MTNMMTE5NyAxNTgyTDExOTYgMTU4MEwxMTUyIDE1NTZaTTEwMTEgMTU0OUw5NTIgMTU4MEw5NTIgMTU4NUw5NjYgMTYxMkw5NzAgMTYxMkwxMDIwIDE1ODZMMTAyMSAxNTgyTDEwMTQgMTU1NFpNMTAyNCAxNTQ3TDEwMzAgMTU3NUwxMDM0IDE1ODNMMTExNSAxNTgzTDExMjUgMTU1MEwxMTI0IDE1NDZaTTY3NyAxNDkyTDY1NyAxNTA0TDY0MCAxNTIwTDYyOSAxNTM1TDYyMCAxNTU0TDYxNCAxNTgwTDYxNCAxNjAyTDYxNiAxNjE1TDYyMyAxNjM2TDYzNCAxNjU1TDY1MSAxNjc0TDY2OSAxNjg3TDY4NSAxNjk1TDcwNiAxNzAxTDcyOSAxNzAyTDc0NiAxNzAwTDc3MCAxNjkyTDc5MiAxNjc4TDgxMCAxNjYwTDgxMSAxNjU3TDc5MiAxNjY2TDc2OSAxNjcyTDc0MCAxNjcyTDcyNSAxNjY5TDcwMiAxNjU5TDY4OSAxNjUwTDY3MyAxNjM0TDY2MCAxNjE0TDY1MSAxNTg4TDY0OSAxNTcyTDY1MCAxNTU1TDY1NCAxNTM3TDY2MCAxNTIyTDY2OSAxNTA3TDY4MiAxNDkxWk0xMDA4IDE0ODVMOTcyIDE1MDRMOTUwIDE1MThMOTUwIDE1NjlMMTAxMCAxNTM1TDEwMTAgMTQ4N1pNMTEzOSAxNDg0TDExMzkgMTUzNUwxMTQ1IDE1NDBMMTE5OCAxNTY5TDExOTkgMTUzNEwxMTk3IDE1MTdaTTEwMjEgMTQ4MkwxMDIyIDE1MzRMMTEyNSAxNTM1TDExMjggMTUzMkwxMTI4IDE0ODNMMTEyNiAxNDgxWk05OTMgMTM1OEw5OTEgMTM3MEw5OTcgMTM3N0w5OTggMTQ3NEwxMDA5IDE0NzBMMTAwOSAxMzk2TDEwMTIgMTM4NEwxMDIyIDEzNzNMMTAyNyAxMzc2TDEwMzQgMTM5MEwxMDM0IDE0NjdMMTA1MCAxNDY4TDEwNTIgMTQ2NkwxMDUyIDEzODZMMTA1NCAxMzc4TDEwNTkgMTM3MEwxMDczIDEzNjBMMTA3NiAxMzYwTDEwODQgMTM2NUwxMDkxIDEzNzJMMTA5NiAxMzgzTDEwOTcgMTQ2N0wxMTEyIDE0NjhMMTExNCAxNDY2TDExMTUgMTM4OUwxMTE2IDEzODRMMTEyMiAxMzc0TDExMjYgMTM3MkwxMTM3IDEzODVMMTEzOSAxMzkzTDExMzkgMTQ2OUwxMTQ2IDE0NzNMMTE1MSAxNDczTDExNTEgMTM3OEwxMTU3IDEzNzBMMTE1NyAxMzYxTDExNDggMTM1MkwxMTI1IDEzMzlMMTEwNSAxMzMzTDEwODYgMTMzMEwxMDYxIDEzMzBMMTA0MiAxMzMzTDEwMjMgMTMzOUwxMDA5IDEzNDZaTTEwMDYgMTMyN0wxMDA2IDEzMzZMMTAyOSAxMzI2TDEwNTAgMTMyMUwxMDkxIDEzMjBMMTExOSAxMzI2TDExNDMgMTMzNkwxMTQwIDEzMTZMMTEzMSAxMjk3TDExMTYgMTI3OUwxMDgwIDEyNTZMMTA3NSAxMjMwTDEwNzIgMTIzMUwxMDY4IDEyNTZMMTAzOSAxMjc0TDEwMjMgMTI4OUwxMDExIDEzMDlaTTEwNzYgMTEzMEwxMDY4IDExMzJMOTI1IDEyMTdMOTIwIDEyMjJMOTExIDE0NDhMODgzIDE0NzNMODgwIDE1NzVMODc3IDE2MjBMODc3IDE2NTVMODQ0IDI1MjhMODQ0IDI1NjdMODQyIDI1ODBMODM3IDI1OTFMODI4IDI2MDBMODE3IDI2MDVMNzk0IDI2MDZMNzc1IDI2MDFMNzY4IDI1OTZMNzYwIDI1ODZMNzU0IDI1NjhMNzU0IDE4OTZMNzU4IDE4NzlMNzY4IDE4NjVMNzY4IDE4NjJMNzU0IDE4NTJMNzM2IDE4MzVMNzI0IDE4MjBMNzEzIDE4MDFMNzEwIDE4MDFMNzEwIDI2NjZMNzE0IDI2NzZMNzIwIDI2ODJMNzI4IDI2ODZMODM1IDI2ODdMODUxIDI2ODVMODYzIDI2NzlMODczIDI2NzBMODc5IDI2NjFMODgyIDI2NTJMODg0IDI2MzhMODg5IDI0NzFMOTAwIDIyMTBMOTAwIDIxNzVMOTA2IDIwNDdMOTI1IDE0OTdMOTU0IDE0NzBMOTU3IDEzNjVMOTYzIDEyNDZMMTA3MiAxMTgxTDEwNzYgMTE4MUwxMTc5IDEyNDJMMTE4NiAxMjQ4TDExOTUgMTQ3MEwxMjIyIDE0OTRMMTI2NCAyNjM4TDEyNjcgMjY1NkwxMjcwIDI2NjNMMTI4NCAyNjc5TDEyOTUgMjY4NUwxMzAzIDI2ODdMMTMwOSAyNjg2TDEzMTAgMjY4M0wxMjkwIDIxNzJMMTI4NyAyMDU3TDEyODQgMjAxMUwxMjg0IDE5NzZMMTI2NyAxNTQxTDEyNjYgMTQ3NUwxMjM3IDE0NDdMMTIyOCAxMjIyTDEyMjMgMTIxN1pNMTA2NyA2NjlMMTA2MSA2NzBMMTA0OSA2NzZMMTAzNyA2ODhMMTAzMCA3MDRMMTAzMCA3MjJMMTAzNiA3MzdMMTA0OCA3NTBMMTA2MCA3NTZMMTA3NyA3NThMMTA5MSA3NTVMMTEwOCA3NDNMMTExNiA3MjlMMTExOCA3MjFMMTExOCA3MDVMMTExMyA2OTFMMTEwMiA2NzhMMTA4NiA2NzBaTTEwNjkgMzkzTDEwNTQgMzk3TDEwNDQgNDAzTDEwMjMgNDI0TDEwMTMgNDM5TDEwMDMgNDU5TDk4NyA1MDJMOTQxIDQ4Mkw5MTggNDc1TDg5NyA0NzJMODY5IDQ3NUw4NTMgNDgzTDg0NCA0OTJMODM1IDUxMEw4MzMgNTI3TDgzNSA1NTFMODQ1IDU4NUw4NjMgNjI1TDg1OSA2MjhMODE4IDY0M0w3OTEgNjU4TDc3OSA2NjdMNzYxIDY4OEw3NTUgNzAzTDc1NCA3MTZMNzYwIDczNkw3NzEgNzUxTDc4MiA3NjFMODEyIDc4MEw4NDAgNzkyTDg2MCA3OThMODYzIDgwMkw4NDQgODQ1TDgzOCA4NjNMODM0IDg4NUw4MzUgOTE0TDg0MiA5MzFMODUyIDk0Mkw4NjQgOTQ5TDg4MSA5NTNMOTE2IDk1MUw5NDggOTQxTDk4NiA5MjNMOTkwIDkyOEw5OTQgOTQzTDEwMDkgOTc5TDEwMjcgMTAwN0wxMDQwIDEwMjBMMTA1NSAxMDI5TDEwNjUgMTAzMkwxMDg1IDEwMzJMMTEwNiAxMDIyTDExMTYgMTAxM0wxMTMxIDk5NEwxMTQzIDk3MkwxMTU0IDk0NUwxMTU5IDkyN0wxMTYyIDkyM0wxMTg4IDkzNkwxMjExIDk0NUwxMjQ1IDk1M0wxMjY3IDk1M0wxMjc4IDk1MUwxMjg5IDk0N0wxMzAyIDkzN0wxMzExIDkyMkwxMzE0IDkxMkwxMzE0IDg3OUwxMzA1IDg0NkwxMjg1IDgwMEwxMzM1IDc4MEwxMzcwIDc1OEwxMzgxIDc0N0wxMzg5IDczNUwxMzk0IDcyMEwxMzk0IDcwNEwxMzg3IDY4NkwxMzgxIDY3OEwxMzY0IDY2MkwxMzM4IDY0NkwxMzE4IDYzN0wxMjkwIDYyOEwxMjg2IDYyNUwxMzA1IDU4MUwxMzEzIDU1NEwxMzE1IDUzOUwxMzE0IDUxM0wxMzA4IDQ5N0wxMjk5IDQ4NkwxMjg3IDQ3OEwxMjcxIDQ3M0wxMjQzIDQ3M0wxMjA4IDQ4MkwxMTYyIDUwMkwxMTQzIDQ1M0wxMTIwIDQxN0wxMTA5IDQwNkwxMDk1IDM5N0wxMDg2IDM5NFpNMTA3MyA4NjZMMTA3OCA4NjdMMTE0NiA5MTVMMTE0MSA5MzRMMTEyOSA5NjRMMTExMSA5OTVMMTA5MiAxMDEyTDEwNzcgMTAxN0wxMDcxIDEwMTdMMTA1NyAxMDEyTDEwMzggOTk1TDEwMTcgOTU4TDEwMDMgOTE5TDEwMDMgOTE0TDEwMzAgODk3Wk0xMDU0IDgyN0wxMDU2IDgyNUwxMDk0IDgyNkwxMDk0IDgyOEwxMDc2IDg0NEwxMDczIDg0NFpNMTEyMiA4MjVMMTE1MiA4MjNMMTE2NCA4MjRMMTE1OSA4NjRMMTE1MyA4OTJMMTE1MCA4OTdMMTE0NiA4OTZMMTA5MSA4NThMMTA4OCA4NTRaTTk4NCA4MjRMOTg5IDgyMkw5OTkgODI0TDEwMjcgODI1TDEwNTggODUxTDEwNjAgODU2TDEwMjAgODg1TDEwMDQgODk1TDk5OCA4OTZMOTkwIDg2NFpNMTI2OCA4MDVMMTI4NSA4MzhMMTI5NyA4NzVMMTI5OSA5MDRMMTI5NyA5MTNMMTI5MSA5MjRMMTI4NSA5MzBMMTI3MyA5MzZMMTI0OSA5MzdMMTIxMiA5MjhMMTE3MCA5MDlMMTE2NiA5MDVMMTE3MyA4NzVMMTE4MiA4MjJMMTE4NiA4MTlMMTIxNCA4MTZaTTg4MSA4MDVMOTMzIDgxNkw5NjMgODE5TDk2NyA4MjJMOTczIDg2MUw5ODMgOTAzTDk3OSA5MDlMOTM5IDkyN0w5MTYgOTM0TDg5OCA5MzdMODgwIDkzN0w4NzAgOTM0TDg1NyA5MjNMODUwIDkwNUw4NTAgODg1TDg1MiA4NzRMODYxIDg0NEw4NzcgODA5Wk0xMTY4IDc4MUwxMTY5IDc4N0wxMTY3IDgwNEwxMTY0IDgwN0wxMTQyIDgwOEwxMTQxIDgwNkwxMTY2IDc4MVpNOTc5IDc4Mkw5ODEgNzgwTDEwMDkgODA3TDEwMDYgODA5TDk4MyA4MDZMOTgxIDgwM1pNMTIxNyA3MjdMMTIzNCA3NDhMMTI1NSA3ODBMMTI1OSA3ODlMMTI1MSA3OTNMMTE4NiA4MDRMMTE4NCA4MDJMMTE4NSA3NjJMMTIxMyA3MjlaTTkzMSA3MjdMOTQwIDczNUw5NjIgNzYxTDk2NiA4MDBMOTY0IDgwNEw5MjcgNzk5TDg5OCA3OTNMODkwIDc4OUw4OTAgNzg2TDg5OCA3NzNaTTExODkgNjkzTDEyMDYgNzExTDEyMDYgNzE0TDExOTAgNzMyTDExODcgNzMwTDExODcgNjk1Wk05NjAgNjkzTDk2MSA3MzFMOTU5IDczM0w5NDMgNzE1TDk0MyA3MTFaTTg3MCA2NDFMODc1IDY0NEw4OTggNjgyTDkyMCA3MTFMOTIwIDcxNUw4OTIgNzUzTDg3NCA3ODNMODcxIDc4NUw4MjkgNzcwTDgwMCA3NTRMNzc5IDczNUw3NzEgNzIxTDc3MCA3MTRMNzcxIDcwNEw3NzQgNjk3TDc4MCA2ODlMNzk3IDY3NEw4MzEgNjU1Wk0xMjc4IDY0MEwxMzE5IDY1NUwxMzUwIDY3MkwxMzY5IDY4OUwxMzc4IDcwN0wxMzc4IDcxN0wxMzc1IDcyNkwxMzY4IDczN0wxMzYwIDc0NUwxMzI4IDc2NkwxMjgyIDc4NEwxMjc2IDc4NEwxMjczIDc4MUwxMjUxIDc0NUwxMjI4IDcxM0wxMjYwIDY2N0wxMjc1IDY0MlpNOTYzIDYyMkw5NjUgNjI0TDk2MiA2NjRMOTM3IDY5NEw5MzEgNjk4TDkxMyA2NzZMODkxIDY0Mkw4OTAgNjM3TDkwNiA2MzFaTTExODcgNjIxTDEyMzkgNjMwTDEyNTUgNjM0TDEyNTkgNjM3TDEyNDMgNjY1TDEyMTcgNjk5TDExODYgNjYzTDExODMgNjI0Wk0xMTQzIDYxOUwxMTY1IDYxOUwxMTY4IDYyMkwxMTcwIDY0MkwxMTY3IDY0NEwxMTQzIDYyMVpNMTAwNyA2MTlMOTg0IDY0M0w5NzkgNjQzTDk4MSA2MjJMOTg0IDYxOVpNMTAzMyA2MTdMMTA1MSA2MTVMMTEwMiA2MTVMMTExNSA2MTdMMTE0NSA2NDRMMTE3MSA2NzJMMTE3MSA3NTNMMTE2MiA3NjRMMTExNSA4MDlMMTAzNSA4MDlMMTAxNiA3OTNMOTc4IDc1M0w5NzggNjcxWk0xMDU0IDU5OEwxMDczIDU4MUwxMDc3IDU4MkwxMDk0IDU5OEwxMDkyIDYwMEwxMDU2IDYwMFpNMTE1MCA1MjlMMTE1MyA1MzNMMTE1NiA1NDVMMTE2NSA2MDFMMTE2MyA2MDNMMTEyMyA2MDFMMTA4OCA1NzFMMTA5MSA1NjdMMTE0NiA1MzBaTTk5OCA1MjlMMTAyNSA1NDRMMTA2MCA1NjlMMTA2MCA1NzJMMTAyNSA2MDFMOTg2IDYwM0w5ODQgNjAxTDk5MCA1NTlaTTEyODYgNDk2TDEyOTIgNTAyTDEyOTcgNTExTDEyOTkgNTIwTDEyOTkgNTQwTDEyOTEgNTczTDEyNzAgNjE5TDEyNjUgNjIxTDEyMTkgNjEwTDExODQgNjA2TDExODAgNTk3TDExNzYgNTY2TDExNjYgNTIyTDExNjcgNTE5TDEyMDIgNTAxTDEyNDMgNDg5TDEyNzEgNDg5Wk04NjQgNDk1TDg3NyA0ODlMOTA2IDQ4OUw5MzkgNDk4TDk3OCA1MTZMOTgyIDUyMEw5ODIgNTI2TDk3MyA1NjNMOTY5IDU5N0w5NjUgNjA2TDkzMiA2MTBMODgwIDYyMUw4NzggNjE5TDg1OSA1NzhMODUyIDU1NEw4NDkgNTM0TDg1MiA1MTBMODU2IDUwM1pNMTA3MCA0MDlMMTA3OCA0MDlMMTA5MSA0MTRMMTExMCA0MzFMMTEyMyA0NTBMMTEzMiA0NjhMMTE0NyA1MDlMMTE0NSA1MTNMMTEwMCA1NDFMMTA3NSA1NjBMMTAyNiA1MjZMMTAwNSA1MTRMMTAwMiA1MTBMMTAxNyA0NjdMMTAzNSA0MzVMMTA1NyA0MTRaTTEyMzEgMTEwTDEyMjkgMTE2TDEyMzAgMTIwTDEzMDMgMTUwTDEzNjAgMTc4TDE0MTMgMjA4TDE0NjUgMjQyTDE1NDUgMzA0TDE1NzQgMzMwTDE2MjMgMzgwTDE2NzEgNDM3TDE3MDEgNDc4TDE3MjkgNTIxTDE3NTggNTcyTDE3ODUgNjI3TDE4MDcgNjgwTDE4MjUgNzMzTDE4NDMgNzk3TDE4NTggODcyTDE4NjcgOTQ0TDE4NzEgMTAyM0wxODcwIDEwODlMMTg2NyAxMTM2TDE4NTggMTIxMEwxODQzIDEyODlMMTgxOSAxMzgwTDE3ODYgMTQ3MUwxNzgzIDE0ODZMMTc4MyAyMzkzTDE3ODUgMjM5NkwxNzkzIDIzOTZMMTc5NCAxNDgzTDE4MjQgMTQwMEwxODUxIDEzMDNMMTg2NiAxMjI4TDE4NzIgMTE4N0wxODgxIDEwODhMMTg4MiAxMDI0TDE4NzggOTQ1TDE4NjYgODU0TDE4NTEgNzg1TDE4MzkgNzQxTDE4MTQgNjY4TDE3OTcgNjI3TDE3NjcgNTY2TDE3MzcgNTEzTDE3MDkgNDcwTDE2NzcgNDI3TDE2MjkgMzcwTDE1OTUgMzM1TDE1NDMgMjg4TDE0OTYgMjUxTDE0NDMgMjE0TDEzODMgMTc4TDEzMzcgMTU0TDEyNjMgMTIxTDEyMzUgMTEwWk05MTYgMTA5TDg0MyAxMzlMNzg4IDE2Nkw3MzMgMTk3TDY4MiAyMzBMNjQ2IDI1Nkw1OTEgMzAxTDU3MCAzMjBMNTA0IDM4OEw0NjYgNDM0TDQyNCA0OTNMMzk0IDU0M0wzNjQgNjAwTDM0MCA2NTVMMzE5IDcxMUwzMDIgNzY4TDI4OSA4MjJMMjc3IDg5MUwyNjggOTgwTDI2NyAxMDY1TDI3MSAxMTM5TDI4MCAxMjEyTDI5OCAxMzA2TDMyMiAxMzkyTDM1NCAxNDgwTDM1NCAyNTU4TDM1NiAyNTYxTDM2MyAyNTYxTDM2NSAyNTU5TDM2NSAxNDc2TDMzMyAxMzkxTDMwOSAxMzA1TDI5MSAxMjE0TDI4MiAxMTQwTDI3OCAxMDY4TDI3OSA5NzdMMjg4IDg5MEwzMDYgNzk2TDMyNCA3MzFMMzQzIDY3N0wzNjYgNjIyTDM5MCA1NzNMNDM4IDQ5Mkw0NzQgNDQyTDUwOSAzOTlMNTQzIDM2Mkw1OTIgMzE1TDYzMSAyODJMNjkxIDIzN0w3NTEgMTk5TDgwMiAxNzFMODUyIDE0N0w5MTkgMTIwTDkxOSAxMTNaTTExNjkgMEwxMTY5IDNMMTE3NyAxNUwxMjExIDQ4TDEyMTggNjFMMTIyMSA3M0wxMjI0IDc2TDEyNjUgOTBMMTMyMiAxMTRMMTQxMSAxNjBMMTQ1NCAxODZMMTUxMSAyMjVMMTU1OCAyNjJMMTYwMSAzMDBMMTY0NyAzNDZMMTY3OSAzODJMMTcxNyA0MzBMMTc0NyA0NzNMMTc4MCA1MjdMMTgxMCA1ODRMMTgzNCA2MzhMMTg1MSA2ODJMMTg2NyA3MzFMMTg4MiA3ODZMMTkwMCA4ODFMMTkwOSA5NjRMMTkxMSAxMDAyTDE5MTEgMTA3MUwxOTA5IDExMTZMMTkwMyAxMTc4TDE4ODUgMTI4N0wxODU4IDEzOTFMMTgzNyAxNDUzTDE4MjQgMTQ4NUwxODI0IDI2NjhMMTgyNyAyNjc1TDE4MzUgMjY4M0wxODUwIDI2ODdMMTkwMSAyNjg3TDE5MjUgMjY2N0wxOTQ2IDI2NjFMMTk1OCAyNjYyTDE5NzIgMjY2N0wxOTgxIDI2NzNMMTk5NCAyNjg2TDIwNzYgMjY4N0wyMTA3IDI2ODJMMjEyOCAyNjcyTDIxNDUgMjY2MUwyMTQ2IDI2NThMMjExOSAyNjU2TDIwOTYgMjY1MEwyMDczIDI2NDBMMjA1NiAyNjI5TDIwMzEgMjYwNUwyMDE2IDI1ODZMMTk5OCAyNTUzTDE5ODYgMjUxNEwxOTgzIDI0OTRMMTk4MyAyNDU1TDE5OTIgMjQxM0wyMDAxIDIzODlMMjAxMCAyMzczTDIwMDkgMjM3MUwxOTkxIDIzODZMMTk3OCAyNDAwTDE5NjYgMjQxN0wxOTUxIDI0NDlMMTk0MyAyNDgwTDE5NDIgMjUyNUwxOTQ1IDI1NDRMMTk1NCAyNTc0TDE5NjkgMjYwNEwxOTY3IDI2MDZMMTkwOCAyNjA1TDE5MDAgMjYwMkwxODkxIDI1OTRMMTg4NSAyNTc5TDE4ODUgMTQ4N0wxOTE2IDEzOTNMMTk0NCAxMjc1TDE5NTkgMTE3NUwxOTY2IDEwNjVMMTk2NSA5NzlMMTk1OSA5MDRMMTk1MyA4NjBMMTk0NCA4MTBMMTkzMiA3NTlMMTkxNyA3MDVMMTkwNCA2NjZMMTg4NCA2MTRMMTg1NCA1NDhMMTgzMCA1MDJMMTgwMyA0NTdMMTc2NSA0MDJMMTcyMiAzNDdMMTY5MCAzMTFMMTYyNSAyNDdMMTU3OSAyMDhMMTUyNiAxNjhMMTQ2MyAxMjdMMTQxMyA5OEwxMzU3IDcwTDEzMDMgNDZMMTIyNCAxNlpNOTgwIDBMOTcxIDFMOTE2IDE5TDgzMSA1Mkw3OTEgNzBMNzExIDExMkw2NTEgMTQ5TDU4NSAxOTZMNTE3IDI1M0w0NjkgMzAwTDQyMSAzNTRMMzc5IDQwOEwzNDYgNDU3TDMwNyA1MjRMMjc0IDU5MkwyNTcgNjMzTDIzNSA2OTVMMjE0IDc2OEwxOTYgODU5TDE4NyA5MzJMMTgzIDk5OEwxODMgMTA4MkwxOTAgMTE4MEwyMDUgMTI3OUwyMTQgMTMyMkwyMzIgMTM5MkwyNjQgMTQ4OEwyNjQgMjY2NkwyNjcgMjY3NUwyNzggMjY4NUwyODkgMjY4N0wzNDcgMjY4N0wzNjggMjY2OEwzODQgMjY2MkwzOTggMjY2MUw0MTMgMjY2NUw0MjIgMjY3MEw0NDEgMjY4N0w0OTYgMjY4Nkw1MDUgMjY4NEw1MTcgMjY3N0w1MjUgMjY2OEw1MzAgMjY1OUw1MzMgMjY2MUw1MzYgMjY2OEw1NDQgMjY3OEw1NjEgMjY4Nkw2MzUgMjY4N0w2NDkgMjY4Mkw2NTYgMjY3NEw2NTkgMjY2Nkw2NjAgMjM3OUw2NTggMjM3OEw2NTUgMjM4MUw2NTIgMjM4OEw2MzYgMjQxMEw2MjEgMjQyNUw2MDAgMjQ0MEw2MTAgMjQ1NEw2MTUgMjQ3MEw2MTYgMjQ4MEw2MTYgMjU4M0w2MTIgMjU5NEw2MDQgMjYwMkw1OTggMjYwNUw1NzIgMjYwNEw1NjIgMjU5N0w1NTYgMjU4M0w1NTYgMjM3OEw1NTMgMjM3OUw1NDIgMjM5OEw1MjYgMjQxN0w0OTYgMjQ0MEw1MDggMjQ1OEw1MTIgMjQ3NUw1MTIgMjU4MEw1MTAgMjU4OUw1MDIgMjYwMEw0OTIgMjYwNUwzNDYgMjYwNUwzMzQgMjU5OEwzMjggMjU5MEwzMjUgMjU3OUwzMjYgMTQ5NUwzMjUgMTQ4NUwzMDMgMTQzMEwyODUgMTM3MkwyNjEgMTI3N0wyNDYgMTE4NEwyNDAgMTEyNUwyMzggMTA4M0wyMzggOTk5TDI0MyA5MjVMMjUyIDg1N0wyNzAgNzcyTDI4MiA3MjlMMzA2IDY1OUwzMjcgNjA5TDM1OCA1NDZMMzg3IDQ5Nkw0MjEgNDQ1TDQ2MCAzOTRMNDkwIDM1OUw1NTEgMjk3TDU3OSAyNzJMNjQ1IDIyMEw2OTQgMTg2TDc1MyAxNTFMODEzIDEyMEw4NjggOTZMOTI2IDc1TDkzMyA1Nkw5MzkgNDZMOTY3IDE5WiIvPjwvc3ZnPg==';
  function mainPlace(p) { return normAr(p).split(/\s+(?:بالتعاون\s+)?مع\s+|\s+بالتعاون\s+/)[0].replace(/\s+/g, ' ').trim(); }
  function inCenter(c) { return mainPlace(c.place) === normAr(CENTER); }
  function cenTab() { return centerList().filter(function (c) { return state.ktab === 'ws' ? isWS(c) : !isWS(c); }); }
  function curList() { return state.screen === 'center' ? cenTab().sort(sorter) : filtered(); }
  function centerList() { return courses.filter(inCenter); }
  var ICON = {
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    cam: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="4"/></svg>',
    gal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/></svg>',
    home: '<path d="M3 11l9-7 9 7v9H3z"/>', arch: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    stats: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>', set: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>',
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
  /* نقرة قصيرة حادة تعطي الصوت وضوحاً */
  function tick(at, vol) {
    var a = ctx(); if (!a) return;
    try {
      var n = Math.floor(a.sampleRate * 0.012), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 6);
      var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'highpass'; f.frequency.value = 3500; g.gain.value = vol || 0.06;
      s.buffer = b; s.connect(f); f.connect(g); g.connect(a.destination); s.start(a.currentTime + (at || 0));
    } catch (e) {}
  }
  var sfx = {
    tap: function () { tick(0, 0.05); blip(2349, 0, 0.035, 0.05, 'triangle'); },
    nav: function () { tick(0, 0.06); blip(1568, 0, 0.06, 0.09, 'triangle'); blip(2637, 0.045, 0.055, 0.16, 'sine'); blip(5274, 0.045, 0.012, 0.08, 'sine'); },
    back: function () { tick(0, 0.06); blip(2637, 0, 0.055, 0.08, 'triangle'); blip(1760, 0.045, 0.06, 0.15, 'sine'); },
    tab: function () { tick(0, 0.07); blip(1976, 0, 0.06, 0.07, 'triangle'); blip(2960, 0.035, 0.05, 0.14, 'sine'); blip(5920, 0.035, 0.01, 0.07, 'sine'); },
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
    /* صوت تقليب ورقة: حفيف ناعم مع طقطقة خفيفة */
    paper: function () {
      var a = ctx(); if (!a) return;
      try {
        [[0, 0.26, 0.11], [0.16, 0.2, 0.07]].forEach(function (p) {
          var n = Math.floor(a.sampleRate * p[1]), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0), last = 0;
          for (var i = 0; i < n; i++) { var k = i / n, env = Math.sin(Math.PI * Math.min(1, k * 1.25)) * (1 - k * 0.4), cr = Math.random() < 0.012 ? 2.2 : 1; last = last * 0.55 + (Math.random() * 2 - 1) * 0.45; d[i] = last * env * cr; }
          var s = a.createBufferSource(), hp = a.createBiquadFilter(), bp = a.createBiquadFilter(), g = a.createGain();
          hp.type = 'highpass'; hp.frequency.value = 900; bp.type = 'peaking'; bp.frequency.value = 3800; bp.gain.value = 5; g.gain.value = p[2];
          s.buffer = b; s.connect(hp); hp.connect(bp); bp.connect(g); g.connect(a.destination); s.start(a.currentTime + p[0]);
        });
      } catch (e) {}
    },
    /* صوت طابعة نافثة للحبر: سحب الورقة، ومرور رأس الطباعة ذهاباً وإياباً، ونقرة تقدّم السطر، ثم إخراج الورقة */
    printer: function (dur) {
      var a = ctx(); if (!a) return;
      try {
        dur = dur || 3; var t0 = a.currentTime, out = a.createGain(); out.gain.value = 0.9; out.connect(a.destination);
        var noise = function (len) { var n = Math.floor(a.sampleRate * len), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; };
        var nb = noise(1.2);
        var whirr = function (t, len, f0, f1, vol) {
          var s = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain(); s.buffer = nb; bp.type = 'bandpass'; bp.Q.value = 2.2;
          bp.frequency.setValueAtTime(f0, t); bp.frequency.linearRampToValueAtTime(f1, t + len);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.05); g.gain.setValueAtTime(vol, t + len - 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
          s.connect(bp); bp.connect(g); g.connect(out); s.start(t, Math.random() * 0.3, len + 0.05);
          var o = a.createOscillator(), og = a.createGain(), lp = a.createBiquadFilter(); o.type = 'square'; o.frequency.setValueAtTime(f0 / 9, t); o.frequency.linearRampToValueAtTime(f1 / 9, t + len); lp.type = 'lowpass'; lp.frequency.value = 600;
          og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(vol * 0.18, t + 0.05); og.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(lp); lp.connect(og); og.connect(out); o.start(t); o.stop(t + len + 0.02);
        };
        var thump = function (t, f, vol) { var o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.5, t + 0.07); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.1); };
        /* سحب الورقة */
        whirr(t0, 0.32, 260, 420, 0.05); thump(t0 + 0.33, 140, 0.09);
        /* مرور الرأس */
        var t = t0 + 0.42, dir = 0;
        while (t < t0 + dur - 0.55) { var len = 0.2 + Math.random() * 0.05; whirr(t, len, dir ? 1500 : 1100, dir ? 1100 : 1500, 0.045); thump(t + len + 0.01, 180, 0.05); t += len + 0.06; dir = 1 - dir; }
        /* إخراج الورقة */
        whirr(t, 0.45, 380, 220, 0.05); thump(t + 0.46, 110, 0.07);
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
      out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.55, t + 0.25); out.connect(a.destination);
      /* ضجيج المحرك الخطّي */
      var len = a.sampleRate * 2, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      var noise = a.createBufferSource(); noise.buffer = buf; noise.loop = true;
      var bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2.2; bp.frequency.value = 900;
      var ng = a.createGain(); ng.gain.value = 0.05; noise.connect(bp); bp.connect(ng); ng.connect(out);
      /* أزيز محرك الخطوة: موجة منشارية منخفضة مع نبض */
      var mot = a.createOscillator(); mot.type = 'sawtooth';
      var mf = a.createBiquadFilter(); mf.type = 'lowpass'; mf.frequency.value = 1400; mf.Q.value = 4;
      var mg = a.createGain(); mg.gain.value = 0.022; mot.connect(mf); mf.connect(mg); mg.connect(out);
      var step = a.createOscillator(); step.type = 'square'; step.frequency.value = 460;
      var sg = a.createGain(); sg.gain.value = 0; var sm = a.createGain(); sm.gain.value = 0.006;
      step.connect(sg); sg.connect(out);
      var trem = a.createOscillator(); trem.frequency.value = 38; trem.connect(sm); sm.connect(sg.gain);
      /* مشوار الرأس الماسح: ذهاب بطيء ثم عودة سريعة */
      var T = t, PASS = 3.2, BACK = 0.9;
      for (var k = 0; k < 12; k++) {
        mot.frequency.setValueAtTime(92, T); mot.frequency.linearRampToValueAtTime(118, T + 0.35); mot.frequency.setValueAtTime(118, T + PASS - 0.2); mot.frequency.linearRampToValueAtTime(90, T + PASS);
        mot.frequency.linearRampToValueAtTime(190, T + PASS + 0.15); mot.frequency.setValueAtTime(190, T + PASS + BACK - 0.15); mot.frequency.linearRampToValueAtTime(92, T + PASS + BACK);
        bp.frequency.setValueAtTime(800, T); bp.frequency.linearRampToValueAtTime(1100, T + PASS); bp.frequency.linearRampToValueAtTime(1900, T + PASS + 0.2); bp.frequency.linearRampToValueAtTime(800, T + PASS + BACK);
        T += PASS + BACK;
      }
      [noise, mot, step, trem].forEach(function (n) { n.start(t); });
      var clunk = function (at) { blip(70, at, 0.12, 0.12, 'square'); blip(140, at + 0.01, 0.05, 0.08, 'triangle'); };
      clunk(0); var cyc = setInterval(function () { clunk(0); setTimeout(function () { clunk(0); }, BACK * 1000); }, (PASS + BACK) * 1000);
      setTimeout(function () { if (laser) clunk(0); }, PASS * 1000);
      laser = { out: out, nodes: [noise, mot, step, trem], tick: cyc };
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
  function confirmBox(msg, okLabel, onOk, onNo, noLabel, title) {
    var m = document.getElementById('modal');
    m.innerHTML = '<div class="box" role="dialog" aria-modal="true">' + (title || '') + '<p>' + esc(msg) + '</p><div class="acts"><button class="btn-main press" data-a="ok">' + esc(okLabel) + '</button><button class="btn-sec press" data-a="no">' + esc(noLabel || 'إلغاء') + '</button></div></div>';
    m.classList.add('show');
    m.onclick = function (e) { var b = e.target.closest('button'); if (!b && e.target !== m) return; m.classList.remove('show'); if (b && b.dataset.a === 'ok') onOk(); else if (onNo) onNo(); };
  }

  /* ---------- التنقل ---------- */
  var ORDER = ['home', 'gallery', 'scan', 'review', 'archive', 'center', 'stats', 'lecturers', 'lecturer', 'report', 'settings', 'trash', 'edit', 'about'];
  var state = { kind: settings.lastKind === 'ws' ? 'ws' : 'course', ktab: 'course', lsort: 'count', lq: '', ltitle: 'الكل', lmin: false, rtype: 'month', screen: 'home', dir: 'fwd', filter: 'الكل', byf: 'all', qf: 'all', q: '', draft: null, editId: null, image: null, year: 'all', month: 'all', sort: 'arch', lecturer: null, compact: !!settings.compact };
  var history = [];
  function go(screen, opts) {
    opts = opts || {};
    if (screen !== 'edit' && state.fixQ && !opts.keepQ) state.fixQ = null;
    if (screen !== 'archive' && state.sel) { state.sel = null; document.body.classList.remove('selmode'); }
    if (state.screen === 'archive' && screen !== 'archive' && screen !== 'edit') resetFind();
    if (screen === 'report' && !opts.center) state.rplace = null;
    if (state.screen === 'report' && screen !== 'report') state.rplace = null;
    var dir = ORDER.indexOf(screen) >= ORDER.indexOf(state.screen) ? 'fwd' : 'back';
    if (!opts.silent) (NAVS.indexOf(screen) !== -1 && NAVS.indexOf(state.screen) !== -1 ? sfx.tab : dir === 'fwd' ? sfx.nav : sfx.back)();
    state.mem = state.mem || {};
    if (!opts.back) state.mem[state.screen] = window.scrollY;
    if (state.screen !== 'scan' && screen !== state.screen && !opts.replace) history.push(state.screen);
    if (state.screen === 'scan' && screen !== 'scan') laserStop();
    state.screen = screen; state.dir = dir; state.enter = true;
    render();
    var y = opts.back && state.mem[screen] ? state.mem[screen] : 0;
    window.scrollTo(0, y);
    if (y) requestAnimationFrame(function () { window.scrollTo(0, y); setTimeout(function () { if (Math.abs(window.scrollY - y) > 40) window.scrollTo(0, y); }, 120); });
  }
  function resetFind() { state.q = ''; state.qf = 'all'; state.filter = 'الكل'; state.byf = 'all'; state.year = 'all'; state.month = 'all'; state.fopen = false; }
  function goBack() {
    if (document.getElementById('modal').classList.contains('show')) { document.getElementById('modal').classList.remove('show'); return true; }
    if (state.sel) { state.sel = null; document.body.classList.remove('selmode'); sfx.back(); render(); return true; }
    if (state.screen === 'home') return false;
    if (state.screen === 'scan') { abortRead(); }
    if (state.screen === 'gallery' && state.gyear) { sfx.back(); state.gyear = null; render(); return true; }
    var prev = history.pop() || 'home';
    if (prev === 'scan' || prev === 'review' && state.screen === 'review') prev = 'home';
    go(prev, { replace: true, back: true });
    return true;
  }

  /* ---------- القوالب ---------- */
  var NAVS = ['home', 'archive', 'center', 'stats', 'settings'], lastTab = 'home';
  function navBar(active) {
    var prev = NAVS.indexOf(lastTab), moved = lastTab !== active;
    var items = [['home', 'الرئيسية', ICON.home], ['archive', 'الأرشيف', ICON.arch], ['center', 'دورات مركزنا', ICON.arch], ['stats', 'الإحصائيات', ICON.stats], ['settings', 'الإعدادات', ICON.set]];
    return '<nav class="nav' + (moved ? ' moved' : '') + '" aria-label="التنقل الرئيسي" style="--i:' + (prev < 0 ? NAVS.indexOf(active) : prev) + '"><span class="blob" aria-hidden="true"></span>' + items.map(function (it) {
      var on = active === it[0], was = moved && lastTab === it[0];
      if (it[0] === 'center') return '<button class="press cen-tab' + (on ? ' on' : '') + (was ? ' was' : '') + '" data-go="center"' + (on ? ' aria-current="page"' : '') + '><span class="ni cen"><img src="' + CEN_LOGO + '" alt=""></span>' + it[1] + '</button>';
      return '<button class="press' + (on ? ' on' : '') + (was ? ' was' : '') + '" data-go="' + it[0] + '"' + (on ? ' aria-current="page"' : '') + '><span class="ni">' + svgNav(it[2]).replace('<svg ', '<svg class="o" ') + '<svg class="f" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true">' + it[2] + '</svg>' + (on && moved ? '<i class="drop"></i>' : '') + '</span>' + it[1] + '</button>';
    }).join('') + '</nav>';
  }
  function pMatch(c, q) { if (!q) return ''; var nq = normAr(q); var p = (c.parts || []).find(function (x) { return normAr(x.n).indexOf(nq) !== -1; }); return p ? p.n : ''; }
  /* تفتيح لون: يمزج اللون مع الأبيض */
  function lighten(hex, k) { var n = parseInt(String(hex).slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; var f = function (v) { return Math.round(v + (255 - v) * k); }; return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')'; }
  function courseCard(c, q, dn) {
    var t = TONES[c.cat] || TONES['علمي'], pm = pMatch(c, q);
    return '<button class="course slim press' + (state.justId === c.id ? ' just' : '') + (state.sel && state.sel[c.id] ? ' picked' : '') + '" data-edit="' + esc(c.id) + '" style="--tone:' + t[2] + ';--cbg:' + lighten(t[1], 0.72) + ';--ctag:' + lighten(t[1], 0.45) + '">' +
      '<span class="strip hd2" style="--tb:' + t[1] + ';color:' + t[2] + '"><span class="hdn"><span class="name">' + esc(c.name || 'دورة بدون اسم') + '</span>' +
      '<span class="hdt">' + (isWS(c) ? '<span class="wsbadge">' + kIcon('ws', 14) + 'ورشة</span>' : '') + '<b class="tag">' + catIcon(c.cat) + esc(c.cat || 'بدون تصنيف') + '</b></span></span>' +
      '<span class="hdd">' + (c.date ? '<span>' + esc(c.date) + '</span>' : '') + (c.num ? '<span>' + esc(c.num) + '</span>' : '') + '</span></span>' +
      '<span class="body">' +
      (c.by ? '<span class="byline">' + edIcon(c.by, 16) + 'حُرِّر بواسطة ' + esc(edFull(c.by)) + '</span>' : '') +
      (missing(c).length ? '<span class="miss">ناقصة: ' + esc(missing(c).join('، ')) + '</span>' : '') +
      (pm ? '<span class="pmatch">من المشاركين: ' + esc(pm) + '</span>' : '') + '</span><span class="wmk" aria-hidden="true">' + (catIcon(c.cat, 92) || kIcon(isWS(c) ? 'ws' : 'course', 92)) + '</span>' + (state.sel ? '<span class="pick" aria-hidden="true"></span>' : '') + (dn ? '<span class="dnum" title="ترتيب الأرشفة في يومه" aria-label="رقم الأرشفة في اليوم ' + dn + '">' + dn + '</span>' : '') + '</button>';
  }
  function courseRow(c, q) {
    var t = TONES[c.cat] || TONES['علمي'], pm = pMatch(c, q);
    return '<button class="crow press' + (state.justId === c.id ? ' just' : '') + '" data-edit="' + esc(c.id) + '" style="--cb:' + t[2] + '"><span class="cic" style="color:' + t[2] + ';background:' + t[0] + '">' + (catIcon(c.cat, 18) || '•') + '</span><span class="cn"><b>' + (isWS(c) ? kIcon('ws', 14) + ' ' : '') + esc(c.name || 'بدون اسم') + '</b>' + (pm ? '<small>👤 ' + esc(pm) + '</small>' : '') + '</span>' + (c.by ? '<span class="cby" title="' + esc(edFull(c.by)) + '">' + edIcon(c.by, 18) + '</span>' : '') + '<span class="cd">' + esc(c.cdate || c.date || '—') + '</span><span class="ca">' + num(c.att) + '<small>حضور</small></span>' + (missing(c).length ? '<i class="cm" title="بيانات ناقصة">!</i>' : '') + '</button>';
  }
  /* رمزا النوع: شهادة للدورة، وأدوات للورشة */
  function kIcon(k, sz) {
    sz = sz || 18;
    var a = '<svg class="ki" width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    return k === 'ws' ? a + '<path d="M14.5 6.5a3.5 3.5 0 0 0 4.6 4.4l-8 8a1.8 1.8 0 0 1-2.6-2.6l8-8a3.5 3.5 0 0 1-2-1.8z"/><path d="M4 4l3.2 3.2M6 3l-3 3 2.2 2.2 3-3z"/><path d="M12.5 14.5l4.8 4.8a1.6 1.6 0 0 0 2.3-2.3l-4.8-4.8"/></svg>'
      : a + '<rect x="3.5" y="4" width="17" height="13" rx="1.6"/><path d="M7 8.5h10M7 11.5h6"/><circle cx="16.5" cy="14.5" r="2.4"/><path d="M15.2 16.6l-.9 3.6 2.2-1.2 2.2 1.2-.9-3.6"/></svg>';
  }
  function glyphMini() {
    return '<svg class="glyph-mini" viewBox="22 10 66 66" width="34" height="34" aria-hidden="true"><g transform="translate(55 44) rotate(45) scale(20)">' +
      '<line x1=".45" y1="-4" x2=".45" y2="5" stroke="#fff" stroke-opacity=".22" stroke-width=".05"/><line x1="1" y1="-4" x2="1" y2="5" stroke="#fff" stroke-opacity=".22" stroke-width=".05"/>' +
      '<path class="hm-head" d="M-1 -1H1V1H-1Z M-.25 -.25V.25H.25V-.25Z" fill="#fff" fill-rule="evenodd"/>' +
      '<g class="hm-slide"><rect class="hm-tail" x=".45" y="1" width=".55" height="1.4" fill="#6E98FF"/><g transform="translate(.725 1.7) rotate(-45) scale(.02)"><polygon class="hm-play" points="-6,-9 -6,9 10,0" fill="#FFC828" opacity="0"/></g></g></g></svg>';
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

  function folderHTML(att) {
    var last = courses.slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); })[0];
    var peek = last ? '<button class="f2-peek press" data-edit="' + esc(last.id) + '"><span class="f2-name">' + esc(last.name || 'بدون اسم') + '</span><small>' + (isWS(last) ? 'ورشة' : 'دورة') + ' · ' + esc(last.cat || 'بدون تصنيف') + ' · ' + esc(last.cdate || last.date || '') + '</small></button>'
      : '<div class="f2-peek empty">لا توجد دورات بعد — صوّر أول كتاب</div>';
    return '<div class="folder2"><span class="f2-tab">الأرشيف</span>' + peek +
      '<div class="f2-pocket"><div class="f2-total"><b>' + courses.length + '</b><span>' + courses.filter(function (c) { return !isWS(c); }).length + ' دورة · ' + courses.filter(isWS).length + ' ورش<br>' + att + ' مشاركاً</span></div>' +
      '<div class="f2-acts"><button class="f2-add press" data-act="manual">＋ إضافة يدوية</button>' +
      '<button class="f2-ic press" data-act="export" aria-label="تصدير إلى Excel"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg></button></div></div></div>' +
      '<div class="minifolders">' + [['course', 'صور كتب الدورات', 'mf-c'], ['ws', 'صور كتب الورش', 'mf-w']].map(function (o) {
        var n = courses.filter(function (c) { return (o[0] === 'ws') === isWS(c) && (c.hasImage || c.thumb); }).length;
        return '<button class="minifolder ' + o[2] + ' press" data-gal="' + o[0] + '"><span class="mf-tab"></span><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/></svg><b>' + o[1] + '</b><small>' + n + ' صورة</small></button>';
      }).join('') + '</div>';
  }
  var DUAS = ['اللهم بارك لنا في أوقاتنا وأعمالنا', 'ربِّ زدني علماً', 'اللهم إنا نسألك علماً نافعاً وعملاً متقبلاً', 'اللهم يسّر ولا تعسّر', 'حسبنا الله ونعم الوكيل', 'اللهم اجعل عملنا خالصاً لوجهك', 'ربِّ اشرح لي صدري ويسّر لي أمري'];
  function greetHTML() {
    var d = new Date(), h = d.getHours(), day = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
    return '<div class="greet"><b>' + (h < 12 ? 'صباح الخير' : 'مساء الخير') + ' — شعبة التدريب</b></div>';
  }
  function vHome() {
    var att = courses.reduce(function (a, c) { return a + num(c.att); }, 0);
    var lec = courses.reduce(function (a, c) { return a + lectCount(c); }, 0);
    var nC = courses.filter(function (c) { return !isWS(c); }).length, nW = courses.length - nC;
    var recent = courses.slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); }).slice(0, 8);
    var miss = courses.filter(function (c) { return missing(c).length; }).length;
    var QI = {
      cam: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
      gal: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
      add: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
      pdf: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4V10h16v8h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg>',
      warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg>',
      img: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h6l2 2h10v10H3z"/></svg>'
    };
    return '<div class="screen home2' + (state.kind === 'ws' ? ' wsmode' : '') + '">' +
      '<header class="band home-head">' + glyphSVG() +
      '<img class="uoa-big" src="img/uoa-white.png" alt="شعار جامعة الأنبار"><div class="uoa-credit"><span>بإشراف أ.د.معاذ هلال جاسم</span><span>إعداد : م.م.تيسير سمير الراوي</span></div>' +
      '<div class="seal-row"><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="64" height="64"><div><b>مركز التعليم المستمر</b><span>شعبة التدريب ' + syncDot() + '</span></div></div>' +
      '<div style="display:flex;flex-direction:column"><h1 style="margin:0"><button class="glyph-btn press" data-act="replay" aria-label="وثيق — إعادة عرض الافتتاحية"><span class="sr">وثيق</span></button></h1>' +
      '<div class="tag-row"><p>أرشيف الدورات الذكي</p></div>' + greetHTML() + '</div></header>' +
      '<div class="hhero"><small>إجمالي الأرشيف</small><div class="hbig"><b data-count="' + courses.length + '">' + courses.length + '</b><span>نشاطاً مؤرشفاً</span></div>' +
      '<div class="hmini"><button class="press" data-ktab="course" data-go="archive"><b>' + nC + '</b>دورة</button><button class="press" data-ktab="ws" data-go="archive"><b>' + nW + '</b>ورشة</button><button class="press" data-go="archive"><b>' + att + '</b>مشاركاً</button><button class="press" data-go="lecturers"><b>' + lec + '</b>محاضراً</button></div></div>' +
      '<div class="qa4"><button class="press p" data-act="camera"><i>' + QI.cam + '</i>تصوير</button><button class="press" data-act="gallery"><i>' + QI.gal + '</i>الاستوديو</button><button class="press" data-act="manual"><i>' + QI.add + '</i>إدخال يدوي</button><button class="press" data-go="report"><i>' + QI.pdf + '</i>تقرير PDF</button></div>' +
      '<div class="kseg" role="group" aria-label="نوع الكتاب"><button class="press' + (state.kind !== 'ws' ? ' on' : '') + '" data-kind="course" aria-pressed="' + (state.kind !== 'ws') + '">' + kIcon('course', 17) + 'أمر جامعي لدورة</button><button class="ws press' + (state.kind === 'ws' ? ' on' : '') + '" data-kind="ws" aria-pressed="' + (state.kind === 'ws') + '">' + kIcon('ws', 17) + 'ورشة عمل</button></div>' +
      '<p class="khint">' + (state.kind === 'ws' ? 'سيُحفظ الكتاب في أرشيف الورش، بالحقول نفسها' : 'اختر نوع الكتاب قبل التصوير — يُحفظ في الأرشيف المناسب') + '</p>' +
      draftHTML() + todayHTML() + missHTML() +
      (function () {
        var G = [['course', 'صور كتب الدورات'], ['ws', 'صور كتب الورش']].map(function (o) { return [o[0], o[1], courses.filter(function (c) { return (o[0] === 'ws') === isWS(c) && (c.hasImage || c.thumb); }).length]; });
        return '<div class="hhero hgal2"><small>أرشيف صور الكتب</small><div class="hbig"><b>' + (G[0][2] + G[1][2]) + '</b><span>صورة كتاب محفوظة</span></div><div class="hg2">' +
          G.map(function (g) { return '<button class="press hg-' + g[0] + '" data-gal="' + g[0] + '"><i>' + QI.img + '</i><span><b>' + g[2] + '</b>' + g[1] + '</span><em>›</em></button>'; }).join('') + '</div></div>';
      })() + '</div>';
  }

  /* شريط إنجاز اليوم */
  function todayHTML() {
    var tk = dayKey(Date.now()), T = courses.filter(function (c) { var a = archAt(c); return a && dayKey(a) === tk; });
    var days = {}, lim = Date.now() - 30 * 864e5;
    courses.forEach(function (c) { var a = archAt(c); if (a && a >= lim && dayKey(a) !== tk) days[dayKey(a)] = (days[dayKey(a)] || 0) + 1; });
    var dk = Object.keys(days), avg = dk.length ? dk.reduce(function (s, k) { return s + days[k]; }, 0) / dk.length : 0, n = T.length;
    var st = !n ? ['idle', 'لم يُؤرشف شيء بعد اليوم'] : !avg ? ['up', 'بداية موفقة'] : n >= avg * 1.15 ? ['up', 'أعلى من المعتاد ▲'] : n >= avg * 0.85 ? ['eq', 'ضمن المعتاد'] : ['dn', 'أقل من المعتاد'];
    var pct = Math.min(100, Math.round(n / Math.max(1, avg * 1.5) * 100));
    return '<button class="htoday press" data-today="1"><div class="ht1"><small>أُرشف اليوم</small><span class="st ' + st[0] + '">' + st[1] + '</span></div>' +
      '<div class="ht2"><b>' + n + '</b><span>' + (n === 1 ? 'كتاب' : n === 2 ? 'كتابان' : n <= 10 ? 'كتب' : 'كتاباً') + '</span><em>متوسط أيام العمل: ' + (Math.round(avg * 10) / 10) + '</em></div>' +
      '<div class="htbar"><i style="width:' + pct + '%"></i>' + (avg ? '<u style="right:' + Math.round(avg / Math.max(1, avg * 1.5) * 100) + '%" title="المتوسط"></u>' : '') + '</div>' +
      '</button>';
  }
  /* لوحة النواقص */
  function noParts(c) { return !(c.parts && c.parts.length); }
  function noImg(c) { return !(c.hasImage || c.thumb); }
  function fixNext(c) { if (!state.fixQ || state.screen !== 'edit') return null; var q = state.fixQ, i = q.indexOf(c.id); for (var k = i + 1; k < q.length; k++) { if (courses.some(function (x) { return x.id === q[k]; })) return q[k]; } return null; }
  function fixPos(c) { var q = state.fixQ, i = q.indexOf(c.id); return (i + 1) + ' من ' + q.length; }
  function fixList() { return courses.filter(function (c) { return missing(c).length || noParts(c) || noImg(c); }).sort(function (a, b) { return archAt(b) - archAt(a); }); }
  function missHTML() {
    var A = courses.filter(function (c) { return missing(c).length; }), B = courses.filter(noParts), C = courses.filter(noImg);
    var L = courses.filter(function (c) { return missing(c).length || noParts(c) || noImg(c); }).sort(function (a, b) { return archAt(b) - archAt(a); });
    if (!L.length) return '<div class="hmiss ok"><i>✓</i><b>الأرشيف مكتمل — لا توجد نواقص</b></div>';
    var show = state.mexp ? L.slice(0, 12) : L.slice(0, 3);
    return '<div class="hmiss"><div class="hm-h"><b>نواقص الأرشيف</b><small>' + L.length + ' كتاباً تحتاج إكمالاً</small></div>' +
      '<div class="hm-c">' + [['ناقصة', 'بيانات ناقصة', A.length, 'w'], ['بلا أسماء', 'بلا قائمة أسماء', B.length, 'p'], ['بلا صورة', 'بلا صورة كتاب', C.length, 'i']].map(function (o) { return '<button class="press ' + o[3] + '" data-mfilter="' + o[0] + '"' + (o[2] ? '' : ' disabled') + '><b>' + o[2] + '</b>' + o[1] + '</button>'; }).join('') + '</div>' +
      '<div class="hm-l">' + show.map(function (c) {
        var tg = missing(c).map(function (x) { return x; }); if (noParts(c)) tg.push('الأسماء'); if (noImg(c)) tg.push('الصورة');
        return '<button class="press" data-fix="' + esc(c.id) + '"><span><b>' + esc(c.name || 'بدون اسم') + '</b><small>' + esc(numParts(c.num)[0] || '') + ' · ينقصه: ' + esc(tg.join('، ')) + '</small></span><em>إكمال ›</em></button>';
      }).join('') + '</div>' + (L.length > 3 ? '<button class="hm-more press" data-act="mexp">' + (state.mexp ? 'عرض أقل' : 'عرض المزيد (' + (L.length - 3) + ')') + '</button>' : '') + '</div>';
  }
  /* البحث الصوتي: التعرّف المدمج في المتصفح إن وُجد، وإلا تسجيل قصير يُرسل إلى Gemini لتحويله إلى نص */
  var MIC_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var voiceOn = false, voiceStop = null;
  function setQ(t) { t = String(t || '').replace(/[.。،]+$/, '').trim(); state.q = t; var qi = document.getElementById('q'); if (qi) qi.value = t; var l = document.getElementById('list'); if (l) l.innerHTML = listHTML(curList()); }
  function micPaint() { var b = document.querySelector('.mic'); if (b) b.classList.toggle('rec', voiceOn); }
  function voiceSearch() {
    if (voiceOn && voiceStop) { voiceStop(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      var r = new SR(); r.lang = 'ar-IQ'; r.interimResults = true; r.maxAlternatives = 1;
      r.onresult = function (e) { var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; setQ(t); };
      r.onend = function () { voiceOn = false; voiceStop = null; micPaint(); };
      r.onerror = function (e) { voiceOn = false; micPaint(); if (e.error === 'not-allowed') toast('اسمح للتطبيق باستخدام الميكروفون'); };
      voiceOn = true; voiceStop = function () { r.stop(); }; micPaint(); haptic(10); toast('تكلّم الآن… اذكر اسم الدورة أو العدد'); r.start(); return;
    }
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) || !(window.AudioContext || window.webkitAudioContext)) { toast('البحث الصوتي غير متاح على هذا الجهاز'); return; }
    if (!settings.geminiKey) { toast('البحث الصوتي يحتاج مفتاح Gemini من الإعدادات'); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), src = ac.createMediaStreamSource(stream), pr = ac.createScriptProcessor(4096, 1, 1), bufs = [], len = 0, done = false;
      pr.onaudioprocess = function (e) { var d = e.inputBuffer.getChannelData(0); bufs.push(new Float32Array(d)); len += d.length; };
      src.connect(pr); pr.connect(ac.destination);
      var tmo = setTimeout(function () { finish(); }, 7000);
      function finish() {
        if (done) return; done = true; clearTimeout(tmo); voiceOn = false; voiceStop = null; micPaint();
        pr.disconnect(); src.disconnect(); stream.getTracks().forEach(function (t) { t.stop(); }); var rate = ac.sampleRate; ac.close();
        if (len < rate * 0.4) { toast('لم يُلتقط صوت'); return; }
        toast('جارٍ التعرّف على الكلام…');
        var b64 = wavB64(bufs, len, rate);
        fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(settings.geminiModel || DEFAULT_GEMINI) + ':generateContent', {
          method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': settings.geminiKey },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inline_data: { mime_type: 'audio/wav', data: b64 } }, { text: 'اكتب نص الكلام المنطوق في هذا التسجيل كما هو، باللغة العربية، دون أي إضافة أو شرح. إذا ذُكر رقم فاكتبه بالأرقام. إذا لم يوجد كلام فأرجع نصاً فارغاً.' }] }], generationConfig: { temperature: 0 } })
        }).then(function (r) { return r.json(); }).then(function (j) {
          var t = (((j.candidates || [])[0] || {}).content || {}).parts; t = t && t.map(function (x) { return x.text || ''; }).join('').trim();
          if (t) { setQ(t); toast('🔎 ' + t); } else toast('لم أتعرّف على كلام — حاول مجدداً');
        }, function () { toast('تعذّر التعرّف — تحقق من الإنترنت'); });
      }
      voiceOn = true; voiceStop = finish; micPaint(); haptic(10); toast('تكلّم الآن… اضغط الميكروفون للإنهاء');
    }, function () { toast('اسمح للتطبيق باستخدام الميكروفون'); });
  }
  function wavB64(bufs, len, rate) {
    var tr = 16000, ratio = rate / tr, n = Math.floor(len / ratio), all = new Float32Array(len), o = 0;
    bufs.forEach(function (b) { all.set(b, o); o += b.length; });
    var dv = new DataView(new ArrayBuffer(44 + n * 2)), ws = function (p, s) { for (var i = 0; i < s.length; i++) dv.setUint8(p + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, tr, true); dv.setUint32(28, tr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n * 2, true);
    for (var i = 0; i < n; i++) { var v = Math.max(-1, Math.min(1, all[Math.floor(i * ratio)])); dv.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7FFF, true); }
    var u = new Uint8Array(dv.buffer), s = ''; for (var k = 0; k < u.length; k += 0x8000) s += String.fromCharCode.apply(null, u.subarray(k, k + 0x8000));
    return btoa(s);
  }
  function vScan() {
    return '<div class="scan no-nav">' +
      '<div class="band-row"><button class="ico-back press" data-act="cancel-scan" aria-label="إلغاء">' + '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div style="display:flex;flex-direction:column;align-items:center"><b>مسح كتاب الأمر</b><small style="display:flex;align-items:center;gap:6px;color:#DBE3FF"><span class="eq"><i style="height:6px"></i><i style="height:12px"></i><i style="height:8px"></i></span>مسح ليزري</small></div>' +
      '<img src="img/uoa-white.png" alt="شعار جامعة الأنبار" width="38" height="44" style="object-fit:contain"></div>' +
      '<div class="scan-frame"><div class="scan-img"><img src="' + (state.image ? state.image.preview : '') + '" alt="صورة كتاب الأمر"><div class="laser"></div><i class="corner c1"></i><i class="corner c2"></i><i class="corner c3"></i><i class="corner c4"></i></div></div>' +
      '<div class="steps"><div class="step"><span class="dot-ok">' + ICON.tick + '</span>تجهيز الصورة</div>' +
      '<div class="step"><span class="dot-wait"></span><span id="scan-msg">قراءة العدد والتاريخ ومتن الأمر…</span></div><div class="bar"><i></i></div>' +
      '<button class="scan-x press" data-act="cancel-scan"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>إلغاء القراءة</button></div></div>';
  }

  function vReview(isNew) {
    var c = state.draft;
    var t = TONES[c.cat] || ['#FFFFFF', '#E8EEFB', '#1E3A8A'];
    var fields = [['num', 'العدد', 0], ['date', 'التاريخ', 0], ['cdate', kname(c, 'تاريخ الدورة', 'تاريخ الورشة'), 0], ['dur', 'المدة', 0], ['lc', 'المحاضرون', 0], ['att', 'الحضور', 0], ['place', 'مكان الإقامة', 1]];
    var dz = c.doubt || [], dc = function (k) { return dz.indexOf(k) !== -1 ? ' doubt' : ''; };
    var hasImg = (isNew && state.image) || c.hasImage;
    return '<div class="screen no-nav">' +
      '<header class="band' + (isWS(c) ? ' ws-band' : '') + '" style="padding-bottom:52px;border-radius:0"><div class="band-row"><button class="ico-back press" data-act="back" aria-label="رجوع">' + ICON.back + '</button>' +
      '<div style="flex:1"><h1 style="font-size:18px">' + (isNew ? 'مراجعة بيانات ' + kname(c, 'الدورة', 'الورشة') : 'تعديل بيانات ' + kname(c, 'الدورة', 'الورشة')) + '</h1><div class="sub">' + (isNew ? 'تمت القراءة · يرجى مراجعة الحقول قبل الحفظ' : 'من الأرشيف · جميع الحقول قابلة للتعديل') + '</div></div>' +
      '<img src="img/uoa-white.png" alt="شعار جامعة الأنبار" width="34" height="40" style="object-fit:contain"></div>' +
      '<div class="typebar" role="group" aria-label="نوع النشاط"><button class="press' + (!isWS(c) ? ' on' : '') + '" data-dkind="course">' + kIcon('course', 17) + 'دورة</button><button class="press ws' + (isWS(c) ? ' on' : '') + '" data-dkind="ws">' + kIcon('ws', 17) + 'ورشة عمل</button><small>يمكن تغيير النوع هنا</small></div></header>' +
      '<div class="rv-body">' +
      (dz.length ? '<div class="doubt-note" role="note">⚠ راجع الحقول المظللة بالذهبي؛ لم يتأكد التطبيق من قراءتها بدقة.</div>' : '') +
      '<div class="card-title' + dc('name') + '" id="title-card" style="background:' + t[0] + '"><div class="strip" id="title-strip" style="background:' + t[1] + ';color:' + t[2] + '"><span style="display:flex;gap:6px;align-items:center"><b id="t-cat" class="tag">' + catIcon(c.cat) + esc(c.cat || 'بدون تصنيف') + '</b><span id="t-fee">' + (c.fee ? '<span class="pill ' + (c.fee === 'مجانية' ? 'free' : 'paid') + '">' + esc(c.fee) + '</span>' : '') + '</span></span><span>' + numDate(c) + '</span></div>' +
      '<label class="sr" for="f-name">اسم الدورة</label><input id="f-name" data-f="name" value="' + esc(c.name) + '" placeholder="' + kname(c, 'اسم الدورة', 'اسم الورشة') + '"></div>' +
      (function () { var dp = dupOf(c), sm = !dp && isNew ? similarOf(c) : null; if (sm) return '<button class="dup-bar sim press" data-dupopen="' + esc(sm.id) + '"><b>⚠ اسم مشابه لكتاب أُرشف ' + agoDays(archAt(sm)) + '</b><span>العدد ' + esc(numParts(sm.num)[0] || '—') + ' · «' + esc(sm.name || 'بدون اسم') + '» — اضغط للمقارنة</span></button>'; return dp ? '<button class="dup-bar press" data-dupopen="' + esc(dp.id) + '"><b>⚠ هذا الكتاب مؤرشف من قبل</b><span>العدد ' + esc(numParts(dp.num)[0]) + ' · «' + esc(dp.name || 'بدون اسم') + '» — اضغط لفتح النسخة المؤرشفة</span></button>' : ''; })() +
      '<div class="sheet s1"><h2>بيانات الكتاب و' + kname(c, 'الدورة', 'الورشة') + '</h2><div class="grid2">' +
      fields.map(function (f) {
        var k = f[0], v = k === 'lc' ? (c.lc === '' && !(c.lect || []).length ? '' : String(lectCount(c))) : (c[k] || '');
        var ctl = '<input id="f-' + k + '" data-f="' + k + '" value="' + esc(v) + '">';
        if (k === 'num') { var np = numParts(v); ctl = '<input type="hidden" id="f-num" data-f="num" value="' + esc(v) + '"><button class="numf press" data-pick="num" aria-label="تعديل العدد"><b id="v-num">' + esc(np[0] || '—') + '</b><span>' + esc(np[1]) + '</span></button>'; }
        if (k === 'date' || k === 'cdate') ctl = '<input type="hidden" id="f-' + k + '" data-f="' + k + '" value="' + esc(v) + '"><button class="datef press" data-pick="' + k + '" aria-label="اختيار ' + f[1] + '">' + ICON_CAL + '<span id="v-' + k + '">' + esc(v || 'اختر') + '</span></button>';
        if (k === 'lc' || k === 'att') ctl = '<input type="hidden" id="f-' + k + '" data-f="' + k + '" value="' + esc(v) + '"><div class="stp"><button class="press" data-step="' + k + ':-1" aria-label="إنقاص">−</button><button class="stv press" data-pick="' + k + '" id="v-' + k + '">' + esc(v || '0') + '</button><button class="press" data-step="' + k + ':1" aria-label="زيادة">+</button></div>';
        return '<div class="frow' + (f[2] ? ' wide' : '') + dc(k === 'lc' ? 'lect' : k) + '"><label for="f-' + k + '">' + f[1] + '</label>' + ctl + '</div>';
      }).join('') +
      '</div><label class="sr" for="f-lect">أسماء المحاضرين</label><textarea id="f-lect" rows="' + Math.max(2, (c.lect || []).length + 1) + '" class="lect' + dc('lect') + '" data-f="lect" placeholder="أسماء المحاضرين — اسم في كل سطر">' + esc((c.lect || []).join('\n')) + '</textarea></div>' +
      partsSheet(c) +
      '<div class="sheet s2"><h2>التصنيف ونوع ' + kname(c, 'الدورة', 'الورشة') + '<small>' + (isNew && c.suggested ? 'اقتراح تلقائي: ' + esc(c.suggested) : 'اختيار يدوي') + '</small></h2>' +
      '<div class="seg two" role="group" aria-label="نوع الدورة">' + FEES.map(function (f) { return '<button class="press' + (c.fee === f ? ' on' : '') + '" data-fee="' + f + '" aria-pressed="' + (c.fee === f) + '">' + f + '</button>'; }).join('') + '</div>' +
      '<div class="seg four" role="group" aria-label="التصنيف">' + CATS.map(function (k) { return '<button class="press' + (c.cat === k ? ' on' : '') + '" data-cat="' + k + '" aria-pressed="' + (c.cat === k) + '">' + catIcon(k, 16) + k + '</button>'; }).join('') + '</div></div>' +
      '<div class="sheet s5"><h2>' + edIcon('', 18) + BY_LABEL + '<small>' + (isNew && c.bySug ? 'قُرئ تلقائياً من الكتاب' : c.by ? 'اختيار يدوي' : 'غير محدد') + '</small></h2>' +
      '<div class="byseg" role="group" aria-label="محرر الأمر">' + EDITORS.map(function (e) { return '<button class="press' + (c.by === e[0] ? ' on' : '') + '" data-by="' + e[0] + '" aria-pressed="' + (c.by === e[0]) + '" style="--ec:' + e[2] + '">' + edIcon(e[0], 26) + '<span>' + e[1] + '</span></button>'; }).join('') + '</div></div>' +
      '<div class="sheet s3"><h2>صورة الكتاب الورقي<small>' + (hasImg || state.attach ? 'اضغط للتكبير' : 'غير مرفقة') + '</small></h2>' +
      (hasImg || state.attach ? '<button class="doc-img press" data-act="view-image" aria-label="عرض صورة الكتاب الأصلية"><img id="doc-thumb" alt="صورة كتاب الأمر"' + ((isNew && state.image) ? ' src="' + state.image.preview + '"' : state.attach ? ' src="' + state.attach.preview + '"' : '') + '><span class="zoom-ic">⤢</span></button>' +
        (isNew ? '' : '<button class="btn-sec press" data-act="attach" style="margin:0">استبدال الصورة</button>')
        : '<div class="doc-none"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6"/></svg><span>لا توجد صورة محفوظة لهذا الكتاب</span><button class="btn-sec press" data-act="attach" style="margin:0">إرفاق صورة الكتاب</button></div>') +
      '</div>' +
      (isNew ? '' : histSheet(c)) +
      (!isNew && (c.lastAt || c.updatedAt) > 1e12 ? '<p class="lastby">' + MI.pen + ' آخر تعديل: <b>' + esc(userName(c.lastBy) || 'هذا الجهاز') + '</b> — ' + new Date(c.lastAt || c.updatedAt).toLocaleString('ar-IQ-u-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + '</p>' : '') +
      (isNew ? '' : '<button class="btn-danger press" data-act="delete" style="margin:12px 0 0">' + MI.trash + ' نقل ' + kname(c, 'الدورة', 'الورشة') + ' إلى سلة المهملات</button>') +
      '</div><div class="foot' + (fixNext(c) ? ' fx' : '') + '">' + (fixNext(c) ? '<button class="btn-main press nextb" data-act="save-next">' + ICON.check + 'حفظ والتالي<small>' + fixPos(c) + '</small></button>' : '') + '<button class="btn-' + (fixNext(c) ? 'sec' : 'main') + ' press" data-act="save">' + (fixNext(c) ? '' : ICON.check) + (isNew ? 'حفظ في الأرشيف' : fixNext(c) ? 'حفظ فقط' : 'حفظ التعديلات') + '</button>' +
      (fixNext(c) ? '' : '<button class="btn-sec press" data-act="' + (isNew ? 'rescan' : 'back') + '">' + (isNew ? 'إعادة المسح' : 'إلغاء') + '</button>') + '</div></div>';
  }

  function partsSheet(c) {
    (c.parts || []).forEach(function (x) { if (x.g !== 'm' && x.g !== 'f') x.g = guessGender(x.n); });
    var P = c.parts || [], g = gCount(c), id = c.id, hasImg = c.hasImage || (state.screen === 'review' && state.image) || state.attach;
    var h = '<div class="sheet s4"><h2>الحضور — ذكور وإناث<small>' + (P.length ? P.length + ' اسماً' : 'من رمز QR في الكتاب') + '</small></h2>';
    h += '<div class="gbox">' + (P.length ? '<button class="g m press" data-glist="m" aria-label="عرض أسماء الذكور"><span>♂</span><b>' + g.m + '</b><small>ذكور ‹</small></button><button class="g f press" data-glist="f" aria-label="عرض أسماء الإناث"><span>♀</span><b>' + g.f + '</b><small>إناث ‹</small></button>' :
      '<div class="g m"><span>♂</span><b><input id="f-male" data-f="male" inputmode="numeric" aria-label="عدد الذكور" value="' + esc(c.male || '') + '" placeholder="0"></b><small>ذكور</small></div>' +
      '<div class="g f"><span>♀</span><b><input id="f-female" data-f="female" inputmode="numeric" aria-label="عدد الإناث" value="' + esc(c.female || '') + '" placeholder="0"></b><small>إناث</small></div>') +
      '<div class="g t"><span>∑</span><b>' + (g.m + g.f + g.u) + '</b><small>المجموع' + (g.u ? ' · ' + g.u + ' بلا تحديد' : '') + '</small></div></div>';
    var tot = g.m + g.f + g.u;
    if (tot && num(c.att) && tot !== num(c.att)) h += '<p class="note warn">مجموع الأسماء (' + tot + ') لا يساوي عدد الحضور (' + num(c.att) + ').</p>';
    P.forEach(function (x) { if (x.g !== 'm' && x.g !== 'f') x.g = guessGender(x.n); });
    g = gCount(c);
    if (P.length) h += '<div class="pfold' + (state.plistOpen ? ' open' : '') + '"><button class="ptoggle press" data-act="ptoggle" aria-expanded="' + !!state.plistOpen + '"><span>قائمة أسماء الحضور</span><i>' + P.length + '</i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="pwrap"><div class="pin"><div class="plist">' + P.map(function (x, i) {
      return '<div class="prow"><span class="pn">' + (i + 1) + '</span><span class="pnm">' + esc(x.n) + (x.w ? '<small>' + esc(x.w) + '</small>' : '') + '</span>' +
        '<button class="gl ' + x.g + ' press" data-pflip="' + i + '" aria-label="تغيير جنس ' + esc(x.n) + '">' + (x.g === 'm' ? '♂ ذكر' : '♀ أنثى') + '</button></div>';
    }).join('') + '</div><p class="note">صُنّفت الأسماء تلقائياً — اضغط على «ذكر» أو «أنثى» بجانب أي اسم لتغييره.</p></div></div></div>';
    if (false) h += '<div>' + P.map(function (x, i) {
      var open = x.g === '?' || state.pedit === i;
      return '<div class="prow' + (x.g === '?' ? ' dbt' : '') + '"><span class="pn">' + (i + 1) + '</span><button class="pnm press" data-pedit="' + i + '" aria-label="تعديل جنس ' + esc(x.n) + '">' + esc(x.n) + (x.w ? '<small>' + esc(x.w) + '</small>' : '') + '</button>' +
        (open ? '<span class="gpick"><button class="press m" data-pset="' + i + ':m">ذكر</button><button class="press f" data-pset="' + i + ':f">أنثى</button></span>'
          : '<span class="gl ' + x.g + '">' + (x.g === 'm' ? 'ذكر' : 'أنثى') + '</span>') + '</div>';
    }).join('') + '</div>';

    h += '<div class="p-acts">' + (hasImg ? '<button class="qrbtn press" data-act="qr-letter"><i class="qri">' + QR_SVG + '<b class="qscan"></b></i><span><b>' + (P.length ? 'إعادة قراءة الأسماء من رمز الكتاب' : 'قراءة الأسماء من رمز QR') + '</b><small>' + (P.length ? 'يُقرأ الرمز من صورة الكتاب من جديد' : 'من صورة الكتاب — تُضاف الأسماء تلقائياً') + '</small></span></button>' : '<p class="note">أرفق صورة الكتاب لقراءة أسماء الحضور من رمز QR.</p>') +
      (c.sheet ? '<button class="qrbtn alt press" data-act="parts-sync"><i class="qri">' + LINK_SVG + '</i><span><b>إعادة قراءة الأسماء من الرابط المرتبط</b><small>أسرع — من الرابط المحفوظ دون قراءة الصورة</small></span></button>' : '') +
      '<button class="mini-link press" data-act="names-file">أو استيراد ملف (Excel / PDF) لأسماء الحضور من الموبايل</button>' +
      (P.length ? '<button class="mini-link press" data-act="parts-clear">حذف القائمة والإدخال يدوياً</button>' : '') + '</div>';
    return h + '</div>';
  }
  function qrFromLetter() {
    var d = state.draft;
    var orig = !state.attach && state.screen === 'review' && state.image && state.srcFile && state.srcFor === state.image ? state.srcFile : null;
    var src = state.attach ? Promise.resolve(state.attach.full) : (state.screen === 'review' && state.image) ? Promise.resolve(state.image.full) : getImage(d.id);
    PG.begin().stage(0, 'جارٍ قراءة رمز QR من الكتاب…', 'من صورة الكتاب المحفوظة').creep(14);
    (orig ? Promise.resolve(orig) : src.then(function (data) {
      if (!data) throw new Error('لا توجد صورة محفوظة لهذا الكتاب');
      return fetch(data).then(function (r) { return r.blob(); });
    })).then(function (blob) { return decodeQR(blob); }).then(function (txt) {
      if (!txt) { if (d.sheet) return importLink(d.sheet).then(function (n) { if (!n) toast('القائمة محدّثة'); render(); }); PG.close(); sfx.err(); toast('لم يُقرأ الرمز من الصورة المحفوظة — اختر صورة أوضح للكتاب'); setTimeout(function () { document.getElementById('in-qr').click(); }, 900); return; }
      readQRText(txt);
    }).catch(function (e) { PG.close(); if (e && e.message) { sfx.err(); toast(e.message); } });
  }
  var ICON_CAL = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  function numParts(v) { v = digits(v || ''); var m = v.match(/\d+/); return [m ? m[0] : '', '/م.ت.م']; }
  function setField(k, v) {
    var h = document.getElementById('f-' + k); if (h) h.value = v;
    var shown = document.getElementById('v-' + k);
    if (shown) shown.textContent = k === 'num' ? (numParts(v)[0] || '—') : (v || (k === 'att' || k === 'lc' ? '0' : 'اختر'));
    var row = shown && shown.closest('.frow'); if (row) row.classList.remove('doubt');
  }
  function openSheet(inner, mount) {
    var wrap = document.createElement('div'); wrap.className = 'psheet';
    wrap.innerHTML = '<div class="shade"></div><div class="bsheet" role="dialog"><div class="grab"></div>' + inner + '</div>';
    document.body.appendChild(wrap); sfx.nav();
    var close = function () { wrap.classList.add('out'); setTimeout(function () { wrap.remove(); }, 220); };
    wrap.querySelector('.shade').onclick = close;
    mount(wrap.querySelector('.bsheet'), close);
  }
  function makeWheel(el, items, idx, onChange) {
    el.innerHTML = '<div class="wpad"></div>' + items.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '<div class="wpad"></div>';
    var H = 44, cur = -1, tmo;
    var mark = function () { var i = Math.max(0, Math.min(items.length - 1, Math.round(el.scrollTop / H))); if (i !== cur) { cur = i; Array.from(el.querySelectorAll('span')).forEach(function (s2, k) { s2.className = k === i ? 'on' : Math.abs(k - i) === 1 ? 's1' : ''; }); blip(900, 0, 0.008, 0.03); onChange(i); } };
    el.addEventListener('scroll', function () { mark(); clearTimeout(tmo); tmo = setTimeout(function () { el.scrollTo({ top: cur * H, behavior: 'smooth' }); }, 90); });
    var api = { set: function (i, smooth) { el.scrollTo({ top: i * H, behavior: smooth ? 'smooth' : 'auto' }); cur = -1; mark(); }, get: function () { return cur; } };
    requestAnimationFrame(function () { api.set(idx, false); });
    return api;
  }
  var WDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  /* عجلة حلقية: تدور ٣٦٠ درجة بلا نهاية (بعد ٣١ يأتي ١)، ونغمة لطيفة عند كل رقم */
  var CYC_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  function makeCycle(el, items, idx, onChange) {
    var n = items.length, STEP = 22, R = 115, ROWPX = 44, RN = 9, pos = idx, drag = null, anim = null, lastBase = null;
    var mod = function (a) { return ((a % n) + n) % n; };
    el.classList.add('cyc'); el.innerHTML = '';
    var rows = [];
    for (var k = -RN; k <= RN; k++) { var rw = document.createElement('div'); rw.className = 'cyr'; el.appendChild(rw); rows.push(rw); }
    var paint = function () {
      var base = Math.round(pos);
      for (var j = 0; j < rows.length; j++) {
        var a = base + (j - RN), ang = (pos - a) * STEP, c = Math.cos(ang * Math.PI / 180), rw2 = rows[j];
        rw2.textContent = items[mod(a)];
        rw2.style.transform = 'rotateX(' + ang.toFixed(2) + 'deg) translateZ(' + R + 'px)';
        rw2.style.opacity = c > 0 ? Math.pow(c, 1.4).toFixed(3) : '0';
        rw2.style.fontSize = (15 + 7 * c).toFixed(1) + 'px';
        rw2.style.color = 'rgba(14,21,48,' + (0.35 + 0.65 * c).toFixed(3) + ')';
      }
      if (base !== lastBase) {
        var first = lastBase === null; lastBase = base;
        if (!first) { var f = CYC_NOTES[mod(base) % CYC_NOTES.length]; tick(0, 0.02); blip(f, 0, 0.045, 0.11, 'triangle'); blip(f * 2, 0, 0.01, 0.05, 'sine'); onChange(mod(base)); }
      }
    };
    var setPos = function (p) { pos = p; paint(); };
    var settle = function (target, dur) {
      if (anim) { cancelAnimationFrame(anim); anim = null; }
      if (!dur) { setPos(target); return; }
      var p0 = pos, t0 = performance.now();
      var step = function (t) { var kk = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - kk, 3); setPos(p0 + (target - p0) * e); anim = kk < 1 ? requestAnimationFrame(step) : null; };
      anim = requestAnimationFrame(step);
    };
    el.addEventListener('pointerdown', function (e) {
      if (anim) { cancelAnimationFrame(anim); anim = null; }
      drag = { y: e.clientY, p0: pos, moved: 0, v: 0, lastY: e.clientY, lastT: performance.now() };
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
      el.classList.add('active');
    });
    el.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dy = e.clientY - drag.y, now = performance.now(), dt = Math.max(1, now - drag.lastT);
      drag.moved = Math.max(drag.moved, Math.abs(dy)); drag.v = (e.clientY - drag.lastY) / dt; drag.lastY = e.clientY; drag.lastT = now;
      setPos(drag.p0 - dy / ROWPX);
    });
    var end = function (e) {
      if (!drag) return;
      var d = drag; drag = null; el.classList.remove('active');
      if (d.moved < 6) { var rc = el.getBoundingClientRect(), off = (e.clientY - (rc.top + rc.height / 2)) / ROWPX; settle(Math.round(pos) + Math.round(off), 240); return; }
      var fling = Math.max(-6, Math.min(6, -d.v * 180 / ROWPX));
      settle(Math.round(pos + fling), 320);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('wheel', function (e) { e.preventDefault(); settle(Math.round(pos) + (e.deltaY > 0 ? -1 : 1), 200); }, { passive: false });
    el.tabIndex = 0;
    el.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { settle(Math.round(pos) + (e.key === 'ArrowDown' ? 1 : -1), 200); e.preventDefault(); } });
    var api = {
      set: function (i, smooth) { var base = Math.round(pos), d = mod(i) - mod(base); if (d > n / 2) d -= n; if (d < -n / 2) d += n; settle(base + d, smooth ? 320 : 0); },
      get: function () { return mod(Math.round(pos)); }
    };
    paint();
    return api;
  }
  function pickDate(k, title) {
    var cur = parseDate(document.getElementById('f-' + k).value) || (function () { var t = new Date(); return { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() }; })();
    var Y0 = Math.min(cur.y, new Date().getFullYear()) - 6, YS = []; for (var y = Y0; y <= Y0 + 14; y++) YS.push(y);
    var MS = []; for (var m = 1; m <= 12; m++) MS.push(m);
    var DS = []; for (var d = 1; d <= 31; d++) DS.push(d);
    var sel = { y: cur.y, m: cur.m, d: cur.d };
    openSheet((k === 'date' ? hcropHTML() : '') + '<div class="bsh"><div><b>' + esc(title) + '</b><small id="pk-sub"></small></div><button class="today press">اليوم</button></div>' +
      '<div class="wheels w3"><div class="wband"></div><div class="whc"><small>اليوم</small><div class="whl" id="wd"></div></div><div class="whc"><small>الشهر</small><div class="whl" id="wm"></div></div><div class="whc"><small>السنة</small><div class="whl" id="wy"></div></div></div>' +
      '<button class="okb press">تأكيد</button>', function (sh, close) {
      if (k === 'date') fillCrop(sh, 'd');
      var dim = function () { return new Date(sel.y, sel.m, 0).getDate(); };
      var sub = function () { if (sel.d > dim()) { sel.d = dim(); wd.set(sel.d - 1, true); } var w = new Date(sel.y, sel.m - 1, sel.d).getDay(); sh.querySelector('#pk-sub').textContent = WDAYS[w] + ' ' + sel.y + '/' + sel.m + '/' + sel.d; };
      var wd = makeCycle(sh.querySelector('#wd'), DS, sel.d - 1, function (i) { sel.d = i + 1; sub(); });
      var wm = makeCycle(sh.querySelector('#wm'), MS, sel.m - 1, function (i) { sel.m = i + 1; sub(); });
      var wy = makeCycle(sh.querySelector('#wy'), YS, Math.max(0, YS.indexOf(sel.y)), function (i) { sel.y = YS[i]; sub(); });
      sh.querySelector('.today').onclick = function () { var t = new Date(); sel = { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() }; wy.set(Math.max(0, YS.indexOf(sel.y)), true); wm.set(sel.m - 1, true); wd.set(sel.d - 1, true); sub(); };
      sh.querySelector('.okb').onclick = function () { setField(k, sel.y + '/' + sel.m + '/' + sel.d); sfx.ok(); close(); };
      sub();
    });
  }
  /* قصّ صورة العدد أو التاريخ من صورة الكتاب لعرضها فوق لوحة التعديل */
  var QR_SVG = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M6 6.5h1M17 6.5h1M6 17.5h1"/><path d="M14 14h3v3M21 14v.01M14 21h3M20 17v4h1M17 20v1"/></svg>';
  var LINK_SVG = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';
  function headCrop(which) {
    var d = state.draft || {}, b = d.hbox && d.hbox[which];
    var src = (state.screen === 'review' && state.image) ? Promise.resolve(state.image.full) : (d.id ? getImage(d.id) : Promise.resolve(null));
    return src.then(function (data) {
      if (!data) return null;
      return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = data; });
    }).then(function (im) {
      if (!im) return null;
      var r = b ? [b[0], b[1], b[2], b[3]] : [0.55, 0.11, 1, 0.195], w = r[2] - r[0], h = r[3] - r[1];
      if (b) { var ph = which === 'd' ? 0.1 : 0.18; r[0] -= w * ph + 0.015; r[2] += w * ph + 0.015; r[1] -= h * 0.5 + 0.006; r[3] += h * 0.5 + 0.006; }
      r = [Math.max(0, r[0]), Math.max(0, r[1]), Math.min(1, r[2]), Math.min(1, r[3])];
      var sx = r[0] * im.width, sy = r[1] * im.height, sw = (r[2] - r[0]) * im.width, sh = (r[3] - r[1]) * im.height;
      if (sw < 8 || sh < 8) return null;
      var k = Math.min(4, 900 / sw, 220 / sh), cv = document.createElement('canvas');
      cv.width = Math.round(sw * k); cv.height = Math.round(sh * k);
      /* تحسين العرض فقط (تدرّج رمادي وتباين) — الأرقام تبقى كما في الأصل */
      var cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.filter = 'grayscale(1)';
      cx.drawImage(im, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
      try {
        var id = cx.getImageData(0, 0, cv.width, cv.height), a = id.data, ink = [26, 39, 84];
        /* تلوين الحبر بلون التطبيق الكحلي والخلفية ورقية ناصعة */
        var hist = new Uint32Array(256), N = a.length / 4; for (var i = 0; i < a.length; i += 4) hist[a[i]]++;
        var pct = function (q) { var c = 0; for (var v = 0; v < 256; v++) { c += hist[v]; if (c >= N * q) return v; } return 255; };
        var lo = pct(0.02), hi = Math.max(lo + 30, pct(0.6));
        for (i = 0; i < a.length; i += 4) { var t = Math.max(0, Math.min(1, (a[i] - lo) / (hi - lo))); t = t > 0.88 ? 1 : Math.pow(t, 1.5); a[i] = ink[0] + (250 - ink[0]) * t; a[i + 1] = ink[1] + (251 - ink[1]) * t; a[i + 2] = ink[2] + (255 - ink[2]) * t; }
        cx.putImageData(id, 0, 0);
      } catch (e) {}
      return { url: cv.toDataURL('image/jpeg', 0.9), exact: !!b };
    }).catch(function () { return null; });
  }
  function hcropHTML() { return '<div class="hcrop loading"><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg><em>صورة من الكتاب</em></span><div class="hci"></div></div>'; }
  function fillCrop(sh, which) {
    var box = sh.querySelector('.hcrop'); if (!box) return;
    headCrop(which).then(function (c) {
      if (!c) { box.remove(); return; }
      box.classList.remove('loading');
      box.querySelector('em').textContent = c.exact ? (which === 'n' ? 'العدد كما في الكتاب' : 'التاريخ كما في الكتاب') : 'سطر العدد والتاريخ من الكتاب';
      box.querySelector('.hci').innerHTML = '<img src="' + c.url + '" alt="">';
    });
  }
  function pickNum() {
    var np = numParts(document.getElementById('f-num').value), val = np[0], sufx = np[1];
    openSheet(hcropHTML() + '<div class="bsh"><div><b>العدد</b><small>اضغط بين الأرقام لوضع المؤشر، ثم أضف أو احذف رقماً</small></div></div><div class="bigv"><b id="nv"></b><span>' + esc(sufx) + '</span></div>' +
      '<div class="kp">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'c', '0', 'b'].map(function (x) { return '<button class="press' + (x === 'c' || x === 'b' ? ' fn' : '') + '" data-k="' + x + '">' + (x === 'c' ? 'مسح' : x === 'b' ? '⌫' : x) + '</button>'; }).join('') + '</div><button class="okb press">تأكيد</button>', function (sh, close) {
      fillCrop(sh, 'n');
      var pos = val.length, nv = sh.querySelector('#nv');
      var show = function () { var h = ''; for (var i = 0; i <= val.length; i++) { if (i === pos) h += '<i class="ncar"></i>'; if (i < val.length) h += '<span data-i="' + i + '">' + val[i] + '</span>'; } nv.innerHTML = val ? h : '<i class="ncar"></i><span class="ph">0</span>'; };
      nv.onclick = function (e) { var sp = e.target.closest('span[data-i]'); if (!sp) { pos = val.length; show(); return; } var r = sp.getBoundingClientRect(), i = +sp.dataset.i; pos = e.clientX < r.left + r.width / 2 ? i : i + 1; sfx.tap(); show(); };
      sh.querySelector('.kp').onclick = function (e) { var b2 = e.target.closest('button'); if (!b2) return; var x = b2.dataset.k; sfx.tap(); if (x === 'c') { val = ''; pos = 0; } else if (x === 'b') { if (pos > 0) { val = val.slice(0, pos - 1) + val.slice(pos); pos--; } } else if (val.length < 8) { val = val.slice(0, pos) + x + val.slice(pos); pos++; } show(); };
      sh.querySelector('.okb').onclick = function () { setField('num', val ? val + sufx : ''); sfx.ok(); close(); };
      show();
    });
  }
  function pickCount(k, title) {
    var v = num(document.getElementById('f-' + k).value), MAX = k === 'lc' ? 50 : 500, L = []; for (var i = 0; i <= MAX; i++) L.push(i);
    openSheet('<div class="bsh"><div><b>' + esc(title) + '</b><small>اسحب العدّاد أو اختر رقماً سريعاً</small></div></div><div class="wheels w1"><div class="wband"></div><div class="whc"><div class="whl" id="wc"></div></div></div>' +
      '<div class="qk">' + [-10, -1, 1, 10].map(function (q) { return '<button class="press" data-q="' + q + '">' + (q > 0 ? '+' : '−') + Math.abs(q) + '</button>'; }).join('') + '</div><button class="okb press">تأكيد</button>', function (sh, close) {
      var sel = Math.min(v, MAX), w = makeWheel(sh.querySelector('#wc'), L, sel, function (i) { sel = i; });
      sh.querySelector('.qk').onclick = function (e) { var b2 = e.target.closest('button'); if (!b2) return; sel = Math.max(0, Math.min(MAX, sel + +b2.dataset.q)); w.set(sel, true); };
      sh.querySelector('.okb').onclick = function () { setField(k, String(sel)); sfx.ok(); close(); };
    });
  }
  function fitTA(t) { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 4) + 'px'; }
  function floaters() {
    var D = { doc: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6', stack: 'M8 3h10v14H8z M5 6v15h11', folder: 'M3 7h6l2 2h10v10H3z', box: 'M3 4h18v5H3z M5 9v11h14V9 M10 13h4', cabinet: 'M5 3h14v18H5z M5 12h14 M10 7h4 M10 16h4', check: 'M6 3h12v18H6z M9 12l2 2 4-4' };
    var items = [['folder', 78, 8, 50], ['doc', 6, 14, 40], ['box', 82, 26, 44], ['stack', 10, 34, 48], ['cabinet', 74, 46, 42], ['check', 40, 52, 36], ['doc', 48, 20, 30], ['folder', 16, 60, 38], ['box', 30, 72, 34], ['check', 84, 64, 32], ['stack', 60, 80, 38], ['doc', 8, 86, 36], ['cabinet', 70, 92, 34]];
    return '<div class="floaters" aria-hidden="true">' + items.map(function (i) {
      return '<svg style="left:' + i[1] + '%;top:' + i[2] + '%;width:' + i[3] + 'px;height:' + i[3] + 'px;color:#E3E8F1;opacity:1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + D[i[0]] + '"/></svg>';
    }).join('') + '</div>';
  }

  function archAt(c) { return c.createdAt || c.updatedAt || 0; }
  function sorter(a, b) {
    var da = cDate(a), db = cDate(b);
    if (state.sort === 'arch') return archAt(b) - archAt(a);
    if (state.sort === 'att') return num(b.att) - num(a.att);
    if (state.sort === 'num') return num(b.num) - num(a.num);
    var ka = da ? da.key : 0, kb = db ? db.key : 0;
    if (ka === kb) return (b.updatedAt || 0) - (a.updatedAt || 0);
    return state.sort === 'old' ? (ka || 99999999) - (kb || 99999999) : kb - ka;
  }
  function inScope() { return courses.filter(function (c) { return inPeriod(c, state.year, state.month); }); }
  /* مطابقة البحث: المكان يُقرأ من المكان الرئيسي فقط، فلا تطابق «كلية الصيدلة بالتعاون مع مركز التعليم المستمر» */
  function matchCourse(c, q, qf) {
    var nq = normAr(q), has = function (v) { return normAr(String(v || '')).indexOf(nq) !== -1; };
    var place = function () { return mainPlace(c.place).indexOf(nq) !== -1; };
    if (qf === 'place') return place();
    if (qf === 'name') return has(c.name);
    if (qf === 'num') return String(c.num || '').indexOf(q) !== -1;
    if (qf === 'lect') return has((c.lect || []).join(' '));
    if (qf === 'parts') return !!pMatch(c, q);
    return has(c.name) || String(c.num || '').indexOf(q) !== -1 || place() || has((c.lect || []).join(' ')) || !!pMatch(c, q);
  }
  function filtered() {
    var f = state.filter, q = digits(state.q.trim());
    return inScope().sort(sorter).filter(function (c) {
      if (state.ktab === 'course' && isWS(c)) return false;
      if (state.ktab === 'ws' && !isWS(c)) return false;
      if (f === 'ناقصة') { if (!missing(c).length) return false; }
      else if (f === 'بلا أسماء') { if (!noParts(c)) return false; }
      else if (f === 'بلا صورة') { if (!noImg(c)) return false; }
      else if (f !== 'الكل' && c.cat !== f && c.fee !== f) return false;
      if (state.byf !== 'all' && (c.by || '') !== (state.byf === 'none' ? '' : state.byf)) return false;
      if (!q) return true;
      return matchCourse(c, q, state.qf);
    });
  }
  var QF = [['all', 'الكل'], ['name', 'اسم الدورة'], ['num', 'العدد'], ['place', 'مكان الإقامة'], ['lect', 'المحاضر'], ['parts', 'المشارك']];
  function qfLabel() { var o = QF.filter(function (x) { return x[0] === state.qf; })[0]; return o ? o[1] : 'الكل'; }
  function vArchive() {
    var list = filtered();
    return '<div class="screen">' +
      '<header class="band" style="display:flex;flex-direction:column;gap:12px"><div class="band-row"><div><h1>' + glyphMini() + 'الأرشيف</h1><div class="sub">' + courses.filter(function (c) { return !isWS(c); }).length + ' دورة · ' + courses.filter(isWS).length + ' ورش · اضغط للتعديل</div></div>' +
      '<img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="50" height="50"></div>' +
      '<div class="search">' + ICON.search + '<input id="q" type="search" aria-label="بحث" placeholder="' + (state.qf === 'all' ? 'ابحث بالاسم أو العدد أو المكان أو المحاضر أو المشارك' : 'ابحث في ' + qfLabel() + '… مثلاً: ' + ({ name: 'الذكاء الاصطناعي', num: '11971', place: 'كلية الزراعة', lect: 'اسم المحاضر', parts: 'اسم المشارك' })[state.qf]) + '" value="' + esc(state.q) + '">' + '<button class="mic press' + (voiceOn ? ' rec' : '') + '" data-act="voice" aria-label="بحث صوتي">' + MIC_SVG + '</button>' + ftog(state.fopen, [state.filter !== 'الكل', state.byf !== 'all', state.qf !== 'all', state.year !== 'all', state.month !== 'all'].filter(Boolean).length) + '</div>' +
      '<div class="ktabs" role="tablist" aria-label="نوع النشاط">' + [['course', 'الدورات', courses.filter(function (c) { return !isWS(c); }).length], ['ws', 'الورش', courses.filter(isWS).length]].map(function (o) { return '<button role="tab" class="press' + (o[0] === 'ws' ? ' ws' : '') + (state.ktab === o[0] ? ' on' : '') + '" data-ktab="' + o[0] + '" aria-selected="' + (state.ktab === o[0]) + '">' + kIcon(o[0], 20) + o[1] + ' <i>' + o[2] + '</i></button>'; }).join('') + '</div>' +
      '<div class="fpanel' + (state.fopen ? ' open' : '') + '"><div class="fin">' +
      '<div class="chips">' + ['الكل'].concat(CATS, FEES, ['ناقصة']).map(function (l) { return '<button class="press' + (state.filter === l ? ' on' : '') + '" data-filter="' + l + '">' + catIcon(l, 14) + l + '</button>'; }).join('') + '</div>' +
      '<div class="chips bychips"><span class="chl">' + edIcon('', 15) + 'المحرر</span>' + [['all', 'الكل']].concat(EDITORS.map(function (e) { return [e[0], e[0]]; }), [['none', 'غير محدد']]).map(function (o) { return '<button class="press' + (state.byf === o[0] ? ' on' : '') + '" data-byf="' + o[0] + '">' + (edOf(o[0]) ? edIcon(o[0], 16) : '') + o[1] + ' <i>' + (o[0] === 'all' ? courses.length : courses.filter(function (c) { return (c.by || '') === (o[0] === 'none' ? '' : o[0]); }).length) + '</i></button>'; }).join('') + '</div>' +
      '<div class="chips qfchips"><span class="chl">' + ICON.search + 'البحث في</span>' + QF.map(function (o) { return '<button class="press' + (state.qf === o[0] ? ' on' : '') + '" data-qf="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>' +
      '<div class="tools">' + periodSelects('ap') + '<label class="sr" for="sort">الترتيب</label><select id="sort" data-sort="1">' +
      [['arch', 'الأحدث أرشفة'], ['new', 'الأحدث تاريخاً'], ['old', 'الأقدم تاريخاً'], ['att', 'الأكثر حضوراً'], ['num', 'حسب العدد']].map(function (o) { return '<option value="' + o[0] + '"' + (state.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div></div></div>' +
      fsummary(['', state.filter !== 'الكل' ? state.filter : '', state.byf !== 'all' ? (state.byf === 'none' ? 'بلا محرر' : 'حرّره: ' + state.byf) : '', state.qf !== 'all' ? 'البحث في: ' + qfLabel() : '', state.year !== 'all' ? String(state.year) : '', state.month !== 'all' ? MONTHS[state.month] : '']) + '</header>' +
      (function () { var n = courses.filter(function (c) { return missing(c).length; }).length; return n && state.filter !== 'ناقصة' ? '<button class="warn-bar press" data-filter="ناقصة">⚠ ' + n + ' ' + (n === 1 ? 'دورة بياناتها ناقصة' : 'دورات بياناتها ناقصة') + ' — اضغط لعرضها</button>' : ''; })() +
      '<div class="list" id="list">' + listHTML(list) + '</div></div>';
  }
  /* شاشة دورات مركزنا: نفس السجلات المعروضة في الأرشيف، مصفّاة على مكان الإقامة الرئيسي */
  function vCenter() {
    var all = centerList(), nC = all.filter(function (c) { return !isWS(c); }).length, nW = all.length - nC, list = cenTab().sort(sorter);
    return '<div class="screen">' +
      '<header class="band" style="display:flex;flex-direction:column;gap:12px"><div class="band-row"><div><h1>دورات مركزنا</h1><div class="sub">' + esc(CENTER) + ' · ' + nC + ' دورة · ' + nW + ' ورشة</div></div>' +
      '<img class="cen-h" src="' + CEN_LOGO + '" alt="" width="52" height="52"></div>' +
      '<div class="ktabs" role="tablist" aria-label="نوع النشاط">' + [['course', 'الدورات', nC], ['ws', 'الورش', nW]].map(function (o) { return '<button role="tab" class="press' + (o[0] === 'ws' ? ' ws' : '') + (state.ktab === o[0] ? ' on' : '') + '" data-ktab="' + o[0] + '" aria-selected="' + (state.ktab === o[0]) + '">' + kIcon(o[0], 20) + o[1] + ' <i>' + o[2] + '</i></button>'; }).join('') + '</div></header>' +
      '<div class="cen-tools"><button class="btn-main press" data-act="center-report">تقرير دورات المركز</button></div>' +
      (list.length ? '<div class="list" id="list">' + listHTML(list) + '</div>' : '<div class="cen-empty"><b>لا توجد ' + (state.ktab === 'ws' ? 'ورش' : 'دورات') + ' في مركز التعليم المستمر بعد</b><small>أي كتاب تحفظه بمكان الإقامة «' + esc(CENTER) + '» يظهر هنا تلقائياً</small></div>') +
      '</div>';
  }
  function selBar() {
    if (!state.sel) return '';
    var n = Object.keys(state.sel).length;
    return '<div class="selbar" role="toolbar" aria-label="إجراءات المحدد"><div class="sb-h"><button class="press sb-x" data-sel="exit" aria-label="إلغاء التحديد">✕</button><b id="sel-n">' + n + '</b><span>محدد</span><button class="press sb-all" data-sel="all">تحديد الكل</button></div>' +
      '<div class="sb-a"><button class="press" data-sel="by"' + (n ? '' : ' disabled') + '>' + edIcon('', 18) + 'المحرر</button><button class="press" data-sel="xl"' + (n ? '' : ' disabled') + '>' + ICON.xl + 'Excel</button><button class="press danger" data-sel="trash"' + (n ? '' : ' disabled') + '>' + MI.trash + 'السلة</button></div></div>';
  }
  function selPaint() { var b = document.querySelector('.selbar'); if (b) b.outerHTML = selBar(); }
  function selAct(a) {
    var ids = Object.keys(state.sel || {}), L = courses.filter(function (c) { return state.sel && state.sel[c.id]; });
    if (a === 'exit') { sfx.back(); state.sel = null; document.body.classList.remove('selmode'); render(); return; }
    if (a === 'all') { sfx.tap(); var V = filtered(); var allOn = V.every(function (c) { return state.sel[c.id]; }); state.sel = {}; if (!allOn) V.forEach(function (c) { state.sel[c.id] = 1; }); render(); return; }
    if (!ids.length) return;
    if (a === 'trash') confirmBox('نقل ' + ids.length + ' إلى سلة المهملات؟ يمكن استرجاعها خلال ' + TRASH_DAYS + ' يوماً.', 'نقل إلى السلة', function () { ids.forEach(function (id) { trashCourse(id, true); }); hap('del'); sfx.back(); toast('نُقل ' + ids.length + ' إلى سلة المهملات'); state.sel = null; document.body.classList.remove('selmode'); render(); });
    else if (a === 'xl') exportExcel(L);
    else if (a === 'by') openSheet('<div class="cmhead"><i>' + edIcon('', 24) + '</i><div><b>تغيير المحرر</b><small>لـ ' + ids.length + ' كتاب محدد</small></div></div><div class="cmenu">' + EDITORS.map(function (e) { return '<button class="press" data-b="' + e[0] + '"><i>' + edIcon(e[0], 24) + '</i><span><b>' + e[1] + '</b></span>' + MI.chev + '</button>'; }).join('') + '<button class="press" data-b=""><i>—</i><span><b>غير محدد</b></span>' + MI.chev + '</button></div>', function (sh, close) {
      sh.querySelector('.cmenu').onclick = function (e) {
        var b = e.target.closest('button'); if (!b) return; close(); var v = b.dataset.b, now = Date.now();
        L.forEach(function (c) { if ((c.by || '') === v) return; addHist(c, { t: 'bulk', ch: [{ f: 'المحرر', a: hval('by', c.by), b: hval('by', v) }] }); c.by = v; c.updatedAt = now; stamp2(c); cloud.put(c); });
        saveCourses(); sfx.save(); toast('تم تغيير المحرر لـ ' + L.length + ' كتاب'); state.sel = null; document.body.classList.remove('selmode'); render();
      };
    });
  }
  /* ترقيم الأرشفة اليومية: يبدأ من 1 في كل يوم، حسب وقت الأرشفة، ولكلٍّ من الدورات والورش ترقيمه */
  var WDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  function dayKey(at) { var d = new Date(at); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function dayNums() {
    var g = {}, out = {};
    courses.forEach(function (c) { var at = archAt(c); if (!at) return; var k = (isWS(c) ? 'w' : 'c') + dayKey(at); (g[k] = g[k] || []).push(c); });
    Object.keys(g).forEach(function (k) { g[k].sort(function (a, b) { return archAt(a) - archAt(b); }).forEach(function (c, i) { out[c.id] = i + 1; }); });
    return out;
  }
  function booksWord(n) { return n === 1 ? 'كتاب واحد' : n === 2 ? 'كتابان' : n <= 10 ? n + ' كتب' : n + ' كتاباً'; }
  var FOLD_SVG = '<svg class="fch" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function emptyHTML() {
    if (!courses.length) return '<div class="empty">الأرشيف فارغ حالياً</div>';
    var q = state.q.trim(), fl = state.filter !== 'الكل' || state.byf !== 'all' || state.year !== 'all' || state.month !== 'all', other = state.ktab === 'course' ? 'ws' : 'course';
    var inOther = q ? courses.filter(function (c) { return (other === 'ws') === isWS(c); }).filter(function (c) { return matchCourse(c, digits(q), 'all'); }).length : 0;
    var near = null; if (q && q.length > 2) { var bs = 0; courses.forEach(function (c) { var sc = Math.max(nameSim(c.name, q), normAr(c.name).indexOf(normAr(q).slice(0, 4)) !== -1 ? 0.3 : 0); if (sc > bs && sc >= 0.3) { bs = sc; near = c; } }); }
    var B = [];
    if (q && state.qf !== 'all') B.push('<button class="press" data-qf="all">البحث في كل الحقول</button>');
    if (inOther) B.push('<button class="press" data-ktab="' + other + '">' + inOther + ' نتيجة في ' + (other === 'ws' ? 'الورش' : 'الدورات') + '</button>');
    if (fl) B.push('<button class="press" data-act="fclear">مسح الفلاتر</button>');
    if (q) B.push('<button class="press" data-act="qclear">مسح البحث</button>');
    return '<div class="empty2"><i>' + ICON.search + '</i><b>لا توجد نتائج' + (q ? ' لـ «' + esc(q) + '»' : '') + '</b><small>' + (fl ? 'قد تكون الفلاتر المفعّلة تخفي النتائج' : 'جرّب كلمة أقصر أو رقم العدد فقط') + '</small>' +
      (near ? '<button class="near press" data-edit="' + esc(near.id) + '">هل تقصد: <b>«' + esc(near.name) + '»</b>؟</button>' : '') + (B.length ? '<div class="eb">' + B.join('') + '</div>' : '') + '</div>';
  }
  function listHTML(list) {
    var fold = state.fold || (state.fold = {});
    var q = digits(state.q.trim()), lastK = null, lastD = null, byMonth = state.sort === 'new' || state.sort === 'old' || state.sort === 'arch', byArch = state.sort === 'arch', dn = byArch ? dayNums() : {};
    var mk = function (x) { if (byArch) { var at = archAt(x); if (!at) return 0; var dd = new Date(at); return dd.getFullYear() * 100 + dd.getMonth() + 1; } var dx = cDate(x); return dx ? dx.y * 100 + dx.m : 0; };
    var items = list.map(function (c) {
      var h = '';
      if (byMonth) { var k = mk(c); if (k !== lastK) { lastK = k; var n = list.filter(function (x) { return mk(x) === k; }).length; h = '<button class="mhead press' + (fold['m' + k] ? ' folded' : '') + '" data-fold="m' + k + '" aria-expanded="' + !fold['m' + k] + '"><span>' + (k ? (byArch ? 'أُرشفت في ' : '') + MONTHS[k % 100] + ' ' + Math.floor(k / 100) : (byArch ? 'تاريخ الأرشفة غير معروف' : 'بدون تاريخ')) + '</span><i>' + n + '</i>' + FOLD_SVG + '</button>'; } }
      if (byMonth && fold['m' + mk(c)]) return h;
      if (byArch) { var at = archAt(c), dk = at ? dayKey(at) : 0; if (dk && dk !== lastD) { lastD = dk; var dd = new Date(at), dc = list.filter(function (x) { var a2 = archAt(x); return a2 && dayKey(a2) === dk; }).length; h += '<button class="dhead press' + (fold['d' + dk] ? ' folded' : '') + '" data-fold="d' + dk + '" aria-expanded="' + !fold['d' + dk] + '"><span>' + WDAYS[dd.getDay()] + ' ' + dd.getDate() + ' ' + MONTHS[dd.getMonth() + 1] + '</span><i>' + booksWord(dc) + '</i>' + FOLD_SVG + '</button>'; }
        if (dk && fold['d' + dk]) return h; }
      return h + courseCard(c, q, state.screen === 'center' ? null : dn[c.id]);
    }).join('');
    return (list.length ? '<div class="cards">' + items + '</div>' : emptyHTML()) +
      (courses.length && state.screen !== 'center' ? '<button class="export press" data-act="export">' + ICON.xl + 'تصدير الأرشيف إلى Excel</button>' : '');
  }

  function bars(title, pairs, hint) {
    var max = Math.max.apply(null, [1].concat(pairs.map(function (p) { return p[1]; })));
    return '<div class="panel"><h2>' + title + (hint ? '<small>' + hint + '</small>' : '') + '</h2>' + (pairs.length ? pairs.map(function (p) {
      var inner = '<span>' + esc(p[0]) + '</span><span class="track"><i style="width:' + Math.max(4, Math.round(p[1] / max * 100)) + '%"></i></span><b>' + p[1] + '</b>';
      return p[2] ? '<button class="brow blink press" data-month="' + p[2] + '">' + inner + '</button>' : '<div class="brow">' + inner + '</div>';
    }).join('') : '<p class="note">لا توجد بيانات بعد</p>') + '</div>';
  }
  function vStats() {
    var courses = inScope();
    var att = courses.reduce(function (a, c) { return a + num(c.att); }, 0), lec = courses.reduce(function (a, c) { return a + lectCount(c); }, 0);
    var cnt = function (k, v) { return courses.filter(function (c) { return (c[k] || '') === v; }).length; };
    var months = {};
    courses.forEach(function (c) { var d = cDate(c); if (d) { var k = d.y * 100 + d.m; months[k] = (months[k] || 0) + 1; } });
    return '<div class="screen"><header class="band" style="padding-bottom:50px;border-radius:0"><div class="band-row"><div><h1>' + glyphMini() + 'الإحصائيات</h1><div class="sub">شعبة التدريب · ملخص الأرشيف</div></div><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="50" height="50"></div></header>' +
      '<div class="dstats stx" style="margin-top:-36px;padding:0 16px;display:flex;flex-direction:column;gap:12px">' +
      '<div class="kpis">' + [['الدورات والورش', courses.length, '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/><path d="M6.5 8h2M6.5 11h2M15.5 8h2M15.5 11h2"/></svg>'], ['المشاركون', att, '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.7-3.2 3.1-5.2 6-5.2s5.3 2 6 5.2"/><circle cx="17" cy="9" r="2.5"/><path d="M16.3 14.4c2.4.2 4 1.9 4.7 4.6"/></svg>'], ['المحاضرون', lec, '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.2c1.6 1.5 3.4 2.2 5.5 2.2s3.9-.7 5.5-2.2v-4.2"/><path d="M21.5 9.5v5"/></svg>'], ['متوسط الحضور', courses.length ? Math.round(att / courses.length) : 0, '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5h17"/><path d="M5 16l4.5-5 3.5 3 6-7"/><path d="M15 7h4v4"/></svg>']].map(function (k, i) { return '<div class="kpi" style="--i:' + i + '"><span>' + k[2] + '</span><b>' + k[1] + '</b><small>' + k[0] + '</small></div>'; }).join('') + '</div>' +
      '<div class="panel per"><h2>الفترة</h2>' + periodSelects('sp') + '</div>' +
      '<div class="grid2 sacts"><button class="btn-gold press" data-go="report"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg>تقرير PDF</button><button class="btn-glass press" data-go="lecturers"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5.5 6.5-5.5s5.7 2.1 6.5 5.5"/><circle cx="17.5" cy="9" r="2.6"/><path d="M16.5 14.6c2.6.2 4.4 2 5 4.9"/></svg>المحاضرون <i>' + lecturers().length + '</i></button></div>' +
      '<div class="panel" style="display:none"><h2>ملخص عام</h2><div class="grid2">' +
      [['الدورات والورش', courses.length], ['المشاركون', att], ['المحاضرون', lec], ['متوسط الحضور', courses.length ? Math.round(att / courses.length) : 0]].map(function (k) { return '<div class="kv">' + k[0] + '<b>' + k[1] + '</b></div>'; }).join('') + '</div></div>' +
      (function () {
        var row = function (lbl, L) { var g = L.reduce(function (a, c) { var x = gCount(c); a.m += x.m; a.f += x.f; return a; }, { m: 0, f: 0 }); return '<tr><td>' + lbl + '</td><td>' + L.length + '</td><td>' + L.reduce(function (a, c) { return a + num(c.att); }, 0) + '</td><td class="gm">' + g.m + '</td><td class="gf">' + g.f + '</td></tr>'; };
        var C = courses.filter(function (c) { return !isWS(c); }), Wk = courses.filter(isWS);
        var g = courses.reduce(function (a, c) { var x = gCount(c); a.m += x.m; a.f += x.f; return a; }, { m: 0, f: 0 }), T = g.m + g.f;
        return '<div class="panel"><h2>الدورات والورش — ذكور وإناث</h2><table class="gtab"><tr><th></th><th>العدد</th><th>المشاركون</th><th>♂ ذكور</th><th>♀ إناث</th></tr>' + row('الدورات', C) + row('الورش', Wk) + row('<b>المجموع</b>', courses) + '</table>' +
          (T ? '<div class="gbar"><i style="width:' + Math.round(g.m / T * 100) + '%"></i></div><p class="note">' + Math.round(g.m / T * 100) + '٪ ذكور · ' + Math.round(g.f / T * 100) + '٪ إناث — من ' + T + ' مشاركاً حُدد جنسهم</p>' : '<p class="note">لم يُسجّل عدد الذكور والإناث بعد. صوّر قائمة أسماء المشاركين من شاشة الدورة أو الورشة.</p>') + '</div>';
      })() +
      bars('حسب التصنيف', CATS.map(function (c) { return [c, cnt('cat', c)]; }).filter(function (p) { return p[1]; })) +
      bars('حسب نوع الدورة', [['مجانية', cnt('fee', 'مجانية')], ['غير مجانية', cnt('fee', 'غير مجانية')], ['غير محدد', cnt('fee', '')]]) +
      bars('حسب شهر الإقامة', Object.keys(months).sort(function (a, b) { return a - b; }).map(function (k) { return [MONTHS[k % 100] + ' ' + Math.floor(k / 100), months[k], Math.floor(k / 100) + ':' + (k % 100)]; }), 'اضغط على الشهر لعرض دوراته') +
      bars('الحضور لكل دورة', courses.map(function (c) { return [c.name || '—', num(c.att)]; })) +
      '</div></div>';
  }

  /* عدّاد المساحة: الدرج الصغير، ذاكرة التطبيق في الجهاز، والسحابة (تقدير) */
  var CLOUD_FREE = 1024 * 1024 * 1024, LOCAL_MAX = 5 * 1024 * 1024, stEst = null;
  function fmtB(b) { return b >= 1073741824 ? (b / 1073741824).toFixed(2) + ' غ.ب' : b >= 1048576 ? (b / 1048576).toFixed(1) + ' م.ب' : Math.max(1, Math.round(b / 1024)) + ' ك.ب'; }
  function storageCalc() {
    var loc = 0; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); loc += (k.length + (localStorage.getItem(k) || '').length) * 2; } } catch (e) {}
    var all = courses.concat(trash), docs = all.reduce(function (a, c) { return a + JSON.stringify(c).length; }, 0), nImg = all.filter(function (c) { return c.hasImage; }).length;
    var avgImg = stEst && stEst.avgImg || 300 * 1024, cloudB = docs + nImg * avgImg, perBook = all.length ? cloudB / all.length : avgImg + 20000;
    return { loc: loc, docs: docs, nImg: nImg, cloudB: cloudB, left: Math.max(0, Math.floor((CLOUD_FREE - cloudB) / perBook)), avgImg: avgImg };
  }
  function storageRefresh() {
    var ids = courses.filter(function (c) { return c.hasImage; }).slice(0, 6).map(function (c) { return c.id; });
    Promise.all([
      navigator.storage && navigator.storage.estimate ? navigator.storage.estimate().catch(function () { return null; }) : Promise.resolve(null),
      ids.length ? idb.getMany(ids).catch(function () { return []; }) : Promise.resolve([])
    ]).then(function (r) {
      var sz = (r[1] || []).filter(Boolean).map(function (v) { return typeof v === 'string' ? v.length : (v && v.size) || 0; }).filter(function (n) { return n > 5000; });
      stEst = { dev: r[0], avgImg: sz.length ? sz.reduce(function (a, b) { return a + b; }, 0) / sz.length : null };
      if (state.screen === 'settings') { var el = document.getElementById('stor'); if (el) el.outerHTML = storagePanel(true); }
    });
  }
  function storagePanel(fresh) {
    if (!fresh && !stEst) setTimeout(storageRefresh, 50);
    var S = storageCalc(), dev = stEst && stEst.dev;
    var bar = function (label, used, max, note) {
      var p = max ? Math.min(100, used / max * 100) : 0, lvl = p >= 85 ? ' bad' : p >= 60 ? ' warn' : '';
      return '<div class="stm' + lvl + '"><div class="stm-h"><b>' + label + '</b><span>' + fmtB(used) + (max ? ' من ' + fmtB(max) : '') + '</span></div><div class="stm-bar"><i style="width:' + (max ? Math.max(1.5, p).toFixed(1) : 0) + '%"></i></div><small>' + note + '</small></div>';
    };
    var cp = S.cloudB / CLOUD_FREE * 100;
    return '<div class="panel" id="stor"><h2>المساحة المستخدمة</h2>' +
      bar('السحابة (Firebase المجاني)', S.cloudB, CLOUD_FREE, 'تقدير: ' + (courses.length + trash.length) + ' كتاباً و' + S.nImg + ' صورة · يتّسع لنحو ' + S.left.toLocaleString('en') + ' كتاب آخر') +
      bar('الدرج الصغير في الجهاز', S.loc, LOCAL_MAX, 'نص الكتب فقط — الصور المصغّرة وأسماء المشاركين في ذاكرة التطبيق') +
      (dev && dev.quota ? bar('ذاكرة التطبيق في الجهاز', dev.usage || 0, dev.quota, 'صور الكتب والأجزاء الكبيرة · الحد يتبع المساحة الفارغة في الجهاز') : '') +
      (cp >= 80 ? '<p class="stm-alert">اقتربت السحابة من الامتلاء — تواصل مع المطوّر لتصغير الصور أو الترقية</p>' : '') + '</div>';
  }
  function syncPanel() {
    var st = { ok: ['#2E7D3A', 'متصل ومتزامن'], pending: ['#9A6B12', 'جارٍ رفع التغييرات…'], offline: ['#9A6B12', 'دون إنترنت — ستُرفع التغييرات عند عودة الاتصال'], sync: ['#2B3F9E', 'جارٍ الاتصال…'], error: ['#A4262C', 'خطأ في المزامنة'] }[cloud.status];
    var h = '<div class="panel"><h2>المزامنة بين الأجهزة</h2>';
    if (!cloud.ready) return h + '<p class="note">مكتبة المزامنة غير متوفرة في هذه النسخة من التطبيق.</p></div>';
    if (!cloud.user) return h + '<p class="note">سجّل الدخول بالحساب نفسه المُنشأ في Firebase على كل جهاز؛ فأي دورة تُضاف أو تُعدَّل تظهر تلقائياً في الأجهزة الأخرى. تُرفع دورات هذا الجهاز الحالية إلى الأرشيف المشترك عند أول دخول.</p>' +
      '<label class="field">البريد الإلكتروني<input id="c-email" type="email" autocomplete="username" placeholder="name@example.com"></label>' +
      '<label class="field">كلمة المرور<input id="c-pass" type="password" autocomplete="current-password"></label>' +
      '<button class="btn-main press" data-act="c-login" style="margin:0">تسجيل الدخول وتفعيل المزامنة</button></div>';
    return h + '<div class="sync-st"><i style="background:' + (st ? st[0] : '#8A93A8') + '"></i><div><b>' + esc(cloud.user) + '</b><small>' + (st ? st[1] : '') + (cloud.last ? ' · آخر تحديث ' + new Date(cloud.last).toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' }) : '') + '</small></div></div>' +
      '<p class="note">' + courses.length + ' دورة في الأرشيف المشترك. التعديلات تصل إلى الأجهزة الأخرى خلال ثوانٍ.</p>' +
      '<div class="grid2"><button class="btn-sec press" data-act="c-push" style="margin:0">رفع كل البيانات الآن</button><button class="btn-danger press" data-act="c-logout" style="margin:0">تسجيل الخروج</button></div></div>';
  }
  function vAbout() {
    return '<div class="screen no-nav about"><div class="ab-top"><button class="ico-back press" data-act="back" aria-label="رجوع">' + ICON.back + '</button></div>' +
      '<div class="ab-logos"><img src="img/uoa-white.png" alt="شعار جامعة الأنبار"><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر"></div>' +
      '<div class="ab-glyph">' + glyphMini().replace('width="34" height="34"', 'width="86" height="86"') + '</div>' +
      '<h1 class="ab-name">وثيق</h1><p class="ab-sub">أرشيف الدورات الذكي</p><span class="ab-ver">' + APPVER + '</span><i class="ab-line"></i>' +
      '<div class="ab-card"><h3>✦ الجهة المستفيدة</h3><p>جامعة الأنبار — مركز التعليم المستمر</p><p>شعبة التدريب</p></div>' +
      '<div class="ab-card"><h3>✦ فريق العمل</h3><p>بإشراف: أ.د. معاذ هلال جاسم</p><p>إعداد: م.م. تيسير سمير الراوي</p></div>' +
      '<div class="ab-card"><h3>✦ التقنيات</h3><p>الذكاء الاصطناعي Gemini · مزامنة Firebase · Capacitor</p></div>' +
      '<p class="ab-foot">© ' + new Date().getFullYear() + ' مركز التعليم المستمر · جامعة الأنبار</p></div>';
  }
  function vSettings() {
    return '<div class="screen"><header class="band" style="padding-bottom:50px;border-radius:0"><div class="band-row"><div><h1>' + glyphMini() + 'الإعدادات</h1><div class="sub">قراءة الكتب بالذكاء الاصطناعي والأصوات</div></div><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="50" height="50"></div></header>' +
      '<div style="margin-top:-36px;padding:0 16px;display:flex;flex-direction:column;gap:12px">' +
      (courses.length && (!settings.lastBackupAt || Date.now() - settings.lastBackupAt > 7 * 864e5) ? '<div class="remind"><span>💾</span><div><b>' + (settings.lastBackupAt ? 'مرّ أكثر من أسبوع على آخر نسخة احتياطية' : 'لم تُحفظ نسخة احتياطية بعد') + '</b><small>احفظ نسخة من الأرشيف لحمايته من الضياع</small></div><button class="press" data-act="backup">حفظ الآن</button></div>' : '') +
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
      '<div class="gsbox"><h3>' + ICON.check + 'ملفات Google الخاصة (أسماء المشاركين)</h3>' +
      '<label class="field">رابط خدمة الجامعة (Apps Script)<input id="s-gsurl" type="url" autocomplete="off" dir="ltr" placeholder="https://script.google.com/macros/s/.../exec" value="' + esc(settings.gsUrl || '') + '"></label>' +
      '<label class="field">المفتاح السري<input id="s-gskey" type="password" autocomplete="off" dir="ltr" value="' + esc(settings.gsKey || '') + '"></label>' +
      '<p class="note">' + (settings.gsUrl && settings.gsKey ? '✓ مفعّلة: روابط Google Docs و Drive في رمز QR تُفتح بحساب الجامعة وتُستخرج أسماؤها تلقائياً.' : 'عند تفعيلها تُفتح روابط Google Docs و Drive الخاصة بحساب الجامعة، دون أي كلمة سر داخل التطبيق.') + '</p></div>' +
      '<button class="btn-main press" data-act="save-settings">' + ICON.check + 'حفظ الإعدادات</button></div>' +
      '<div class="panel"><h2>نمط الواجهة</h2><div class="uipick" role="group" aria-label="نمط الواجهة">' +
        [['classic', 'الكلاسيكي', 'الشكل الحالي بتدرّجاته الفاخرة'], ['soft', 'الهادئ', 'ألوان ناعمة وقوائم بيضاء مستديرة']].map(function (o) { var on = (settings.ui || 'classic') === o[0]; return '<button class="press uip ' + o[0] + (on ? ' on' : '') + '" data-ui="' + o[0] + '" aria-pressed="' + on + '"><span class="uiprev" aria-hidden="true"><i></i><i></i><i></i><i></i></span><b>' + o[1] + '</b><small>' + o[2] + '</small></button>'; }).join('') + '</div></div>' +
      '<div class="panel"><h2>ألوان التطبيق</h2><div class="swatches" role="group" aria-label="ألوان التطبيق">' + Object.keys(THEMES).map(function (k) { return '<button class="sw press' + ((settings.theme || 'seal') === k ? ' on' : '') + '" data-theme="' + k + '" aria-pressed="' + ((settings.theme || 'seal') === k) + '"><i style="background:' + THEMES[k][1] + '"></i>' + THEMES[k][0] + '</button>'; }).join('') + '</div>' +
      '<button class="btn-sec press" data-theme="seal" style="margin:0">' + ((settings.theme || 'seal') === 'seal' ? '✓ ' : '') + 'اللون الأصلي — ألوان شعار المركز</button></div>' +
      '<div class="panel"><h2>حجم العرض</h2><div class="seg three" role="group" aria-label="حجم العرض">' + [['auto', 'تلقائي'], ['phone', 'موبايل'], ['tablet', 'آيباد / تابلت']].map(function (o) { return '<button class="press' + ((settings.display || 'auto') === o[0] ? ' on' : '') + '" data-display="' + o[0] + '" aria-pressed="' + ((settings.display || 'auto') === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div><p class="note">«تلقائي» يكبّر التصميم ليملأ شاشة الآيباد أو التابلت، ويبقى بحجم الموبايل على الهاتف.</p></div>' +
      '<div class="panel"><h2>الأصوات والاهتزاز</h2><label class="switch">أصوات الأزرار والمسح والافتتاحية<input id="s-sound" type="checkbox"' + (settings.sound ? ' checked' : '') + '></label>' +
      '<label class="switch"><span class="swt">اهتزاز مميّز لكل إجراء<small class="swh">حفظ · حذف · تحديد · إشعار مزامنة</small></span><input id="s-haptic" type="checkbox"' + (settings.haptic !== false ? ' checked' : '') + '></label></div>' +
      syncPanel() + storagePanel() +
      '<div class="panel"><h2>النسخة الاحتياطية</h2><p class="note">احفظ نسخة كاملة من الأرشيف في Google Drive أو في الهاتف، واستعدها عند تغيير الهاتف أو إعادة تثبيت التطبيق. آخر نسخة: ' + (settings.lastBackup ? esc(settings.lastBackup) : 'لم تُحفظ بعد') + '</p>' +
      '<label class="switch">تضمين صور الكتب الأصلية<input id="s-bimg" type="checkbox"' + (settings.backupImages !== false ? ' checked' : '') + '></label>' +
      '<div class="grid2"><button class="btn-main press" data-act="backup">حفظ نسخة</button><button class="btn-sec press" data-act="restore">استعادة نسخة</button></div>' +
      '<button class="btn-sec press" data-act="export" style="width:100%">تصدير Excel</button></div>' +
      '<button class="trash-entry press" data-go="trash"><span>' + MI.trash + '</span><div><b>سلة المهملات</b><small>' + (trash.length ? trash.length + ' عنصر · يمكن الاسترجاع خلال ' + TRASH_DAYS + ' يوماً' : 'فارغة') + '</small></div><i>‹</i></button>' +
      '<div class="panel"><h2>قفل التطبيق</h2><p class="note">' + (settings.pinHash ? 'القفل مفعّل: يُطلب الرمز عند فتح التطبيق، وبعد دقيقة من الخروج منه.' : 'احمِ بيانات الدورات برمز من 4 إلى 6 أرقام يُطلب عند فتح التطبيق.') + '</p>' +
      (settings.pinHash ? '<div class="grid2"><button class="btn-sec press" data-act="pin-change">تغيير الرمز</button><button class="btn-sec press" data-act="pin-off">إيقاف القفل</button></div>' : '<button class="btn-main press" data-act="pin-on">تفعيل القفل برمز</button>') + '</div>' +
      '<div class="panel"><h2>عن التطبيق</h2><p class="note">وثيق — أرشيف الدورات الذكي، ' + APPVER + '<br>مركز التعليم المستمر · شعبة التدريب · جامعة الأنبار</p><button class="btn-sec press" data-go="about" style="margin:8px 0 0">✦ صفحة «عن التطبيق»</button></div>' +
      '</div></div>';
  }

  function subHeader(title, sub) {
    return '<header class="band" style="padding-bottom:50px;border-radius:0"><div class="band-row"><button class="ico-back press" data-act="back" aria-label="رجوع">' + ICON.back + '</button>' +
      '<div style="flex:1"><h1 style="font-size:19px">' + title + '</h1><div class="sub">' + sub + '</div></div><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="46" height="46"></div></header>';
  }
  function lecList() {
    var q = digits(state.lq.trim()), L = lecturers().filter(function (l) {
      if (state.ltitle !== 'الكل' && titleOf(l.name) !== state.ltitle) return false;
      if (state.lmin && l.courses.length < 2) return false;
      return !q || l.name.indexOf(q) !== -1;
    });
    if (state.lsort === 'alpha') L.sort(function (a, b) { var fa = ABC.indexOf(firstLetter(a.name)), fb = ABC.indexOf(firstLetter(b.name)); return (fa === -1 ? 99 : fa) - (fb === -1 ? 99 : fb) || bareName(a.name).localeCompare(bareName(b.name), 'ar'); });
    else if (state.lsort === 'att') L.sort(function (a, b) { return b.att - a.att || b.courses.length - a.courses.length; });
    return L;
  }
  function lecRows(L) {
    if (!L.length) return '<div class="empty">' + (lecturers().length ? 'لا يوجد محاضرون مطابقون' : 'لا توجد أسماء محاضرين في الأرشيف بعد') + '</div>';
    var out = '', last = null;
    L.forEach(function (l) {
      if (state.lsort === 'alpha') { var f = firstLetter(l.name); if (f !== last) { out += '<div class="lgroup" id="L-' + f + '">' + f + '</div>'; last = f; } }
      var n = l.courses.length;
      out += '<button class="lect-row press" data-lect="' + esc(l.key) + '"><span class="av">' + esc(firstLetter(l.name) === '#' ? '؟' : bareName(l.name).charAt(0)) + '</span><span style="flex:1;text-align:right"><b>' + esc(l.name) + '</b><small>' + (n === 2 ? 'دورتان' : n + (n > 2 && n < 11 ? ' دورات' : ' دورة')) + ' · ' + l.att + ' مشاركاً · ' + esc(titleOf(l.name)) + '</small></span><span class="cnt">' + n + '</span></button>';
    });
    return out;
  }
  function ftog(open, n) {
    return '<button class="ftog press" data-act="ftoggle" aria-label="خيارات الفرز والتصفية" aria-expanded="' + !!open + '"><span>فلترة</span>' + (n ? '<i>' + n + '</i>' : '') + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>';
  }
  function fsummary(items, always) {
    items = items.filter(Boolean);
    if (!items.length) return '';
    return '<div class="fsrow"><button class="fsum press" data-act="ftoggle" aria-label="تعديل الفلتر">' + items.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</button>' + (always ? '' : '<button class="fclr press" data-act="fclear" aria-label="إلغاء كل الفلاتر">✕</button>') + '</div>';
  }
  function vLecturers() {
    var L = lecList(), all = lecturers();
    var present = {}; L.forEach(function (l) { present[firstLetter(l.name)] = 1; });
    return '<div class="screen">' +
      '<header class="band" style="display:flex;flex-direction:column;gap:12px"><div class="band-row"><button class="ico-back press" data-act="back" aria-label="رجوع">' + ICON.back + '</button><div style="flex:1"><h1>' + glyphMini() + 'المحاضرون</h1><div class="sub">' + all.length + ' محاضراً في الأرشيف</div></div><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر" width="50" height="50"></div>' +
      '<div class="search">' + ICON.search + '<input id="lq" type="search" aria-label="بحث عن محاضر" placeholder="ابحث باسم المحاضر" value="' + esc(state.lq) + '">' + ftog(state.lfopen) + '</div>' +
      '<div class="fpanel' + (state.lfopen ? ' open' : '') + '"><div class="fin">' +
      '<div class="chips">' + [['count', 'الأكثر دورات'], ['alpha', 'أبجدياً'], ['att', 'الأكثر مشاركين']].map(function (o) { return '<button class="press' + (state.lsort === o[0] ? ' on' : '') + '" data-lsort="' + o[0] + '">' + o[1] + '</button>'; }).join('') +
      '<button class="press' + (state.lmin ? ' on' : '') + '" data-lmin="1">أكثر من دورة</button></div>' +
      '<div class="chips">' + ['الكل', 'أ.د.', 'أ.م.د.', 'م.د.', 'م.م.', 'أخرى'].map(function (t) { return '<button class="press' + (state.ltitle === t ? ' on' : '') + '" data-ltitle="' + t + '">' + (t === 'الكل' ? 'كل الألقاب' : t) + '</button>'; }).join('') + '</div></div></div>' +
      fsummary([{ alpha: 'أبجدياً', att: 'الأكثر مشاركين' }[state.lsort], state.lmin ? 'أكثر من دورة' : '', state.ltitle !== 'الكل' ? state.ltitle : ''], true) + '</header>' +
      '<div class="list' + (state.lsort === 'alpha' ? ' with-scrub' : '') + '" id="llist">' + lecRows(L) + '</div>' +
      (state.lsort === 'alpha' && L.length ? '<div class="scrub" role="slider" aria-label="التنقل بين حروف الأسماء" aria-valuetext="' + (firstLetter(L[0].name)) + '" tabindex="0"><div class="rail">' + ABC.map(function (c, i) { return '<i class="' + (present[c] ? 'has' : '') + '" style="top:' + (i / (ABC.length - 1) * 100) + '%"><em>' + c + '</em></i>'; }).join('') + '</div><span class="glow"></span><span class="knob"><svg width="12" height="16" viewBox="0 0 12 16" aria-hidden="true"><path d="M6 1l4 5H2zM6 15l4-5H2z" fill="#9AA3B8"/></svg></span><b class="big"></b></div>' : '') +
      '</div>';
  }
  function vLecturer() {
    var l = lecturers().filter(function (x) { return x.key === state.lecturer; })[0];
    if (!l) return vLecturers();
    return '<div class="screen no-nav">' + subHeader(esc(l.name), l.courses.length + ' دورة · ' + l.att + ' مشاركاً') +
      '<div style="margin-top:-36px;padding:0 16px 20px;display:flex;flex-direction:column;gap:14px">' + l.courses.slice().sort(sorter).map(courseCard).join('') + '</div></div>';
  }
  function galYear(c) { var d = parseDate(c.date) || cDate(c); return d && d.y > 1900 ? String(d.y) : 'بدون تاريخ'; }
  function vGallery() {
    var ws = state.gkind === 'ws', all = courses.filter(function (c) { return ws === isWS(c) && (c.hasImage || c.thumb); });
    var title = ws ? 'صور كتب الورش' : 'صور كتب الدورات';
    if (!state.gyear) {
      var ys = {}; all.forEach(function (c) { var y = galYear(c); ys[y] = (ys[y] || 0) + 1; });
      var keys = Object.keys(ys).sort(function (a, b) { return (+b || 0) - (+a || 0); });
      var nGC = courses.filter(function (c) { return !isWS(c) && (c.hasImage || c.thumb); }).length, nGW = courses.filter(function (c) { return isWS(c) && (c.hasImage || c.thumb); }).length;
      return '<div class="screen no-nav">' + subHeader(title, all.length + ' صورة · ' + keys.length + (keys.length === 1 ? ' مجلد' : ' مجلدات') + ' حسب سنة الكتاب') +
        '<div class="gkinds" role="tablist" aria-label="نوع الصور">' + [['course', 'صور الدورات', nGC], ['ws', 'صور الورش', nGW]].map(function (o) { var on = (o[0] === 'ws') === ws; return '<button role="tab" class="press' + (on ? ' on' : '') + '" data-gal="' + o[0] + '" aria-selected="' + on + '">' + kIcon(o[0], 18) + o[1] + ' <i>' + o[2] + '</i></button>'; }).join('') + '</div>' +
        '<div class="yfolders">' + (keys.length ? keys.map(function (y) {
          var th = all.filter(function (c) { return galYear(c) === y && c.thumb; }).slice(0, 3);
          var papers = [0, 1, 2].map(function (i) { return '<span class="yf-p p' + i + '">' + (th[i] ? '<img src="' + th[i].thumb + '" alt="">' : '') + '</span>'; }).join('');
          return '<button class="yfolder ' + (ws ? 'ws' : 'cs') + ' press" data-gyear="' + esc(y) + '" aria-label="مجلد ' + esc(y) + '، ' + ys[y] + ' كتاب" style="--d:' + keys.indexOf(y) * 70 + 'ms"><span class="yf-back"></span><span class="yf-papers">' + papers + '</span>' +
            '<span class="yf-front"><b>' + esc(y) + '</b><small>' + ys[y] + ' كتاب</small><i aria-hidden="true">‹</i></span></button>';
        }).join('') : '<div class="empty" style="grid-column:1/-1">لا توجد صور ' + (ws ? 'ورش' : 'دورات') + ' بعد</div>') + '</div></div>';
    }
    var L = all.filter(function (c) { return galYear(c) === state.gyear; }).sort(function (a, b) { return (cDate(b) ? cDate(b).key : 0) - (cDate(a) ? cDate(a).key : 0); });
    return '<div class="screen no-nav">' + subHeader(title + ' — ' + esc(state.gyear), L.length + ' صورة · اضغط على الصورة لعرضها وحفظها') +
      '<div class="gal-grid' + (ws ? ' ws' : '') + '">' + (L.length ? L.map(function (c) {
        return '<div class="gal-item"><button class="gal-img press" data-gimg="' + esc(c.id) + '" aria-label="عرض صورة كتاب ' + esc(c.name) + '">' + (c.thumb ? '<img src="' + c.thumb + '" alt="">' : '<img data-lazy="' + esc(c.id) + '" alt="">') + '</button>' +
          '<button class="gal-cap press" data-edit="' + esc(c.id) + '"><b>' + esc(c.name || 'بدون اسم') + '</b><small>' + esc(numParts(c.num)[0] ? numParts(c.num)[0] + '/م.ت.م' : '') + ' · ' + esc(c.date || c.cdate || '') + '</small></button></div>';
      }).join('') : '<div class="empty" style="grid-column:1/-1">لا توجد صور في هذا المجلد</div>') + '</div></div>';
  }
  function vReport() {
    var ys = years(), y = state.year === 'all' ? (ys[0] || new Date().getFullYear()) : state.year;
    if (state.rtype !== 'year') state.rtype = 'month';
    var sc = state.rscope || 'all';
    return '<div class="screen no-nav">' + subHeader(state.rplace === 'center' ? 'تقرير دورات المركز' : 'التقرير الرسمي', state.rplace === 'center' ? 'دورات مركز التعليم المستمر فقط · معاينة ثم حفظ PDF' : 'على ورقة المركز · معاينة ثم حفظ PDF أو Excel') +
      '<div style="margin-top:-36px;padding:0 16px 20px;display:flex;flex-direction:column;gap:12px">' +
      '<div class="panel"><h2>محتوى التقرير</h2><div class="seg three rscope" role="group" aria-label="محتوى التقرير">' +
      [['all', 'دورات + ورش'], ['course', 'دورات فقط'], ['ws', 'ورش فقط']].map(function (o) { return '<button class="press' + (sc === o[0] ? ' on' : '') + '" data-rscope="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>' +
      '<h2 style="margin-top:14px">الفترة</h2><div class="seg per" role="group" aria-label="فترة التقرير">' +
      [['month', 'شهري'], ['year', 'سنوي']].map(function (o) { return '<button class="press' + (state.rtype === o[0] ? ' on' : '') + '" data-rtype="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>' +
      '<div class="period"><label class="sr" for="r-y">السنة</label><select id="r-y">' + (ys.length ? ys : [y]).map(function (v) { return '<option' + (+v === +y ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select>' +
      (state.rtype === 'month' ? '<label class="sr" for="r-p">الشهر</label><select id="r-p">' + MONTHS.slice(1).map(function (n, i) { return '<option value="' + (i + 1) + '"' + ((state.month === 'all' ? new Date().getMonth() + 1 : +state.month) === i + 1 ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select>' : '') +
      '</div><button class="btn-main press" data-act="make-report">معاينة التقرير</button>' +
      '<p class="note">' + (sc === 'all' ? 'تقرير واحد فيه قسم للدورات وقسم للورش، مع مجموع كل قسم والمجموع العام.' : sc === 'course' ? 'تقرير بالدورات التدريبية فقط.' : 'تقرير بورش العمل فقط.') + ' يُنشأ على ورقة المركز الرسمية مع ملخص بالأرقام والتوقيعات، ثم يُحفظ PDF أو Excel بعد المعاينة.</p></div></div></div>';
  }
  /* ================= واجهة الحاسوب ================= */
  var APPVER = 'الإصدار 8.3.5';
  function isDesk() { return document.body.classList.contains('desk'); }
  var DI = {
    home: '<path d="M3 11l9-7 9 7v9H3z"/>', arch: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    ws: '<path d="M14.5 6.5a3.5 3.5 0 0 0 4.6 4.4l-8 8a1.8 1.8 0 0 1-2.6-2.6l8-8"/><path d="M4 4l3.2 3.2"/>', stats: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    lec: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5.5 6.5-5.5s5.7 2.1 6.5 5.5"/><circle cx="17.5" cy="9" r="2.6"/>', gal: '<path d="M3 7h6l2 2h10v10H3z"/>',
    set: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', plus: '<path d="M12 5v14M5 12h14"/>', img: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    box: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5.5 6.5-5.5s5.7 2.1 6.5 5.5"/><circle cx="17.5" cy="9" r="2.6"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/>', trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', warn: '<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>'
  };
  function dsv(k, sz) { return '<svg width="' + (sz || 20) + '" height="' + (sz || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + DI[k] + '</svg>'; }
  function deskSide(s) {
    var nC = courses.filter(function (c) { return !isWS(c); }).length, nW = courses.length - nC;
    var it = function (on, attrs, ic, label, n) { return '<button class="press' + (on ? ' on' : '') + '" ' + attrs + '>' + dsv(ic) + '<span>' + label + '</span>' + (n != null ? '<em>' + n + '</em>' : '') + '</button>'; };
    var ar = s === 'archive';
    return '<aside class="dside" aria-label="القائمة الجانبية">' +
      '<div class="dbrand"><img src="img/uoa-white.png" alt="شعار جامعة الأنبار"><div><b>وثيق</b><small>أرشيف الدورات الذكي</small></div></div>' +
      '<div class="dorg"><img src="img/clc-white.png" alt="شعار مركز التعليم المستمر"><div><b>مركز التعليم المستمر</b><small>شعبة التدريب ' + syncDot() + '</small></div></div>' +
      '<nav class="dnav">' +
      it(s === 'home', 'data-go="home"', 'home', 'لوحة التحكم') +
      it(ar && state.ktab !== 'ws', 'data-go="archive" data-ktab="course"', 'arch', 'أرشيف الدورات', nC) +
      it(ar && state.ktab === 'ws', 'data-go="archive" data-ktab="ws"', 'ws', 'أرشيف الورش', nW) +
      '<button class="press dcen' + (s === 'center' ? ' on' : '') + '" data-go="center"><img src="' + CEN_LOGO + '" alt="" aria-hidden="true"><span>دورات مركزنا</span><em>' + centerList().length + '</em></button>' +
      it(s === 'stats' || s === 'report', 'data-go="stats"', 'stats', 'الإحصائيات والتقارير') +
      it(s === 'lecturers' || s === 'lecturer', 'data-go="lecturers"', 'lec', 'المحاضرون', lecturers().length) +
      it(s === 'gallery', 'data-gal="' + (state.gkind || 'course') + '"', 'gal', 'صور الكتب') +
      it(s === 'settings' || s === 'trash' || s === 'about', 'data-go="settings"', 'set', 'الإعدادات') + '</nav>' +
      '<button class="dglyph press" data-act="replay" aria-label="إعادة عرض الافتتاحية">' + glyphSVG() + '<span>أرشيف الدورات الذكي</span></button>' +
      '<div class="dfoot">بإشراف <b>أ.د.معاذ هلال جاسم</b><br>إعداد <b>م.م.تيسير سمير الراوي</b><br>' + APPVER + '</div></aside>';
  }
  function deskTop(s) {
    var h = new Date().getHours(), TT = { archive: 'الأرشيف', stats: 'الإحصائيات والتقارير', lecturers: 'المحاضرون', lecturer: 'المحاضر', settings: 'الإعدادات', report: 'التقرير', gallery: 'صور الكتب', trash: 'سلة المهملات', about: 'عن التطبيق' };
    var title = s === 'home' ? (h < 12 ? 'صباح الخير' : 'مساء الخير') + ' — شعبة التدريب' : (TT[s] || 'وثيق');
    var sub = new Date().toLocaleDateString('ar-IQ-u-nu-latn', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    return '<div class="dtop"><div class="dtt"><h1>' + title + '</h1><p>' + sub + '</p></div>' +
      (s === 'archive' ? '' : '<button class="dsearch press" data-act="dsearch">' + dsv('search', 18) + '<span>ابحث بالاسم أو العدد أو المكان أو المحاضر…</span><kbd>Ctrl K</kbd></button>') +
      '<button class="dbtn w press" data-act="manual">' + dsv('plus', 18) + 'إدخال يدوي</button>' +
      '<button class="dbtn g press" data-act="gallery">' + dsv('img', 20) + 'قراءة ' + (state.kind === 'ws' ? 'كتاب ورشة' : 'كتاب دورة') + '</button></div>';
  }
  function vDesk() {
    var nC = courses.filter(function (c) { return !isWS(c); }).length, nW = courses.length - nC;
    var att = courses.reduce(function (a, c) { return a + num(c.att); }, 0), lec = courses.reduce(function (a, c) { return a + lectCount(c); }, 0);
    var attC = courses.filter(function (c) { return !isWS(c); }).reduce(function (a, c) { return a + num(c.att); }, 0);
    var miss = courses.filter(function (c) { return missing(c).length; }).length;
    var gm = 0, gf = 0; courses.forEach(function (c) { var g = gCount(c); gm += g.m; gf += g.f; });
    var gt = gm + gf, pm = gt ? Math.round(gm / gt * 100) : 0;
    var years = {}; courses.forEach(function (c) { var d = cDate(c); if (d) years[d.y] = 1; });
    var YS = Object.keys(years).map(Number).sort(function (a, b) { return b - a; });
    var yr = state.dyear && years[state.dyear] ? state.dyear : (YS[0] || new Date().getFullYear());
    var M = []; for (var m = 1; m <= 12; m++) M.push({ c: 0, w: 0 });
    courses.forEach(function (c) { var d = cDate(c); if (d && d.y === yr) M[d.m - 1][isWS(c) ? 'w' : 'c']++; });
    var mx = Math.max.apply(null, [1].concat(M.map(function (x) { return x.c + x.w; })));
    var gC = courses.filter(function (c) { return !isWS(c) && (c.hasImage || c.thumb); }).length, gW = courses.filter(function (c) { return isWS(c) && (c.hasImage || c.thumb); }).length;
    var recent = courses.slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); }).slice(0, 6);
    var kc = function (cls, ic, label, val, sub, attrs) { return '<button class="dk ' + cls + ' press" ' + (attrs || '') + '><i>' + dsv(ic, 24) + '</i><small>' + label + '</small><b data-count="' + val + '">' + val + '</b>' + sub + '</button>'; };
    return '<div class="screen dash">' +
      '<div class="dkpis">' +
      kc('hero', 'box', 'إجمالي الأرشيف', courses.length, '<span class="drow"><span><b>' + nC + '</b> دورة</span><span><b>' + nW + '</b> ورشة</span>' + (miss ? '<span><b>' + miss + '</b> بحاجة لإكمال</span>' : '') + '</span>', 'data-go="archive"') +
      kc('', 'users', 'المشاركون', att, '<span class="dtr">' + attC + ' في الدورات · ' + (att - attC) + ' في الورش</span>', 'data-go="archive"') +
      kc('', 'cap', 'المحاضرون', lec, '<span class="dtr">' + lecturers().length + ' محاضراً مختلفاً</span>', 'data-go="lecturers"') +
      kc('', 'trend', 'متوسط الحضور', courses.length ? Math.round(att / courses.length) : 0, '<span class="dtr">مشاركاً لكل نشاط</span>', 'data-go="stats"') + '</div>' +
      '<div class="dmid"><div class="dcard"><h3>النشاط الشهري<span class="dseg">' + YS.slice(0, 4).map(function (y) { return '<button class="press' + (y === yr ? ' on' : '') + '" data-dyear="' + y + '">' + y + '</button>'; }).join('') + '</span></h3>' +
      '<div class="dbars">' + M.map(function (x, i) { var t = x.c + x.w; return '<div title="' + MONTHS[i + 1] + ': ' + x.c + ' دورة · ' + x.w + ' ورشة"><em>' + (t || '') + '</em><span class="dst" style="height:' + Math.round(t / mx * 100) + '%"><i class="w" style="flex:' + x.w + '"></i><i class="c" style="flex:' + x.c + '"></i></span><small>' + MONTHS[i + 1] + '</small></div>'; }).join('') + '</div>' +
      '<div class="dlg"><span><i style="background:#22358A"></i>دورات</span><span><i style="background:#C9A227"></i>ورش</span><span class="dlt">' + (M.reduce(function (a, x) { return a + x.c + x.w; }, 0)) + ' نشاطاً في ' + yr + '</span></div></div>' +
      '<div class="dcard"><h3>الحضور حسب الجنس</h3><div class="ddonut"><div class="dring" style="background:' + (gt ? 'conic-gradient(#22358A 0 ' + pm + '%,#C9A227 ' + pm + '% 100%)' : '#E6E9F2') + '"><div><b>' + att + '</b><small>مشاركاً</small></div></div>' +
      '<ul><li><i style="background:#22358A"></i>ذكور <b>' + gm + '</b> · ' + pm + '٪</li><li><i style="background:#C9A227"></i>إناث <b>' + gf + '</b> · ' + (gt ? 100 - pm : 0) + '٪</li>' + (gt < att ? '<li class="dn">من ' + gt + ' مشاركاً حُدّد جنسهم</li>' : '') + '</ul></div>' +
      (miss ? '<button class="dalert press" data-missing="1"><i>' + dsv('warn', 18) + '</i>' + miss + ' نشاطاً بياناتها ناقصة<span>إكمال ›</span></button>' : '') +
      '<div class="dgal"><button class="press" data-gal="course"><b>' + gC + '</b>صور كتب الدورات</button><button class="press ws" data-gal="ws"><b>' + gW + '</b>صور كتب الورش</button></div></div></div>' +
      '<div class="dcard"><h3>آخر ما تمت أرشفته<button class="dmore press" data-go="archive">عرض الأرشيف كاملاً ›</button></h3>' +
      (recent.length ? '<table class="dtbl"><thead><tr><th>اسم النشاط</th><th>النوع والتصنيف</th><th>العدد</th><th>التاريخ</th><th>مكان الإقامة</th><th>الحضور</th><th>المحرر</th></tr></thead><tbody>' + recent.map(function (c) {
        var ws = isWS(c), t = TONES[c.cat] || TONES['علمي'];
        return '<tr data-edit="' + esc(c.id) + '" class="press"><td><b>' + esc(c.name || 'بدون اسم') + '</b></td><td><span class="dchip" style="' + (ws ? 'background:#E2F2E8;color:#1F6B3A' : 'background:' + lighten(t[1], 0.3) + ';color:' + t[2]) + '">' + (ws ? 'ورشة' : 'دورة') + (c.cat ? ' · ' + esc(c.cat) : '') + '</span></td><td>' + esc(c.num || '—') + '</td><td>' + esc(c.cdate || c.date || '—') + '</td><td>' + esc(c.place || '—') + '</td><td><b>' + num(c.att) + '</b></td><td>' + (c.by ? '<span class="ded">' + edIcon(c.by, 20) + esc(edFull(c.by)) + '</span>' : '—') + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p class="note">لا توجد دورات بعد — اقرأ أول كتاب</p>') + '</div></div>';
  }
  function render() {
    var s = state.screen, html, dk = isDesk() && s !== 'scan';
    if (s === 'home') html = dk ? vDesk() : vHome();
    else if (s === 'scan') html = vScan();
    else if (s === 'review') html = vReview(true);
    else if (s === 'edit') html = vReview(false);
    else if (s === 'archive') html = vArchive();
    else if (s === 'center') html = vCenter();
    else if (s === 'stats') html = vStats();
    else if (s === 'lecturers') html = vLecturers();
    else if (s === 'lecturer') html = vLecturer();
    else if (s === 'report') html = vReport();
    else if (s === 'gallery') html = vGallery();
    else if (s === 'trash') html = vTrash();
    else if (s === 'about') html = vAbout();
    else html = vSettings();
    var tab = ['home', 'archive', 'center', 'lecturers', 'stats', 'settings'].indexOf(s) !== -1, ns = s === 'lecturers' ? 'stats' : s;
    var TT = { home: 'وثيق', archive: 'الأرشيف', center: 'دورات مركزنا', stats: 'الإحصائيات', lecturers: 'المحاضرون', settings: 'الإعدادات' };
    if (dk && s !== 'review' && s !== 'edit') html = deskTop(s) + html;
    document.body.className = document.body.className.replace(/\b(dk|scr)-\S+/g, '').trim(); if (dk) document.body.classList.add('dk-' + s); document.body.classList.add('scr-' + s);
    app.innerHTML = (s === 'scan' ? '' : floaters()) + (dk ? deskSide(s) : '') + '<div class="view ' + state.dir + (state.enter ? ' enter' : '') + '">' + html + '</div>' + (tab ? navBar(ns) +
      '<div class="minibar" aria-hidden="true"><img src="img/clc-white.png" alt="" width="28" height="28"><b>' + TT[s] + '</b>' + syncDot() + '</div>' +
      '<button class="fab press" data-act="camera" aria-label="تصوير ' + (state.kind === 'ws' ? 'كتاب ورشة' : 'كتاب دورة') + ' جديد">' + ICON.cam + '<small>' + (state.kind === 'ws' ? 'ورشة' : 'دورة') + '</small></button>' : '');
    document.body.classList.toggle('scrolled', false); document.body.classList.toggle('onhome', s === 'home'); state.enter = false;
    if (state.sel && s === 'archive') app.insertAdjacentHTML('beforeend', selBar());
    if (s === 'review') persistDraft(); document.body.classList.toggle('selmode', !!(state.sel && s === 'archive'));
    if (s === 'archive' && !RM) Array.prototype.forEach.call(document.querySelectorAll('#list .cards > *, #list .clist > *'), function (x, i) { if (i < 12) x.style.setProperty('--i', i); });
    if (s === 'home' && !state.counted) countUp();
    if (s === 'lecturers') setTimeout(initScrub, 0);
    Array.from(document.querySelectorAll('textarea.lect')).forEach(fitTA);
    if (s === 'gallery') Array.from(document.querySelectorAll('img[data-lazy]')).forEach(function (im) { getImage(im.getAttribute('data-lazy')).then(function (d) { if (d) im.src = d; }, function () {}); });
    var th = document.getElementById('doc-thumb');
    if (th && !th.getAttribute('src') && state.draft && state.draft.id) getImage(state.draft.id).then(function (d) { if (d) th.src = d; else { var b = th.closest('.doc-img'); if (b) b.outerHTML = '<div class="doc-none"><span>تعذّر العثور على الصورة</span></div>'; } }, function () {});
    if (tab) { var nv = app.querySelector('.nav'); requestAnimationFrame(function () { requestAnimationFrame(function () { nv.style.setProperty('--i', NAVS.indexOf(ns)); }); }); lastTab = ns; }
    if (state.justId) { var jid = state.justId; setTimeout(function () { if (state.justId === jid) state.justId = null; }, 1600); }
  }

  /* ---------- شاشة تسجيل الدخول الإجباري ---------- */
  var splashWait = false;
  function gate(mode) {
    var g = document.querySelector('.gate');
    if (!mode) { if (g) { g.classList.add('out'); setTimeout(function () { g.remove(); }, 450); } if (splashWait) { splashWait = false; showSplash(); } return; }
    if (!g) { g = document.createElement('div'); g.className = 'gate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-label', 'تسجيل الدخول'); document.body.appendChild(g); }
    if (g.dataset.mode === mode) return; g.dataset.mode = mode;
    var top = '<div class="g-top"><div class="g-logos"><img class="c" src="img/clc-white.png" alt="شعار مركز التعليم المستمر"><img class="u" src="img/uoa-white.png" alt="شعار جامعة الأنبار"></div><h1>وثيق</h1><p>أرشيف الدورات الذكي · شعبة التدريب</p></div>';
    if (mode === 'wait') { g.innerHTML = top + '<div class="g-card g-wait"><span class="g-spin"></span>جارٍ التحقق من الحساب…</div>'; return; }
    g.innerHTML = top + '<form class="g-card" novalidate><h2>🔒 تسجيل الدخول للمتابعة</h2><p>هذا التطبيق خاص بمركز التعليم المستمر — جامعة الأنبار</p>' +
      '<label for="g-em">البريد الإلكتروني</label><input id="g-em" type="email" autocomplete="username" inputmode="email" dir="ltr" placeholder="name@example.com" value="' + esc(settings.lastEmail || '') + '">' +
      '<label for="g-pw">كلمة المرور</label><div class="g-pw"><input id="g-pw" type="password" autocomplete="current-password" dir="ltr" placeholder="••••••••"><button type="button" class="g-eye" aria-label="إظهار كلمة المرور">👁</button></div>' +
      '<p class="g-err" role="alert"></p><button type="submit" class="g-btn press">دخول</button><button type="button" class="g-fg">نسيت كلمة المرور؟</button></form>' +
      '<div class="g-note"><span>ℹ️</span><div>لا يوجد تسجيل جديد من هنا — <b>الحسابات يضيفها مسؤول شعبة التدريب فقط</b>. بعد أول دخول يعمل التطبيق حتى دون إنترنت.</div></div>';
    var f = g.querySelector('form'), em = g.querySelector('#g-em'), pw = g.querySelector('#g-pw'), er = g.querySelector('.g-err'), bt = g.querySelector('.g-btn');
    g.querySelector('.g-eye').onclick = function () { pw.type = pw.type === 'password' ? 'text' : 'password'; };
    f.onsubmit = function (e) {
      e.preventDefault(); er.textContent = '';
      if (!em.value.trim() || !pw.value) { sfx.err(); er.textContent = 'اكتب البريد وكلمة المرور'; return; }
      bt.disabled = true; bt.textContent = 'جارٍ الدخول…';
      cloud.signIn(em.value.trim(), pw.value).then(function () { settings.lastEmail = em.value.trim(); saveSettings(); sfx.ok(); haptic(20); toast('مرحباً — تم تسجيل الدخول والمزامنة مفعّلة'); render(); },
        function (x) { sfx.err(); haptic(30); er.textContent = x.message; bt.disabled = false; bt.textContent = 'دخول'; g.querySelector('.g-card').classList.remove('shake'); void g.offsetWidth; g.querySelector('.g-card').classList.add('shake'); });
    };
    g.querySelector('.g-fg').onclick = function () {
      var m = em.value.trim(); if (!m) { er.textContent = 'اكتب بريدك أولاً ثم اضغط «نسيت كلمة المرور؟»'; em.focus(); return; }
      cloud.reset(m).then(function () { er.textContent = ''; toast('أُرسل رابط تعيين كلمة المرور إلى ' + m); }, function () { er.textContent = 'تعذّر الإرسال — تأكد من البريد والاتصال بالإنترنت'; });
    };
  }
  function countUp() {
    if (document.querySelector('.splash')) { setTimeout(countUp, 250); return; }
    state.counted = true;
    Array.prototype.forEach.call(document.querySelectorAll('.stats3 [data-count]'), function (el) {
      var to = +el.getAttribute('data-count'), t0 = performance.now(), D = 900;
      if (!to) return;
      (function step(t) { var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(step); })(t0);
    });
  }
  function vTrash() {
    var L = trash.slice().sort(function (a, b) { return b.trashed - a.trashed; });
    var days = function (c) { return Math.max(0, TRASH_DAYS - Math.floor((Date.now() - c.trashed) / 864e5)); };
    return '<div class="screen no-nav">' + subHeader('سلة المهملات', L.length ? L.length + ' عنصر · تُحذف نهائياً بعد ' + TRASH_DAYS + ' يوماً' : 'فارغة') +
      '<div class="trash-list">' + (L.length ? L.map(function (c) {
        return '<div class="tcard"><button class="ti press" data-tview="' + esc(c.id) + '" aria-label="فتح الكتاب"><b>' + (isWS(c) ? '🛠 ' : '') + esc(c.name || 'بدون اسم') + '</b><small>' + esc(numParts(c.num)[0] ? numParts(c.num)[0] + '/م.ت.م' : '') + ' · ' + esc(c.cdate || c.date || '') + '</small>' +
          '<small class="tw">حُذفت ' + new Date(c.trashed).toLocaleDateString('ar-IQ-u-nu-latn') + (c.lastBy ? ' بواسطة ' + esc(userName(c.lastBy)) : '') + ' · تبقّى ' + days(c) + ' يوماً</small><small class="topen">اضغط لفتح الكتاب ‹</small></button>' +
          '<div class="ta"><button class="press t-res" data-restore="' + esc(c.id) + '">↺ استرجاع</button><button class="press t-del" data-purge="' + esc(c.id) + '">حذف نهائي</button></div></div>';
      }).join('') + '<button class="btn-danger press" data-act="empty-trash" style="margin:6px 0 0">إفراغ السلة نهائياً</button>' : '<div class="empty">' + MI.trash + ' السلة فارغة — الدورات المحذوفة تظهر هنا ويمكن استرجاعها خلال ' + TRASH_DAYS + ' يوماً</div>') + '</div></div>';
  }
  var MI = { clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>', edit: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>', doc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>', trash: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>', chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>', pen: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>' };
  /* عرض اسم المحرّر بدل حساب الدخول */
  var USER_NAMES = { 'zahrataliraq1232': 'م.م.تيسير سمير جاسم' };
  function userName(u) { u = String(u || ''); var k = u.toLowerCase().split('@')[0]; return /@gmail\.com$/i.test(u) && USER_NAMES[k] ? USER_NAMES[k] : u; }
  function courseMenu(id) {
    var c = courses.find(function (x) { return x.id === id; }); if (!c) return;
    haptic(15);
    var ws = isWS(c);
    openSheet('<div class="cmhead' + (ws ? ' ws' : '') + '"><i>' + kIcon(ws ? 'ws' : 'course', 24) + '</i><div><b>' + esc(c.name || 'بدون اسم') + '</b><small>' + (ws ? 'ورشة عمل' : 'دورة') + ' · ' + esc(c.cdate || c.date || '') + ' · ' + num(c.att) + ' مشاركاً</small></div></div><div class="cmenu">' +
      '<button class="press" data-m="sel"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 12l3 3 5-6"/></svg></i><span><b>تحديد عدة كتب</b><small>للنقل إلى السلة أو التصدير أو تغيير المحرر معاً</small></span>' + MI.chev + '</button>' +
      '<button class="press" data-m="edit"><i>' + MI.edit + '</i><span><b>تعديل البيانات</b><small>فتح الاستمارة وتعديل الحقول</small></span>' + MI.chev + '</button>' +
      ((c.hasImage || c.thumb) ? '<button class="press" data-m="img"><i>' + MI.doc + '</i><span><b>عرض صورة الكتاب</b><small>الكتاب الأصلي كما صُوّر</small></span>' + MI.chev + '</button>' : '') +
      '<button class="press danger" data-m="trash"><i>' + MI.trash + '</i><span><b>نقل إلى سلة المهملات</b><small>يمكن استرجاعه خلال ' + TRASH_DAYS + ' يوماً</small></span>' + MI.chev + '</button></div>', function (sh, close) {
      sh.querySelector('.cmenu').onclick = function (e) {
        var b = e.target.closest('button'); if (!b) return; close();
        if (b.dataset.m === 'sel') { if (state.screen !== 'archive') go('archive'); state.sel = {}; state.sel[id] = 1; document.body.classList.add('selmode'); haptic(15); render(); }
        else if (b.dataset.m === 'edit') openCourse(id);
        else if (b.dataset.m === 'img') viewImage(id);
        else askTrash(id);
      };
    });
  }
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* البطاقة تتمدد لتصبح صفحة الدورة */
  function expandFrom(el, cb) {
    var r = el.getBoundingClientRect(), c = el.cloneNode(true), bg = document.createElement('div');
    c.classList.add('flip-card'); c.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    bg.className = 'flip-bg'; document.body.appendChild(bg); document.body.appendChild(c);
    var D = 380, ease = 'cubic-bezier(.2,.8,.2,1)';
    bg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D, fill: 'forwards' });
    c.animate([{ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '18px', opacity: 1 }, { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px', opacity: .0 }], { duration: D, fill: 'forwards', easing: ease });
    setTimeout(function () { cb(); bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).onfinish = function () { bg.remove(); c.remove(); }; }, D - 40);
  }
  /* تموّج ذهبي من مكان اللمس */
  document.addEventListener('pointerdown', function (e) {
    if (RM) return; var el = e.target.closest('.press'); if (!el || el.closest('.cropper')) return;
    var r = el.getBoundingClientRect(); if (r.width < 24) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    var w = document.createElement('span'); w.className = 'rip-w'; var sp = document.createElement('span'); sp.className = 'rip';
    var sz = Math.max(r.width, r.height) * 2.2; sp.style.cssText = 'left:' + (e.clientX - r.left) + 'px;top:' + (e.clientY - r.top) + 'px;width:' + sz + 'px;height:' + sz + 'px';
    w.appendChild(sp); el.appendChild(w);
    sp.animate([{ transform: 'translate(-50%,-50%) scale(0)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = function () { w.remove(); };
  }, { passive: true, capture: true });
  function openCourse(id) { var c = courses.find(function (x) { return x.id === id; }); if (c) { state.attach = null; state.draft = JSON.parse(JSON.stringify(c)); state.editId = c.id; go('edit'); } }
  function askTrash(id, after) { var c = courses.find(function (x) { return x.id === id; }); if (!c) return; confirmBox('نقل «' + (c.name || 'الدورة') + '» إلى سلة المهملات؟ يمكن استرجاعها من الإعدادات خلال ' + TRASH_DAYS + ' يوماً.', 'نقل إلى السلة', function () { trashCourse(id); sfx.back(); if (after) after(); else render(); }); }
  function genderList(gk) {
    var P = (state.draft && state.draft.parts || []).filter(function (x) { return x.g === gk; });
    openSheet('<div class="bsh"><div><b>' + (gk === 'm' ? '♂ الذكور' : '♀ الإناث') + '</b><small>' + P.length + ' اسماً في هذه ' + kname(state.draft, 'الدورة', 'الورشة') + '</small></div></div><div class="glist">' +
      (P.length ? P.map(function (x, i) { return '<div class="gl-row ' + gk + '"><span>' + (i + 1) + '</span><b>' + esc(x.n) + '</b>' + (x.w ? '<small>' + esc(x.w) + '</small>' : '') + '</div>'; }).join('') : '<p class="note">لا توجد أسماء</p>') + '</div><button class="okb press">إغلاق</button>', function (sh, close) { sh.querySelector('.okb').onclick = close; });
  }
  function okFx() {
    var el = document.createElement('div'); el.className = 'okfx'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34"/><path d="M24 41l11 11 22-24"/></svg>';
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 1300);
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
    '- num: رقم الكتاب من حقل "العدد" أعلى الكتاب (غالباً بخط اليد وبالأرقام المشرقية بعد "م.ت.م/")، اكتب أرقامه فقط بالإنجليزية مثل 11972\n' +
    '- date: تاريخ الكتاب من حقل "التاريخ" أعلى الكتاب (غالباً بخط اليد بصيغة سنة/شهر/يوم) واكتبه بصيغة YYYY/M/D\n' +
    '- name: اسم الدورة التدريبية (عادة بين قوسين بعد "الموسومة بـ")\n' +
    '- cdate: تاريخ إقامة الدورة من متن الكتاب بصيغة YYYY/M/D\n' +
    '- dur: مدة الدورة كما وردت (مثل: ثلاثة أيام، أسبوع واحد)\n' +
    '- place: مكان إقامة الدورة كما ورد بعد كلمة "المقامة في"\n' +
    '- lecturers: قائمة أسماء المحاضرين مع ألقابهم العلمية كما وردت تحت "المحاضرون"\n' +
    '- attendees: عدد المشاركين كرقم، وهو آخر رقم تسلسل في عبارة قائمة المشاركين (تبدأ بالتسلسل 1 وتنتهي بالتسلسل N)\n' +
    '- category: أنسب تصنيف للدورة من هذه القائمة فقط: علمي، إنساني، تطبيقي، هندسي، زراعي، طبي، قانوني، إداري (قانوني للدورات القانونية والتشريعية، وإداري لدورات الإدارة والمخاطبات والموارد البشرية)\n' +
    '- doctype: نوع الكتاب: اكتب "ws" إن ورد في نصه «ورشة العمل» أو «ورشة عمل» أو «الورشة»، واكتب "course" إن ورد «الدورة التدريبية» أو «دورة تدريبية»، ونصاً فارغاً إن لم يتضح\n' +
    '- typist: الاسم الأول المختصر لمحرر الكتاب، وهو كلمة صغيرة مكتوبة أسفل يسار الكتاب فوق الخط الأخضر مباشرة (قد تكون بخط اليد أو مطبوعة، مثل: تيسير، سحر، همام). اكتبها كما هي، ونصاً فارغاً إن لم توجد\n' +
    '- uncertain: قائمة بأسماء المفاتيح السابقة التي لم تتأكد من قراءتها بدقة (مثلاً رقم أو تاريخ مكتوب بخط اليد، أو نص غير واضح أو مقطوع)، وقائمة فارغة إن كنت متأكداً من الجميع\n' +
    'إذا لم تجد حقلاً فاتركه نصاً فارغاً. أعد كائن JSON واحداً فقط بهذه المفاتيح دون أي شرح.';
  var PROMPT_LIST = 'هذه صورة صفحة فيها قائمة أسماء المشاركين في دورة أو ورشة تدريبية (قد تكون مطبوعة أو بخط اليد، وقد تكون جزءاً من كتاب أمر جامعي أو استمارة حضور). استخرج كل الأسماء بالترتيب، وحدّد جنس كل مشارك من اسمه الأول ولقبه: "m" للذكر و"f" للأنثى و"?" إن لم يمكن التحديد. أعد كائن JSON واحداً فقط بهذا الشكل دون أي شرح: {"participants":[{"name":"...","gender":"m"}]}';
  var curPrompt = null;
  var reading = null;
  function abortRead() { if (reading) { reading.abort(); reading = null; } laserStop(); }
  function parseJSON(text) { var m2 = String(text || '').match(/\{[\s\S]*\}/); if (!m2) throw new Error('لم تُفهم نتيجة القراءة'); return JSON.parse(m2[0]); }
  /* قراءة مركّزة لسطر العدد والتاريخ: نقصّ أعلى الكتاب ونكبّره ونطلب قراءة الأرقام المكتوبة بخط اليد رقماً رقماً */
  function headPrompt() {
    var y = new Date().getFullYear();
    return 'هذه صورة مقرّبة لأعلى كتاب رسمي عراقي (أمر جامعي) من مركز التعليم المستمر بجامعة الأنبار. في الجهة اليمنى تحت الترويسة العربية سطر مطبوع فيه «العدد / م.ت.م /» يليه رقم الكتاب، ثم كلمة «التاريخ» يليها تاريخ الكتاب. الرقم والتاريخ مكتوبان غالباً بخط اليد وبالأرقام العربية المشرقية (٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩)، والتاريخ بصيغة سنة/شهر/يوم مثل ٢٠٢٦/١١/٦، وقد يُكتب بالترتيب المعكوس يوم/شهر/سنة.\n' +
      'اقرأهما بدقة شديدة رقماً رقماً، وانتبه لتمييز الأرقام المتشابهة بخط اليد: ٧ مفتوحة للأعلى مثل V و٨ مفتوحة للأسفل مثل Λ، و٢ لها سنّ واحد و٣ لها سنّان، و٥ دائرة صغيرة و٠ نقطة، و٦ تشبه 7 المعكوسة، و٤ لها انحناءتان، و٩ لها رأس دائري. لا تخمّن من سياق آخر ولا تُكمل أرقاماً غير موجودة.\n' +
      'السنة غالباً ' + y + ' أو ' + (y - 1) + '، والشهر بين 1 و12، واليوم بين 1 و31.\n' +
      'أعد كائن JSON واحداً فقط بهذا الشكل: {"num_ar":"الرقم كما هو بالأرقام المشرقية","num":"الرقم نفسه بالأرقام الإنجليزية","date_ar":"التاريخ كما هو مكتوب","date":"YYYY/M/D","num_box":[ymin,xmin,ymax,xmax],"date_box":[ymin,xmin,ymax,xmax],"uncertain":[]} حيث num_box مستطيل يحيط برقم الكتاب المكتوب فقط، وdate_box مستطيل يبدأ من كلمة «التاريخ» المطبوعة ويمتد حتى نهاية السنة المكتوبة بكاملها (اليوم والشهر والسنة كاملة دون قطع أي رقم)، بإحداثيات من 0 إلى 1000 نسبةً إلى هذه الصورة بالترتيب [ymin,xmin,ymax,xmax]، وضع في uncertain كلمة "num" أو "date" إن لم تتأكد من أي رقم فيهما، واترك الحقل نصاً فارغاً إن لم تجده.';
  }
  function headRead(blob, cropped) {
    if (settings.provider !== 'gemini' || !settings.geminiKey) return Promise.resolve(null);
    return loadImg(blob).then(function (im) {
      var x0 = cropped ? 0.3 : 0.25, y0 = 0, y1 = cropped ? 0.3 : 0.4, sw = im.width * (1 - x0), sh = im.height * (y1 - y0), k = Math.min(2.2, 1800 / sw);
      var cv = document.createElement('canvas'); cv.width = Math.round(sw * k); cv.height = Math.round(sh * k);
      var cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.filter = 'contrast(1.25) grayscale(0.2)'; cx.drawImage(im, im.width * x0, im.height * y0, sw, sh, 0, 0, cv.width, cv.height);
      var data = cv.toDataURL('image/jpeg', 0.92).split(',')[1], ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 60000);
      var send = function (think) {
        return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(settings.geminiModel || DEFAULT_GEMINI) + ':generateContent', {
          method: 'POST', signal: ctrl.signal, headers: { 'content-type': 'application/json', 'x-goog-api-key': settings.geminiKey },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inline_data: { mime_type: 'image/jpeg', data: data } }, { text: headPrompt() }] }],
            generationConfig: Object.assign({ temperature: 0, responseMimeType: 'application/json' }, think ? { thinkingConfig: { thinkingLevel: 'low' } } : {}) })
        }).then(function (r) { return r.json().then(function (j) { if (!r.ok) { if (think && r.status === 400) return send(false); throw new Error('x'); } return j; }); });
      };
      return send(!noThink).then(function (j) {
        clearTimeout(timer);
        var parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
        var o = parseJSON(parts.map(function (x) { return x.text || ''; }).join(''));
        /* تحويل مستطيلَي العدد والتاريخ إلى نِسب من صورة الكتاب كاملة */
        var cv2 = function (b) {
          if (!Array.isArray(b) || b.length !== 4 || b.some(function (v) { return typeof v !== 'number' || v < 0 || v > 1000; }) || b[2] <= b[0] || b[3] <= b[1]) return null;
          var r4 = function (v) { return Math.round(v * 10000) / 10000; };
          return [r4(x0 + (1 - x0) * b[1] / 1000), r4(y0 + (y1 - y0) * b[0] / 1000), r4(x0 + (1 - x0) * b[3] / 1000), r4(y0 + (y1 - y0) * b[2] / 1000)];
        };
        if (o) o.hbox = { n: cv2(o.num_box), d: cv2(o.date_box) };
        return o;
      });
    }).catch(function () { return null; });
  }
  /* تصحيح التاريخ: ترتيب الأجزاء والتحقق من معقوليتها */
  function fixDate(t) {
    var p = digits(String(t || '')).match(/\d+/g); if (!p || p.length < 3) return { v: digits(String(t || '')), ok: false };
    var a = +p[0], b = +p[1], c = +p[2], y, m, d;
    if (a > 31) { y = a; m = b; d = c; } else if (c > 31) { y = c; m = b; d = a; } else return { v: p.join('/'), ok: false };
    if (y < 100) y += 2000;
    if (m > 12 && d <= 12) { var t2 = m; m = d; d = t2; }
    var Y = new Date().getFullYear(), ok = y >= Y - 3 && y <= Y + 1 && m >= 1 && m <= 12 && d >= 1 && d <= 31;
    return { v: y + '/' + m + '/' + d, ok: ok };
  }
  /* دمج القراءة المركّزة مع القراءة العامة */
  function mergeHead(r, h) {
    r = r || {}; var unc = Array.isArray(r.uncertain) ? r.uncertain.slice() : [];
    var gN = digits(String(r.num || '')).replace(/\D/g, ''), hN = h ? digits(String(h.num || h.num_ar || '')).replace(/\D/g, '') : '';
    if (hN) { if (gN && gN !== hN && unc.indexOf('num') < 0) unc.push('num'); r.num = hN; }
    var gD = fixDate(r.date), hD = h && (h.date || h.date_ar) ? fixDate(h.date || h.date_ar) : null;
    if (hD && hD.ok) { if (gD.ok && gD.v !== hD.v && unc.indexOf('date') < 0) unc.push('date'); r.date = hD.v; }
    else { r.date = gD.v; if (!gD.ok && r.date && unc.indexOf('date') < 0) unc.push('date'); }
    if (h && Array.isArray(h.uncertain)) h.uncertain.forEach(function (k) { if ((k === 'num' || k === 'date') && unc.indexOf(k) < 0) unc.push(k); });
    var cd = fixDate(r.cdate); if (r.cdate) r.cdate = cd.v;
    if (h && h.hbox && (h.hbox.n || h.hbox.d)) r.hbox = h.hbox;
    r.uncertain = unc; return r;
  }
  function aiRead(dataUrl) {
    if (settings.provider !== 'gemini') return claudeRead(dataUrl);
    var first = settings.geminiModel || DEFAULT_GEMINI;
    var models = [first, first, 'gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash'].filter(function (m, i, arr) { return i < 2 || arr.indexOf(m) === i; });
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
  var noThink = false;
  function geminiRead(dataUrl, modelName) {
    var ctrl = new AbortController(); reading = ctrl;
    var timer = setTimeout(function () { ctrl.abort(); }, 90000);
    var model = encodeURIComponent(modelName || settings.geminiModel || DEFAULT_GEMINI);
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
      method: 'POST', signal: ctrl.signal,
      headers: { 'content-type': 'application/json', 'x-goog-api-key': settings.geminiKey },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inline_data: { mime_type: 'image/jpeg', data: dataUrl.split(',')[1] } }, { text: curPrompt || PROMPT }] }],
        generationConfig: Object.assign({ temperature: 0, responseMimeType: 'application/json' }, noThink ? {} : { thinkingConfig: { thinkingLevel: 'minimal' } }) })
    }).then(function (r) {
      clearTimeout(timer);
      return r.json().then(function (j) {
        if (!r.ok) {
          var m = (j && j.error && j.error.message) || ('HTTP ' + r.status);
          if (r.status === 400 && /think/i.test(m) && !noThink) { noThink = true; return geminiRead(dataUrl, modelName); }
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
        { type: 'text', text: curPrompt || PROMPT }] }] })
    }).then(function (r) {
      clearTimeout(timer);
      return r.json().then(function (j) {
        if (!r.ok) { var m = (j && j.error && j.error.message) || ('HTTP ' + r.status); if (r.status === 401) m = 'مفتاح API غير صحيح'; throw new Error(m); }
        return parseJSON((j.content || []).map(function (b) { return b.text || ''; }).join(''));
      });
    }, function (e) { clearTimeout(timer); throw (e.name === 'AbortError' ? new Error('أُلغيت القراءة أو انتهت مهلتها') : new Error('تعذّر الاتصال بالإنترنت')); });
  }
  function partsFrom(r) {
    return (Array.isArray(r && r.participants) ? r.participants : []).map(function (x) {
      if (typeof x === 'string') return { n: x.trim(), g: '?' };
      var g = String(x.gender || x.g || '?').toLowerCase(); g = g[0] === 'm' || g === 'ذ' ? 'm' : g[0] === 'f' || g === 'أ' ? 'f' : '?';
      var nm = String(x.name || x.n || '').trim();
      return { n: nm, g: g === '?' ? guessGender(nm) : g };
    }).filter(function (x) { return x.n; });
  }
  function gCount(c) {
    var P = c.parts || [];
    if (P.length) return { m: P.filter(function (x) { return x.g === 'm'; }).length, f: P.filter(function (x) { return x.g === 'f'; }).length, u: P.filter(function (x) { return x.g === '?'; }).length };
    return { m: num(c.male), f: num(c.female), u: 0 };
  }
  function isWS(c) { return c && c.kind === 'ws'; }
  function kname(c, a, b) { return isWS(c) ? b : a; }
  function setKind(k) {
    if (!state.draft) return; readForm(); state.draft.kind = k;
    if (k === 'ws' && (!state.draft.dur || state.draft.dur === 'ثلاثة أيام')) state.draft.dur = 'يوم واحد';
    state.kind = k; settings.lastKind = k; saveSettings(); render();
  }
  function draftFrom(r, img) {
    var lect = Array.isArray(r.lecturers) ? r.lecturers.filter(Boolean).map(String) : String(r.lecturers || '').split(/\n|،|,/).map(function (s) { return s.trim(); }).filter(Boolean);
    var cat = CATS.indexOf(r.category) !== -1 ? r.category : '';
    var nn = numParts(r.num)[0];
    return { id: uid(), num: nn ? nn + '/م.ت.م' : digits(r.num || ''), date: digits(r.date || ''), name: r.name || '', cdate: digits(r.cdate || ''), dur: r.dur || '', place: r.place || '',
      lect: lect, lc: lect.length ? String(lect.length) : '', att: String(num(r.attendees) || partsFrom(r).length || ''), cat: cat, suggested: cat, by: edMatch(r.typist), bySug: edMatch(r.typist), fee: '', thumb: img ? img.thumb : '',
      kind: state.kind === 'ws' ? 'ws' : 'course', hbox: r.hbox || null, docType: /ws|ورش/i.test(String(r.doctype || '')) ? 'ws' : /course|دور/i.test(String(r.doctype || '')) ? 'course' : '', parts: partsFrom(r),
      doubt: (Array.isArray(r.uncertain) ? r.uncertain : []).map(function (k) { return { lecturers: 'lect', attendees: 'att', category: 'cat' }[k] || k; }).filter(function (k) { return ['num', 'date', 'name', 'cdate', 'dur', 'place', 'lect', 'att', 'cat'].indexOf(k) !== -1; }) };
  }
  /* ---------- قراءة رمز QR / الباركود ---------- */
  function loadImg(file) {
    return new Promise(function (res, rej) { var u = URL.createObjectURL(file), im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { rej(new Error('تعذّر فتح الصورة')); }; im.src = u; });
  }
  function pickQR(list) {
    /* في الكتاب رمزان: رمز قائمة المشاركين (يمين الصفحة) ورمز التذييل (أسفلها) — نختار رمز الأسماء */
    var uniq = []; list.forEach(function (c) { if (c && c.t && !uniq.some(function (u) { return u.t === c.t; })) uniq.push(c); });
    var score = function (c) { var t = c.t.trim(); return (sheetInfo(t) ? 100 : 0) + (namesFromText(t).length > 1 ? 60 : 0) + (c.y != null && c.y < 0.85 ? 10 : 0) - (c.y != null && c.y >= 0.85 ? 30 : 0); };
    uniq.sort(function (a, b) { return score(b) - score(a); });
    return uniq.length ? uniq[0].t : null;
  }
  function decodeQR(file) {
    return loadImg(file).then(function (im) {
      var W = im.width, H = im.height, found = [];
      var bd = window.BarcodeDetector ? new window.BarcodeDetector({ formats: ['qr_code'] }).detect(im).then(function (r) {
        (r || []).forEach(function (x) { var bb = x.boundingBox || {}; found.push({ t: x.rawValue, y: H ? (bb.y + bb.height / 2) / H : null }); });
      }, function () {}) : Promise.resolve();
      return bd.then(function () {
        if (found.some(function (c) { return sheetInfo(c.t) || namesFromText(c.t).length > 1; }) || !window.jsQR) return pickQR(found);
        var cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
        var scan = function (x0, y0, w0, h0, max) {
          var sc = Math.min(2.5, max / Math.max(w0, h0));
          cv.width = Math.round(w0 * sc); cv.height = Math.round(h0 * sc);
          cx.imageSmoothingEnabled = true; cx.drawImage(im, x0, y0, w0, h0, 0, 0, cv.width, cv.height);
          var r = window.jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, { inversionAttempts: 'attemptBoth' });
          if (r && r.data) { var cy = r.location ? (y0 + (r.location.topLeftCorner.y + r.location.bottomLeftCorner.y) / 2 / sc) / H : (y0 + h0 / 2) / H; found.push({ t: r.data, y: cy }); return r.data; }
          return null;
        };
        var good = function () { return found.some(function (c) { return sheetInfo(c.t) || namesFromText(c.t).length > 1; }); };
        /* 1) الصفحة دون التذييل  2) النصف الأيمن من وسط الصفحة  3) مربعات متداخلة  4) الصفحة كاملة */
        var regions = [[0, 0, W, H * 0.84, 1800], [W * 0.45, H * 0.3, W * 0.55, H * 0.55, 1400]];
        for (var gy = 0; gy < 3; gy++) for (var gx = 0; gx < 2; gx++) regions.push([gx * W * 0.45, gy * H * 0.28, W * 0.55, H * 0.44, 1400]);
        regions.push([0, 0, W, H, 2000]);
        for (var k = 0; k < regions.length && !good(); k++) scan.apply(null, regions[k]);
        return pickQR(found);
      });
    });
  }
  function namesFromText(t) {
    t = String(t || '').trim();
    try { var j = JSON.parse(t); var arr = Array.isArray(j) ? j : (j.participants || j.names || j.attendees || []); if (Array.isArray(arr) && arr.length) return arr.map(function (x) { return typeof x === 'string' ? x : (x.name || x.n || x['الاسم'] || ''); }).map(String).filter(Boolean); } catch (e) {}
    return t.split(/\r?\n|;|؛|\|/).map(function (x) { return x.replace(/^[\s\d٠-٩\-\.\)\(ـ:]+/, '').replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x.length >= 3 && /[\u0600-\u06FF]/.test(x); });
  }
  /* جدول Google Sheets المرتبط برمز QR */
  function sheetInfo(url) {
    var m = String(url).match(/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/) || String(url).match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?[^#]*id=)([\w-]+)/); if (!m) return null;
    var g = String(url).match(/[#&?]gid=(\d+)/);
    return { id: m[1], gid: g ? g[1] : '' };
  }
  function parseCSV(t) {
    var rows = [], row = [], cur = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
      else if (ch === '"') q = true;
      else if (ch === ',') { row.push(cur); cur = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += ch;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows.map(function (r) { return r.map(function (x) { return x.trim(); }); });
  }
  function httpGet(url, binary) {
    var P = window.Capacitor && window.Capacitor.Plugins;
    if (P && P.CapacitorHttp && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      return P.CapacitorHttp.get({ url: url, responseType: binary ? 'arraybuffer' : 'text' }).then(function (r) {
        if (r.status >= 400) throw new Error('HTTP ' + r.status);
        if (!binary) return typeof r.data === 'string' ? r.data : JSON.stringify(r.data);
        var b = atob(String(r.data)), a = new Uint8Array(b.length); for (var k = 0; k < b.length; k++) a[k] = b.charCodeAt(k); return a;
      });
    }
    return fetch(url, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return binary ? r.arrayBuffer().then(function (x) { return new Uint8Array(x); }) : r.text(); });
  }
  function xlsxToCSV(bytes) {
    if (!window.XLSX || !bytes || bytes[0] !== 0x50 || bytes[1] !== 0x4B) throw new Error('not xlsx');
    var wb = XLSX.read(bytes, { type: 'array' }), best = '', bn = -1;
    wb.SheetNames.forEach(function (n) { var csv = XLSX.utils.sheet_to_csv(wb.Sheets[n]); var c = (csv.match(/[؀-ۿ]{2,}\s+[؀-ۿ]{2,}/g) || []).length; if (c > bn) { bn = c; best = csv; } });
    return best;
  }
  function fetchSheet(info) {
    var base = 'https://docs.google.com/spreadsheets/d/' + info.id, gid = info.gid ? '&gid=' + info.gid : '';
    var tries = [
      function () { return httpGet(base + '/gviz/tq?tqx=out:csv&headers=0' + gid, false); },
      function () { return httpGet(base + '/export?format=csv' + gid, false); },
      function () { return httpGet(base + '/export?format=xlsx', true).then(xlsxToCSV); },
      function () { return httpGet('https://drive.google.com/uc?export=download&id=' + info.id, true).then(xlsxToCSV); },
      function () { return httpGet('https://drive.usercontent.google.com/download?export=download&id=' + info.id, true).then(xlsxToCSV); }
    ];
    var i = 0, diag = [];
    var next = function () {
      if (i >= tries.length) { var er = new Error('تعذّر فتح جدول الأسماء'); er.diag = diag.join(' | '); return Promise.reject(er); }
      var k = i;
      return tries[i++]().then(function (t) { if (!t) throw new Error('فارغ'); if (/^\s*</.test(t)) throw new Error('HTML'); if (!/[\u0600-\u06FF]/.test(t)) throw new Error('بلا أسماء'); return t; }).catch(function (e) { diag.push((k + 1) + ':' + ((e && e.message) || 'CORS')); return next(); });
    };
    return next().then(namesFromCSV);
  }
  function namesFromCSV(t) {
    {
      var rows = parseCSV(t).filter(function (r) { return r.some(Boolean); });
      var hi = rows.findIndex(function (r) { return r.some(function (c) { return /^(ال)?اسم|الاسم الثلاثي|اسم المشارك|الاسم الكامل/.test(c); }); });
      var head = hi >= 0 ? rows[hi] : [];
      var col = function (re) { return head.findIndex(function (c) { return re.test(c); }); };
      var nc = col(/اسم/), wc = col(/مكان العمل|الجهة|القسم|الكلية|الدائرة/), gc = col(/الجنس|النوع/), rc = col(/التقدير|النتيجة/);
      var body = hi >= 0 ? rows.slice(hi + 1) : rows;
      if (nc < 0) { var best = 0, bc = -1; (body[0] || []).forEach(function (_, k) { var n = body.filter(function (r) { return /[\u0600-\u06FF]{2,}\s+[\u0600-\u06FF]{2,}/.test(r[k] || ''); }).length; if (n > best) { best = n; bc = k; } }); nc = bc; }
      if (nc < 0) return { list: [], title: '' };
      var list = body.map(function (r) {
        var n = (r[nc] || '').replace(/\s+/g, ' ').trim(); if (!n || !/[\u0600-\u06FF]/.test(n) || /^(ال)?اسم$/.test(n)) return null;
        var g = gc >= 0 ? (/ذكر|male/i.test(r[gc]) ? 'm' : /أنثى|انثى|female/i.test(r[gc]) ? 'f' : '?') : '?';
        return { n: n, g: g, w: wc >= 0 ? r[wc] || '' : '', r: rc >= 0 ? r[rc] || '' : '' };
      }).filter(Boolean);
      return { list: list, title: hi > 0 ? rows[0].filter(Boolean).join(' ') : '' };
    }
  }
  /* ---------- مؤشر التقدم الدائري ---------- */
  function zikrHTML() {
    return '<div class="zk2" role="img" aria-label="أستغفر الله · سبحان الله · الحمد لله"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l10 10-10 10L2 12z" fill="none" stroke="#E9C766" stroke-width="1.6"/><path d="M12 8l4 4-4 4-4-4z" fill="#9DB4FF"/></svg>' +
      '<span class="zw"><b>أستغفرُ الله</b><b>سبحانَ الله</b><b>الحمدُ لله</b></span></div>';
  }
  var PG = (function () {
    var el = null, cur = 0, cap = 0, tgt = 0, fin = false, timer = null, stepI = 0, openedAt = 0, slowT = null, C1 = 2 * Math.PI * 86, C2 = 2 * Math.PI * 80;
    var STEPS = ['رمز QR', 'الجدول', 'التصنيف', 'الحفظ'];
    function draw() {
      if (!el) return;
      el.querySelector('.a1').setAttribute('stroke-dasharray', (C1 * cur / 100) + ' ' + C1);
      el.querySelector('.a2').setAttribute('stroke-dasharray', (C2 * cur / 100) + ' ' + C2);
      el.querySelector('.pnum').textContent = Math.round(cur);
      el.querySelector('.ring').setAttribute('aria-valuenow', Math.round(cur));
      el.querySelector('.psteps').innerHTML = STEPS.map(function (x, i) { return '<span class="' + (i < stepI ? 'done' : i === stepI ? 'on' : '') + '">' + (i < stepI ? '✓ ' : '') + x + '</span>'; }).join('');
    }
    var api = {
      cancelled: false,
      begin: function () { api.cancelled = false; return api.open(); },
      cancel: function () { api.cancelled = true; try { abortRead(); } catch (e) {} api.close(); sfx.back(); toast('أُلغي الاستدعاء — يمكنك المحاولة مرة أخرى'); },
      open: function () {
        if (el || api.cancelled) return api;
        cur = 0; cap = 0; tgt = 0; fin = false; stepI = 0; openedAt = Date.now();
        el = document.createElement('div'); el.className = 'pov'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'جارٍ استدعاء الأسماء');
        el.innerHTML = '<div class="pcard">' + zikrHTML() + '<div class="ring" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="pgG" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#6A4FE0"/><stop offset=".55" stop-color="#6E8FE8"/><stop offset="1" stop-color="#6FE7DD"/></linearGradient></defs>' +
          '<circle cx="100" cy="100" r="86" fill="none" stroke="#202A3B" stroke-width="20"/><circle class="a1" cx="100" cy="100" r="86" fill="none" stroke="url(#pgG)" stroke-width="20" stroke-dasharray="0 540"/><circle class="a2" cx="100" cy="100" r="80" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="5" stroke-dasharray="0 540"/></svg>' +
          '<div class="disc"></div><div class="pn2"><b><span class="pnum">0</span><sup>%</sup></b><i></i></div></div><div class="pstage"></div><div class="psub"></div><div class="psteps"></div>' +
          '<button class="pclose press" aria-label="إلغاء الاستدعاء"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="pslow">الاتصال بطيء؟ يمكنك الإلغاء بالضغط على ✕ والمحاولة لاحقاً</div></div>';
        document.body.appendChild(el); draw();
        el.querySelector('.pclose').onclick = function () { api.cancel(); };
        slowT = setTimeout(function () { if (el) el.classList.add('slow'); }, 15000);
        /* عدّاد انسيابي: يتقدّم رقماً رقماً نحو الهدف دون قفزات، ثم يزحف ببطء أثناء الانتظار */
        timer = setInterval(function () {
          if (cur < tgt) { cur = Math.min(tgt, cur + Math.min(fin ? 2.2 : 0.9, Math.max(0.35, (tgt - cur) * 0.08))); draw(); }
          else if (cur < cap) { cur = Math.min(cap, cur + Math.max(0.06, (cap - cur) * 0.025)); draw(); }
        }, 45);
        return api;
      },
      on: function () { return !!el; },
      stage: function (i, title, sub) { if (!el) api.open(); if (!el) return api; stepI = i; el.querySelector('.pstage').textContent = title; el.querySelector('.psub').textContent = sub || ''; draw(); return api; },
      sub: function (t) { if (el) el.querySelector('.psub').textContent = t; return api; },
      to: function (v) { tgt = Math.max(tgt, v); cap = Math.max(cap, v); return api; },
      creep: function (v) { cap = Math.max(cap, v); return api; },
      done: function (sub) {
        if (!el) return Promise.resolve();
        stepI = 4; fin = true; tgt = cap = 100; el.querySelector('.pstage').textContent = 'اكتمل الاستدعاء ✓'; el.querySelector('.psub').textContent = sub || ''; draw(); sfx.ok();
        /* ننتظر حتى تكتمل الأذكار الثلاثة إن كان الاستدعاء سريعاً */
        var wait = Math.max(1200 + (100 - cur) * 22, 9300 - (Date.now() - openedAt));
        return new Promise(function (r) { setTimeout(function () { api.close(); r(); }, wait); });
      },
      close: function () { if (timer) clearInterval(timer); timer = null; clearTimeout(slowT); if (el) { var e = el; e.classList.add('out'); setTimeout(function () { e.remove(); }, 250); } el = null; }
    };
    return api;
  })();
  function classifyWithProgress(list, from, to) {
    /* يمرّ على الأسماء اسماً اسماً ويحدّث العدّاد */
    var i = 0, N = list.length;
    return new Promise(function (res) {
      (function step() {
        var end = Math.min(N, i + Math.max(1, Math.ceil(N / 25)));
        for (; i < end; i++) { var x = list[i]; if (x.g !== 'm' && x.g !== 'f') x.g = guessGender(x.n); }
        PG.to(from + (to - from) * (i / (N || 1))).sub(i + ' من ' + N + ' اسماً');
        if (i < N) setTimeout(step, 28); else res();
      })();
    });
  }
  function finishNames(d, added) {
    var g = gCount(d);
    return PG.done((d.parts || []).length + ' اسماً · ' + g.m + ' ذكور · ' + g.f + ' إناث').then(function () { return added; });
  }
  function importSheet(url, gsErr) {
    var info = sheetInfo(url); if (!info) return Promise.reject(new Error('رابط غير مدعوم'));
    state.draft.sheet = url;
    PG.begin().to(15).stage(1, 'جارٍ جلب جدول الأسماء…', 'من Google Sheets').creep(50);
    return fetchSheet(info).then(mergeList, function (e1) {
      PG.sub('عبر Gemini').creep(54);
      return linkPdfNames(url).then(function (r) { return r; }, function () { return geminiSheet(url, info); }).then(mergeList, function (e2) {
        PG.close();
        noAccess((gsErr ? 'U:' + gsErr + ' | ' : '') + (e1 && e1.diag || '') + ' | G:' + ((e2 && e2.message) || ''));
        return Promise.reject(new Error(''));
      });
    });
  }
  function geminiSheet(url, info) {
    if (settings.provider !== 'gemini' || !settings.geminiKey) return Promise.reject(new Error('بلا مفتاح'));
    var exp = 'https://docs.google.com/spreadsheets/d/' + info.id + '/export?format=csv' + (info.gid ? '&gid=' + info.gid : '');
    var model = encodeURIComponent(settings.geminiModel || DEFAULT_GEMINI);
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': settings.geminiKey },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'افتح هذا الرابط لجدول أسماء المشاركين في دورة تدريبية واقرأ كل الصفوف:\n' + exp + '\n(أو الرابط الأصلي: ' + url + ')\nاستخرج كل اسم من عمود الاسم بالترتيب (دون العنوان ورؤوس الأعمدة)، ومكان العمل إن وُجد، وحدّد الجنس من الاسم الأول: "m" للذكر و"f" للأنثى و"?" إن لم يمكن التحديد. أعد JSON فقط دون أي شرح بالشكل: {"participants":[{"name":"...","gender":"m","work":"..."}]}' }] }],
        tools: [{ url_context: {} }], generationConfig: { temperature: 0 } })
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j.error && j.error.message) || ('HTTP ' + r.status)); return j; }); }).then(function (j) {
      var parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
      var r = parseJSON(parts.map(function (x) { return x.text || ''; }).join(''));
      var raw = Array.isArray(r.participants) ? r.participants : [];
      var list = partsFrom(r).map(function (x, i) { var o = raw[i] || {}; return { n: x.n, g: x.g, w: String(o.work || o.w || '').trim(), r: '' }; });
      if (!list.length) throw new Error('لم يُرجع أسماء');
      return { list: list, title: '' };
    });
  }
  /* ---------- أسماء المشاركين من ملف PDF ---------- */
  var NAMES_ASK = 'استخرج كل اسم من قائمة أسماء المشاركين بالترتيب (دون العناوين ورؤوس الأعمدة وأسماء الموقّعين)، ومكان العمل إن وُجد، وحدّد الجنس من الاسم الأول: "m" للذكر و"f" للأنثى و"?" إن لم يمكن التحديد. أعد JSON فقط دون أي شرح بالشكل: {"participants":[{"name":"...","gender":"m","work":"..."}]}';
  function isPDF(u) { return u && u[0] === 0x25 && u[1] === 0x50 && u[2] === 0x44 && u[3] === 0x46; }
  function bytesB64(u) { var bin = '', CH = 0x8000; for (var i = 0; i < u.length; i += CH) bin += String.fromCharCode.apply(null, u.subarray(i, i + CH)); return btoa(bin); }
  function namesFromAI(r) {
    var raw = Array.isArray(r.participants) ? r.participants : [];
    var list = partsFrom(r).map(function (x, i) { var o = raw[i] || {}; return { n: x.n, g: x.g, w: String(o.work || o.w || '').trim(), r: '' }; });
    if (!list.length) throw new Error('لم يُعثر على أسماء في الملف');
    return { list: list, title: '' };
  }
  function geminiNames(parts, tools) {
    var first = settings.geminiModel || DEFAULT_GEMINI;
    var models = [first, first, 'gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash'].filter(function (m, i, arr) { return i < 2 || arr.indexOf(m) === i; });
    var body = { contents: [{ role: 'user', parts: parts }], generationConfig: { temperature: 0 } };
    if (tools) body.tools = tools; else body.generationConfig.responseMimeType = 'application/json';
    var tries = 0;
    var call = function () {
      return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(models[Math.min(tries, models.length - 1)]) + ':generateContent', {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': settings.geminiKey }, body: JSON.stringify(body)
      }).then(function (r) { return r.json().then(function (j) { if (!r.ok) { var er = new Error((j.error && j.error.message) || ('HTTP ' + r.status)); er.busy = r.status === 503 || r.status === 429 || r.status === 500; throw er; } return j; }); })
        .catch(function (e) {
          /* ضغط مؤقت على Gemini: نعيد المحاولة تلقائياً */
          if (e && e.busy && tries < models.length - 1) { tries++; if (PG.on()) PG.sub('الخدمة مزدحمة — إعادة المحاولة ' + tries + ' من ' + (models.length - 1) + '…'); return new Promise(function (r) { setTimeout(r, 2500 * tries); }).then(call); }
          throw e;
        });
    };
    return call().then(function (j) {
      var ps = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
      return namesFromAI(parseJSON(ps.map(function (x) { return x.text || ''; }).join('')));
    });
  }
  function pdfNames(u) {
    var b64 = bytesB64(u), ask = 'هذا ملف PDF فيه قائمة بأسماء المشاركين في دورة تدريبية (قد يكون نصاً أو صوراً ممسوحة). ' + NAMES_ASK;
    if (settings.provider === 'gemini' && settings.geminiKey) return geminiNames([{ inline_data: { mime_type: 'application/pdf', data: b64 } }, { text: ask }]);
    if (settings.apiKey) {
      return fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': settings.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: settings.model || DEFAULT_MODEL, max_tokens: 8000, messages: [{ role: 'user', content: [{ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: b64 } }, { type: 'text', text: ask }] }] })
      }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j.error && j.error.message) || ('HTTP ' + r.status)); return namesFromAI(parseJSON((j.content || []).map(function (x) { return x.text || ''; }).join(''))); }); });
    }
    return Promise.reject(new Error('قراءة ملفات PDF تحتاج مفتاح الذكاء الاصطناعي — اضبطه من الإعدادات'));
  }
  /* تنزيل ملف الرابط (Drive أو رابط مباشر)، فإن كان PDF تُقرأ أسماؤه */
  function linkPdfNames(url) {
    var info = sheetInfo(url), urls = info ? ['https://drive.google.com/uc?export=download&id=' + info.id, 'https://drive.usercontent.google.com/download?export=download&id=' + info.id] : [url];
    var i = 0;
    var next = function () {
      if (i >= urls.length) return Promise.reject(new Error('ليس PDF'));
      var got = false; return httpGet(urls[i++], true).then(function (u) { if (!isPDF(u)) throw new Error('ليس PDF'); got = true; PG.stage(1, 'جارٍ قراءة الأسماء من ملف PDF…', 'بالذكاء الاصطناعي').creep(52); return pdfNames(u); }).catch(function (e) { if (got) throw e; return next(); });
    };
    return next().catch(function (e) {
      if (!(settings.provider === 'gemini' && settings.geminiKey)) throw e;
      /* في المتصفح قد يُمنع التنزيل المباشر — يقرأ Gemini الرابط بنفسه */
      var direct = info ? 'https://drive.google.com/uc?export=download&id=' + info.id : url;
      return geminiNames([{ text: 'افتح هذا الرابط (ملف PDF أو جدول فيه أسماء المشاركين في دورة تدريبية):\n' + direct + '\n(أو الرابط الأصلي: ' + url + ')\n' + NAMES_ASK }], [{ url_context: {} }]);
    });
  }
  /* خدمة Google Apps Script بحساب الجامعة: تفتح المستندات الخاصة وتعيد محتواها */
  function b64Bytes(b) { var bin = atob(String(b).replace(/[^A-Za-z0-9+\/=]/g, '')), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  /* فك ملف ZIP (docx) داخل التطبيق واستخراج ملف واحد منه */
  function zipEntry(u, want) {
    var dv = new DataView(u.buffer, u.byteOffset, u.byteLength), e = -1;
    for (var i = u.length - 22; i >= Math.max(0, u.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) return Promise.reject(new Error('ملف Word تالف'));
    var n = dv.getUint16(e + 10, true), off = dv.getUint32(e + 16, true);
    for (var k = 0; k < n; k++) {
      if (dv.getUint32(off, true) !== 0x02014b50) break;
      var meth = dv.getUint16(off + 10, true), csz = dv.getUint32(off + 20, true), nl = dv.getUint16(off + 28, true), xl = dv.getUint16(off + 30, true), cl = dv.getUint16(off + 32, true), lo = dv.getUint32(off + 42, true);
      var name = new TextDecoder().decode(u.subarray(off + 46, off + 46 + nl)).replace(/\\/g, '/');
      if (typeof want === 'function' ? want(name) : name === want) {
        var st = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), raw = u.subarray(st, st + csz);
        if (meth === 0) return Promise.resolve(new TextDecoder().decode(raw));
        if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('المتصفح لا يدعم فك ملفات Word'));
        return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
      }
      off += 46 + nl + xl + cl;
    }
    return Promise.reject(new Error('ليس ملف Word'));
  }
  /* استخراج نص أي ملف مستند: Word الحديث (docx) أو القديم (doc) أو RTF أو HTML أو نص */
  function anyDocText(u, mt) {
    var head = String.fromCharCode.apply(null, u.subarray(0, 8));
    if (u[0] === 0x50 && u[1] === 0x4B) return docxText(u);
    if (u[0] === 0xD0 && u[1] === 0xCF && u[2] === 0x11 && u[3] === 0xE0) return Promise.resolve(docBinText(u));
    if (/^\{\\rtf/.test(head)) return Promise.resolve(rtfText(u));
    var t = '';
    try { t = new TextDecoder('utf-8', { fatal: true }).decode(u); } catch (e) { try { t = new TextDecoder('windows-1256').decode(u); } catch (e2) { t = ''; } }
    if (/<html|<table|<body|<div|<p[\s>]/i.test(t.slice(0, 5000))) t = t.replace(/<\/(td|th)>/gi, '\t').replace(/<\/tr>|<br\s*\/?>|<\/p>|<\/div>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    if (!/[\u0600-\u06FF]{2}/.test(t)) return Promise.reject(new Error('صيغة الملف غير مدعومة' + (mt ? ' (' + mt + ')' : '')));
    return Promise.resolve(t);
  }
  /* Word القديم (.doc): النص العربي مخزّن بترميز UTF-16 — نلتقط مقاطعه المقروءة */
  function docBinText(u) {
    var best = '', bestN = 0;
    [0, 1].forEach(function (al) {
      var out = [], run = '', n = 0;
      for (var i = al; i + 1 < u.length; i += 2) {
        var c = u[i] | (u[i + 1] << 8), ok = (c >= 0x0600 && c <= 0x06FF) || (c >= 0x20 && c < 0x7F) || c === 0x07 || c === 0x0D || c === 0x0B || c === 0xA0 || (c >= 0x2000 && c <= 0x206F) || (c >= 0xFB50 && c <= 0xFEFF && c !== 0xFEFF);
        if (ok) { run += String.fromCharCode(c); if (c >= 0x0600 && c <= 0x06FF) n++; }
        else { if (run.length >= 3 && /[\u0600-\u06FF]/.test(run)) out.push(run); run = ''; }
      }
      if (run.length >= 3 && /[\u0600-\u06FF]/.test(run)) out.push(run);
      if (n > bestN) { bestN = n; best = out.join('\n'); }
    });
    if (!bestN) throw new Error('تعذّرت قراءة ملف Word القديم');
    return best.replace(/\x07\x07/g, '\n').replace(/\x07/g, '\t').replace(/[\r\x0B]/g, '\n').replace(/\u00A0/g, ' ');
  }
  /* ملفات RTF: فك الرموز العربية \uNNNN و \'hh وتحويل الجداول إلى أعمدة */
  function rtfText(u) {
    var str = ''; for (var i = 0; i < u.length; i += 0x8000) str += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    var dec1256 = null; try { dec1256 = new TextDecoder('windows-1256'); } catch (e) {}
    var skipDepth = -1, depth = 0, uc = 1, bytes = [], out = '', pend = 0;
    var flush = function () { if (bytes.length) { out += dec1256 ? dec1256.decode(new Uint8Array(bytes)) : String.fromCharCode.apply(null, bytes); bytes = []; } };
    var SKIP = /^(fonttbl|colortbl|stylesheet|info|pict|header|footer|headerl|headerr|footerl|footerr|listtable|listoverridetable|rsidtbl|generator|xmlnstbl|themedata|colorschememapping|latentstyles|datastore|object|fldinst)$/;
    for (var k = 0; k < str.length; k++) {
      var ch = str[k];
      if (ch === '{') { depth++; continue; }
      if (ch === '}') { if (skipDepth === depth) skipDepth = -1; depth--; continue; }
      if (skipDepth >= 0) { continue; }
      if (ch === '\\') {
        var nx = str[k + 1];
        if (nx === "'") { var hx = str.substr(k + 2, 2); k += 3; if (pend > 0) { pend--; continue; } bytes.push(parseInt(hx, 16) || 32); continue; }
        if (nx === '*') { skipDepth = depth; k++; continue; }
        if (nx === '\\' || nx === '{' || nx === '}') { flush(); out += nx; k++; continue; }
        var m = /^([a-zA-Z]+)(-?\d+)? ?/.exec(str.substr(k + 1, 40));
        if (!m) { k++; continue; }
        k += m[0].length; var w = m[1], arg = m[2];
        if (SKIP.test(w)) { skipDepth = depth; continue; }
        flush();
        if (w === 'u') { var cc = +arg; if (cc < 0) cc += 65536; out += String.fromCharCode(cc); pend = uc; continue; }
        if (w === 'uc') { uc = +arg || 1; continue; }
        if (w === 'cell') out += '\t'; else if (w === 'row' || w === 'par' || w === 'line' || w === 'sect') out += '\n'; else if (w === 'tab') out += ' ';
        continue;
      }
      if (ch === '\r' || ch === '\n') continue;
      if (pend > 0) { pend--; continue; }
      flush(); out += ch;
    }
    flush();
    return out.replace(/\t\n/g, '\n');
  }
  function docxText(u) {
    var odt = false;
    return zipEntry(u, function (n) { return /^\/?word\/document\d*\.xml$/i.test(n); }).catch(function () {
      return zipEntry(u, function (n) { return /(^|\/)document\d*\.xml$/i.test(n) && !/glossary|rels/i.test(n); });
    }).catch(function () { odt = true; return zipEntry(u, 'content.xml'); }).then(function (x) {
      if (odt) return x.replace(/<table:table-cell[\s\S]*?<\/table:table-cell>/g, function (c) { return c.replace(/<\/text:p>/g, ' ').replace(/<[^>]+>/g, '').trim() + '\t'; })
        .replace(/<\/table:table-row>|<\/text:p>|<\/text:h>/g, '\n').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/\t\n/g, '\n');
      return x.replace(/<w:tc[\s>][\s\S]*?<\/w:tc>/g, function (c) { return c.replace(/<\/w:p>/g, ' ').replace(/<[^>]+>/g, '').trim() + '\t'; }).replace(/<\/w:tr>|<\/w:p>/g, '\n').replace(/<w:tab\/>/g, ' ').replace(/<[^>]+>/g, '')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/\t\n/g, '\n');
    });
  }
  /* قراءة جدول نصي (أعمدة مفصولة بـ Tab): عمود «الاسم» وعمود مكان العمل */
  function tableNames(t) {
    var rows = String(t || '').split(/\r?\n/).map(function (r) { return r.split('\t').map(function (c) { return c.replace(/\s+/g, ' ').trim(); }); }).filter(function (r) { return r.length > 1; });
    var hi = -1, nc = -1, wc = -1;
    for (var i = 0; i < rows.length && hi < 0; i++) rows[i].forEach(function (c, k) { if (nc < 0 && /^(ال)?اسم|الاسم/.test(c) && c.length < 25) { hi = i; nc = k; } });
    if (hi < 0) return [];
    rows[hi].forEach(function (c, k) { if (k !== nc && wc < 0 && /مكان|العمل|الجهة|الكلية|الدائرة|القسم|التشكيل/.test(c)) wc = k; });
    var out = [], seen = {};
    rows.slice(hi + 1).forEach(function (r) {
      var n = (r[nc] || '').replace(/^[\d٠-٩\-\.\)\(ـ:\s]+/, '').trim();
      if (n.length < 3 || !/[\u0600-\u06FF]/.test(n) || /^(ال)?اسم/.test(n) || seen[n]) return;
      seen[n] = 1; out.push({ n: n, g: guessGender(n.replace(/^(أ\.?د|ا\.?د|أ\.?م\.?د|ا\.?م\.?د|م\.?د|م\.?م|د|م)\.?\s+/, '')), w: wc >= 0 ? (r[wc] || '') : '', r: '' });
    });
    return out;
  }
  function gsOn() { return !!(settings.gsUrl && settings.gsKey); }
  function gsNames(url) {
    var ctrl = new AbortController(), tm = setTimeout(function () { ctrl.abort(); }, 45000);
    return fetch(settings.gsUrl + (settings.gsUrl.indexOf('?') < 0 ? '?' : '&') + 'key=' + encodeURIComponent(settings.gsKey) + '&url=' + encodeURIComponent(url), { signal: ctrl.signal, redirect: 'follow' })
      .then(function (r) { return r.json(); }).then(function (j) {
        clearTimeout(tm);
        if (!j || !j.ok) throw new Error(j && j.error === 'unauthorized' ? 'المفتاح السري لخدمة Google غير صحيح' : 'تعذّر فتح الملف بحساب الجامعة' + (j && j.error ? ' (' + j.error + ')' : ''));
        PG.stage(1, 'جارٍ استخراج الأسماء…', 'من ملف Google بحساب الجامعة').creep(70);
        var ai = settings.provider === 'gemini' && settings.geminiKey;
        if (j.type === 'text' && /^PK/.test(String(j.text || ''))) throw new Error('الملف بصيغة Word/Excel — يلزم تحديث كود خدمة الجامعة (الإصدار 2)');
        if (j.type === 'file') {
          var mt = String(j.mime || ''), u8 = b64Bytes(j.data || '');
          if (/pdf/.test(mt) || isPDF(u8)) j = { type: 'pdf', data: j.data };
          else if (/^image\//.test(mt)) { if (!ai) throw new Error('قراءة الصور تحتاج مفتاح Gemini'); return geminiNames([{ inline_data: { mime_type: mt, data: j.data } }, { text: 'هذه صورة فيها قائمة بأسماء المشاركين. ' + NAMES_ASK }]); }
          else if (/sheet|excel/.test(mt)) j = { type: 'text', text: xlsxToCSV(u8) };
          else return anyDocText(u8, mt).then(function (t) { return textNames(t); });
        }
        function textNames(t) {
          t = String(t || '');
          var local = function () {
            var L = tableNames(t);
            if (!L.length) L = namesFromText(t).map(function (n) { return { n: n, g: guessGender(n), w: '', r: '' }; });
            return { list: L, title: '' };
          };
          if (ai) return geminiNames([{ text: 'هذا نص ملف فيه قائمة بأسماء المشاركين في دورة تدريبية أو ورشة:\n' + t.slice(0, 60000) + '\n' + NAMES_ASK }]).catch(function (e) {
            /* إن تعذّر Gemini نقرأ الجدول محلياً دون ذكاء اصطناعي */
            var r = local(); if (r.list.length) return r; throw e;
          });
          return local();
        }
        if (j.type === 'pdf') { if (!ai) throw new Error('قراءة PDF تحتاج مفتاح Gemini'); return geminiNames([{ inline_data: { mime_type: 'application/pdf', data: j.data } }, { text: 'هذا ملف PDF فيه قائمة بأسماء المشاركين. ' + NAMES_ASK }]); }
        return textNames(j.text);
      }, function (e) { clearTimeout(tm); throw e; });
  }
  function importLink(url) {
    url = String(url).trim();
    if (gsOn() && /docs\.google\.com|drive\.google\.com/.test(url)) {
      state.draft.sheet = url;
      PG.begin().to(15).stage(1, 'جارٍ فتح ملف الأسماء بحساب الجامعة…', 'Google Docs / Drive').creep(50);
      return gsNames(url).then(function (L) { if (!L || !L.list || !L.list.length) throw new Error('لم يُعثر على أسماء في الملف'); return mergeList(L); }).catch(function (e) {
        if (sheetInfo(url)) return importSheet(url, e && e.message);
        PG.close(); sfx.err();
        confirmBox('تعذّر استخراج الأسماء من الرابط:\n' + url + '\n\n(' + (e && e.message || '') + ')', 'استيراد ملف', function () { var i = document.getElementById('in-names'); if (i) i.click(); });
        return Promise.reject(new Error(''));
      });
    }
    if (sheetInfo(url)) return importSheet(url);
    state.draft.sheet = url;
    PG.begin().to(15).stage(1, 'جارٍ فتح الرابط من رمز QR…', 'البحث عن ملف الأسماء').creep(50);
    return linkPdfNames(url).then(mergeList, function (e) {
      PG.close(); sfx.err();
      confirmBox('الرمز يحتوي رابطاً لم يُعثر فيه على أسماء:\n' + url + (e && e.message && e.message !== 'ليس PDF' ? '\n\n(' + e.message + ')' : '') + '\n\nيمكن فتح الرابط وتنزيل الملف، ثم استيراده بزر «استيراد ملف (Excel / PDF)».', 'استيراد ملف', function () { document.getElementById('in-names').click(); });
      return Promise.reject(new Error(''));
    });
  }
  function noAccess(diag) {
    sfx.err();
    if (!gsOn()) {
      confirmBox('قُرئ رمز QR، لكن ملف الأسماء خاص بجامعة الأنبار، و«خدمة ملفات Google الخاصة» غير مفعّلة على هذا الجهاز.\n\nالحل: الإعدادات ← «ملفات Google الخاصة» ← أدخل الرابط والمفتاح ثم «حفظ» مرة واحدة على أي جهاز، وتنتقل تلقائياً لباقي الأجهزة بعد تسجيل الدخول. أو استورد ملف الأسماء من الموبايل الآن.', 'استيراد ملف', function () { document.getElementById('in-names').click(); }, null, 'إلغاء');
      return;
    }
    confirmBox('قُرئ رمز QR، لكن جدول الأسماء المرتبط به غير مشارك للعامة، فلا يستطيع التطبيق فتحه.\n\nالحل: يفتح صاحب الجدول الملف في Google Drive ← مشاركة ← الوصول العام: «أي شخص لديه الرابط» بصلاحية «عارض». بعدها اضغط «إعادة قراءة الأسماء».\n\nأو استورد ملف الأسماء (Excel أو PDF) من الموبايل الآن.' + (diag ? '\n\n(تفاصيل للدعم: ' + diag + ')' : ''), 'استيراد ملف', function () { document.getElementById('in-names').click(); });
  }
  function importNamesFile(file) {
    if (!file) return;
    readForm(); toast('جارٍ قراءة ملف الأسماء…');
    file.arrayBuffer().then(function (buf) {
      var u = new Uint8Array(buf), t;
      if (isPDF(u) || /\.pdf$/i.test(file.name)) { PG.begin().to(15).stage(1, 'جارٍ قراءة الأسماء من ملف PDF…', file.name || 'بالذكاء الاصطناعي').creep(52); return pdfNames(u).then(mergeList, function (e) { PG.close(); throw e; }); }
      if (u[0] === 0x50 && u[1] === 0x4B || /\.xlsx?$/i.test(file.name)) {
        if (!window.XLSX) throw new Error('مكتبة Excel غير متوفرة');
        var wb = XLSX.read(u, { type: 'array' }), best = '', bn = -1;
        wb.SheetNames.forEach(function (n) { var csv = XLSX.utils.sheet_to_csv(wb.Sheets[n]); var c = (csv.match(/[\u0600-\u06FF]{2,}\s+[\u0600-\u06FF]{2,}/g) || []).length; if (c > bn) { bn = c; best = csv; } });
        t = best;
      } else t = new TextDecoder('utf-8').decode(u);
      return mergeList(namesFromCSV(t));
    }).then(function (n) { sfx.ok(); toast(n ? 'أُضيف ' + n + ' اسماً من الملف' : 'الأسماء موجودة مسبقاً'); render(); }, function (e) { sfx.err(); toast(e.message || 'تعذّرت قراءة الملف'); });
  }
  function mergeList(res) {
    {
      if (PG.cancelled) throw new Error('');
      if (!res.list.length) throw new Error('لم يُعثر على عمود الأسماء في الجدول');
      var d = state.draft;
      var have = {}; (d.parts || []).forEach(function (x) { have[x.n] = x; });
      var fresh = res.list.filter(function (x) { return !have[x.n]; });
      res.list.forEach(function (x) { var o = have[x.n]; if (o) { if (x.w) o.w = x.w; if (x.r) o.r = x.r; if (x.g !== '?') o.g = x.g; } });
      var need = fresh.filter(function (x) { return x.g === '?'; }).map(function (x) { return x.n; });
      PG.open().to(55).stage(2, 'جارٍ تصنيف الذكور والإناث…', '0 من ' + fresh.length + ' اسماً').creep(78);
      return (need.length ? genderize(need) : Promise.resolve([])).then(function (G) {
        G.forEach(function (g) { var x = fresh.find(function (f) { return f.n === g.n; }); if (x) x.g = g.g; });
        PG.to(80);
        return classifyWithProgress(fresh, 80, 99);
      }).then(function () {
        if (state.draft !== d || PG.cancelled) { PG.close(); return 0; }
        d.parts = (d.parts || []).concat(fresh);
        if (!num(d.att) || num(d.att) < d.parts.length) d.att = String(d.parts.length);
        return finishNames(d, fresh.length);
      });
    }
  }
  /* ---------- تحديد الجنس من الاسم العربي (محلياً) ---------- */
  var F_NAMES = ('فاطمه زينب مريم ساره نور هدي الاء علا عذراء دعاء اسراء اسيا ميساء ذكري اسيل رغد شهد رنا ريم رشا لمي دينا هبه سجي تبارك نبا رسل زهراء فرح بان ورود وسن ناديه سهاد ابتهال بيداء شيماء لمياء هيفاء عبير اخلاص ايمان حنان جنان افنان وجدان سوسن شذي غاده ميس مها نهي هاله رحاب رباب ازهار امل تغريد حلا حوراء خديجه خلود دلال رواء زينه سحر سعاد سلوي سميره سهي شروق صبا ضحي عائشه عايشه عبله عفاف غدير فاتن فدوي لبني لقاء لينا ماجده مروه منار مني مياده نجلاء نسرين نغم نوال هديل هناء وداد ولاء يسري ياسمين اسماء بشري تقي جيهان رفل روان سري شيرين علياء عهود ندي هيام وئام الق وفاء صفاء رجاء سناء نداء ضياء? انتصار ازل ايات اية ايه بتول بلقيس جميله حياه خالده دنيا ذكاء راويه ربا رحمه رقيه رهف ريام زهره زهور سلمي سماح سمر سميه سهام شيماء صابرين ضفاف عالیه عاليه عبيرة غفران فائزه فريال قمر كوثر لبنا لمياء ليلي مها ميسون ناديا نادين نبراس? نجاه نجوي نسمه نهله هاجر هيا ورقاء يقين انعام انوار? اشواق اطياف امنه امنة باسمه بسمه تهاني ثناء جيان حلاء حنين خلود دانه ديما رؤي رزان ريام زمن سرور سوزان سيماء شيماء صبا عروبه غيداء فرقان? لهيب مآب مروج ميعاد نبأ نسيبه هبه هند وسام? ولاء').split(' ').filter(function (x) { return x && x.indexOf('?') < 0; });
  var M_EXC = ('حمزه اسامه عبيده طلحه عطيه معاويه قتيبه عروه جبله خليفه علاء ضياء بهاء زكرياء مصطفي موسي عيسي يحيي مرتضي مجتبي مثني مرتجي هادي').split(' ');
  function normAr(x) { return String(x || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim(); }
  function guessGender(name) {
    var raw = String(name || '').trim();
    if (/^(السيده|السيدة|الست|الانسه|الآنسة|الانسة|الدكتوره|الدكتورة|المهندسه|المهندسة|الاستاذه|الأستاذة|المدرسه|المدرسة|السيدات)\s/.test(raw)) return 'f';
    var t = normAr(raw).split(/\s+/).filter(function (w) { return !/\./.test(w) && !/^(د|م|ا|أ|السيد|الدكتور|المهندس|الاستاذ|المدرس|الحاج|الشيخ|ست|السيده|الست)$/.test(w); });
    var f = t[0] || ''; if (!f) return 'm';
    if (f === 'عبد' || f.indexOf('عبد') === 0 || f === 'ابو') return 'm';
    if (f === 'ام') return 'f';
    var b = f.indexOf('ال') === 0 && f.length > 4 ? f.slice(2) : f;
    if (F_NAMES.indexOf(f) >= 0 || F_NAMES.indexOf(b) >= 0) return 'f';
    if (M_EXC.indexOf(f) >= 0 || M_EXC.indexOf(b) >= 0) return 'm';
    if (/ه$/.test(b) && b.length > 2) return 'f';
    if (/اء$/.test(b) && b.length > 3) return 'f';
    if (/ي$/.test(b) && /^(هد|مني|سلم|ليل|نه|لبن|بشر|ذكر|سلو|رو|ند|شذ|فدو|نجو|يسر|ضح|تق|سج|لم)/.test(b)) return 'f';
    return 'm';
  }
  function genderize(names) {
    var plain = names.map(function (n) { return { n: n, g: guessGender(n) }; });
    if (settings.provider !== 'gemini' || !settings.geminiKey) return Promise.resolve(plain);
    var model = encodeURIComponent(settings.geminiModel || DEFAULT_GEMINI);
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': settings.geminiKey },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'حدّد جنس كل اسم عربي من الأسماء التالية حسب الاسم الأول واللقب: "m" للذكر و"f" للأنثى و"?" إن لم يمكن التحديد. أعد JSON فقط بالشكل {"participants":[{"name":"...","gender":"m"}]} وبالترتيب نفسه:\n' + names.join('\n') }] }],
        generationConfig: { temperature: 0, responseMimeType: 'application/json' } })
    }).then(function (r) { return r.json(); }).then(function (j) {
      var parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
      var got = partsFrom(parseJSON(parts.map(function (x) { return x.text || ''; }).join('')));
      return names.map(function (n, i) { var m = got.find(function (x) { return x.n === n; }) || got[i]; return { n: n, g: m && m.g !== '?' ? m.g : guessGender(n) }; });
    }).catch(function () { return plain; });
  }
  function addNames(names) {
    var d = state.draft; if (!d) return Promise.resolve(0);
    var have = {}; (d.parts || []).forEach(function (x) { have[x.n] = 1; });
    names = names.filter(function (n) { return !have[n]; });
    if (!names.length) { PG.close(); return Promise.resolve(0); }
    PG.open().to(55).stage(2, 'جارٍ تصنيف الذكور والإناث…', '0 من ' + names.length + ' اسماً').creep(78);
    var P;
    return genderize(names).then(function (r) { P = r; PG.to(80); return classifyWithProgress(P, 80, 99); }).then(function () {
      if (state.draft !== d || PG.cancelled) { PG.close(); return 0; }
      d.parts = (d.parts || []).concat(P);
      if (!num(d.att) || num(d.att) < d.parts.length) d.att = String(d.parts.length);
      return finishNames(d, P.length);
    });
  }
  function readQR(file) {
    if (!file) return;
    readForm();
    PG.begin().stage(0, 'جارٍ قراءة رمز QR من الكتاب…', 'البحث عن رمز قائمة المشاركين').creep(14);
    decodeQR(file).then(function (txt) {
      if (!txt) { PG.close(); sfx.err(); toast('لم يُعثر على رمز QR في الصورة — صوّر الكتاب بوضوح'); return; }
      readQRText(txt);
    }, function (e) { PG.close(); sfx.err(); toast(e.message); });
  }
  function readQRText(txt) {
    {
      if (sheetInfo(txt) && !gsOn()) {
        importSheet(txt.trim()).then(function (n) { if (!n) toast('الأسماء موجودة مسبقاً — تم تحديث بياناتها'); render(); }, function (e) { PG.close(); if (e.message) { sfx.err(); toast(e.message); } });
        return;
      }
      if (/^https?:\/\//i.test(txt.trim()) && namesFromText(txt).length === 0) {
        importLink(txt).then(function (n) { if (!n) toast('الأسماء موجودة مسبقاً'); render(); }, function (e) { PG.close(); if (e && e.message) { sfx.err(); toast(e.message); } });
        return;
      }
      var names = namesFromText(txt);
      if (!names.length) { PG.close(); sfx.err(); toast('قُرئ الرمز لكنه لا يحتوي أسماء'); return; }
      addNames(names).then(function (n) { toast(n ? 'أُضيف ' + n + ' اسماً من رمز QR' : 'الأسماء موجودة مسبقاً'); render(); });
    }
  }
  function readParts(file) {
    if (!file) return;
    if (!activeKey()) { toast('اضبط مفتاح القراءة من الإعدادات أولاً'); return; }
    readImage(file).then(function (img) {
      readForm(); toast('جارٍ قراءة أسماء المشاركين…'); laserStart();
      curPrompt = PROMPT_LIST;
      aiRead(img.full).then(function (r) {
        curPrompt = null; reading = null; laserStop();
        var add = partsFrom(r), d = state.draft; d.parts = (d.parts || []).concat(add);
        if (!num(d.att) || num(d.att) < d.parts.length) d.att = String(d.parts.length);
        sfx.ok(); toast('أُضيف ' + add.length + ' اسماً'); render();
      }, function (e) { curPrompt = null; reading = null; laserStop(); sfx.err(); toast('تعذّرت القراءة: ' + e.message); });
    }, function (e) { toast(e.message); });
  }
  /* ---------- قص حدود الكتاب بعد التصوير ---------- */
  function detectQuad(im) {
    var S = 640, sc = Math.min(1, S / Math.max(im.width, im.height)), w = Math.max(16, Math.round(im.width * sc)), h = Math.max(16, Math.round(im.height * sc));
    var inset = function (m) { return [[m, m], [1 - m, m], [1 - m, 1 - m], [m, 1 - m]].map(function (q) { return [q[0] * im.width, q[1] * im.height]; }); };
    try {
      /* تصغير تدريجي بجودة عالية حتى لا تتشوه نقوش الخلفية */
      var srcC = im, cw = im.width, ch = im.height;
      while (cw / 2 > w * 1.4) { var tc = document.createElement('canvas'); tc.width = Math.round(cw / 2); tc.height = Math.round(ch / 2); var tx = tc.getContext('2d'); tx.imageSmoothingQuality = 'high'; tx.drawImage(srcC, 0, 0, tc.width, tc.height); srcC = tc; cw = tc.width; ch = tc.height; }
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var cx = cv.getContext('2d', { willReadFrequently: true }); cx.imageSmoothingQuality = 'high'; cx.drawImage(srcC, 0, 0, w, h);
      var px = cx.getImageData(0, 0, w, h).data, q = findPaper(px, w, h);
      if (!q) return { q: inset(0.02), found: false };
      var mx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, my = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      /* الثقة: ورقة فاتحة واضحة على خلفية أغمق → نعتمد التحديد فوراً دون انتظار Gemini */
      var inQ = function (x, y) { var c = false; for (var i = 0, j = 3; i < 4; j = i++) { var a = q[i], b = q[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
      var si = 0, ni = 0, so = 0, no = 0;
      for (var yy = 2; yy < h; yy += 4) for (var xx = 2; xx < w; xx += 4) { var k = (yy * w + xx) * 4, L = px[k] * 0.3 + px[k + 1] * 0.59 + px[k + 2] * 0.11; if (inQ(xx, yy)) { si += L; ni++; } else { so += L; no++; } }
      var area = ni / ((ni + no) || 1), Li = ni ? si / ni : 0, Lo = no ? so / no : 255;
      /* ونتحقق أن كل ضلع يفصل فعلاً بين داخل فاتح وخارج غامق */
      var Lat = function (x, y) { x = Math.max(0, Math.min(w - 1, Math.round(x))); y = Math.max(0, Math.min(h - 1, Math.round(y))); var k2 = (y * w + x) * 4; return px[k2] * 0.3 + px[k2 + 1] * 0.59 + px[k2 + 2] * 0.11; };
      var edgesOk = [0, 1, 2, 3].every(function (e) {
        var a = q[e], b = q[(e + 1) % 4], inS = 0, outS = 0, n = 0;
        for (var t = 0.1; t <= 0.9; t += 0.08) {
          var x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, dx = mx - x, dy = my - y, d = Math.hypot(dx, dy) || 1, o = Math.max(3, Math.min(w, h) * 0.025);
          inS += Lat(x + dx / d * o, y + dy / d * o); outS += Lat(x - dx / d * o, y - dy / d * o); n++;
        }
        return inS / n > 130 && inS / n - outS / n > 45;
      });
      var sure = edgesOk && area > 0.18 && area < 0.97 && Li > 135 && Li - Lo > 55;
      return { found: true, sure: sure, q: q.map(function (p) { var dx = p[0] - mx, dy = p[1] - my, d = Math.hypot(dx, dy) || 1, e = 2.5; return [Math.max(0, Math.min(im.width, (p[0] + dx / d * e) / sc)), Math.max(0, Math.min(im.height, (p[1] + dy / d * e) / sc))]; }) };
    } catch (e) { return { q: inset(0.02), found: false }; }
  }
  /* يبحث عن الورقة: يجرّب عتبات إضاءة متعددة ويختار المنطقة الأكثر شبهاً بورقة بيضاء مستطيلة */
  function findPaper(px, w, h) {
    var W0 = w, H0 = h, N0 = W0 * H0, g0 = new Float32Array(N0), s0 = new Uint8Array(N0), i, x, y;
    for (i = 0; i < N0; i++) {
      var r = px[i * 4], gg = px[i * 4 + 1], b = px[i * 4 + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
      g0[i] = r * 0.3 + gg * 0.59 + b * 0.11; s0[i] = mx ? ((mx - mn) * 255 / mx) | 0 : 0;
    }
    /* خريطة الخشونة: الورقة ناعمة والخلفيات المنقوشة خشنة */
    var gr = new Float32Array(N0);
    for (y = 1; y < H0 - 1; y++) for (x = 1; x < W0 - 1; x++) { var p0 = y * W0 + x; gr[p0] = Math.abs(g0[p0 + 1] - g0[p0 - 1]) + Math.abs(g0[p0 + W0] - g0[p0 - W0]); }
    /* ننزل إلى نصف الدقة: الإضاءة ناقص الخشونة */
    w = W0 >> 1; h = H0 >> 1;
    var N = w * h, sat = new Uint8Array(N), g = new Uint8Array(N);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      var a = (2 * y) * W0 + 2 * x, br = (g0[a] + g0[a + 1] + g0[a + W0] + g0[a + W0 + 1]) / 4, tx = 0, tc = 0;
      for (var ty = -2; ty <= 3; ty++) { var yy0 = 2 * y + ty; if (yy0 < 0 || yy0 >= H0) continue; for (var tx2 = -2; tx2 <= 3; tx2++) { var xx0 = 2 * x + tx2; if (xx0 < 0 || xx0 >= W0) continue; tx += gr[yy0 * W0 + xx0]; tc++; } }
      var v = br - 2.2 * (tx / tc); g[y * w + x] = v < 0 ? 0 : v > 255 ? 255 : v | 0;
      sat[y * w + x] = Math.max(s0[a], s0[a + 1], s0[a + W0], s0[a + W0 + 1]);
    }
    /* تنعيم خفيف */
    var sm = new Uint8Array(N);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      var s = 0, c = 0;
      for (var dy = -1; dy <= 1; dy++) { var yy = y + dy; if (yy < 0 || yy >= h) continue; for (var dx = -1; dx <= 1; dx++) { var xx = x + dx; if (xx < 0 || xx >= w) continue; s += g[yy * w + xx]; c++; } }
      sm[y * w + x] = (s / c) | 0;
    }
    var hist = new Array(256).fill(0); for (i = 0; i < N; i++) hist[sm[i]]++;
    var pct = function (p) { var k = 0, t = N * p; for (var v = 0; v < 256; v++) { k += hist[v]; if (k >= t) return v; } return 255; };
    var lo = pct(0.2), hi = pct(0.97), steps = 16, lab = new Int32Array(N), stack = new Int32Array(N), mk = new Uint8Array(N), best = null;
    for (var si = 0; si < steps; si++) {
      var th = lo + (hi - lo) * si / (steps - 1);
      lab.fill(0); var L = 0, comps = [];
      /* قناع الورقة ثم إغلاق مورفولوجي يسدّ فراغات النصوص والشعارات */
      for (i = 0; i < N; i++) mk[i] = sm[i] > th && sat[i] <= 90 ? 1 : 0;
      morph(mk, w, h, 3, 1); morph(mk, w, h, 3, 0);
      for (i = 0; i < N; i++) {
        if (lab[i] || !mk[i]) continue;
        L++; var sp = 0, n = 0, sum = 0; stack[sp++] = i; lab[i] = L;
        while (sp) { var p = stack[--sp], px0 = p % w, py0 = (p / w) | 0; n++; sum += sm[p];
          if (px0 > 0 && !lab[p - 1] && mk[p - 1]) { lab[p - 1] = L; stack[sp++] = p - 1; }
          if (px0 < w - 1 && !lab[p + 1] && mk[p + 1]) { lab[p + 1] = L; stack[sp++] = p + 1; }
          if (py0 > 0 && !lab[p - w] && mk[p - w]) { lab[p - w] = L; stack[sp++] = p - w; }
          if (py0 < h - 1 && !lab[p + w] && mk[p + w]) { lab[p + w] = L; stack[sp++] = p + w; } }
        if (n > N * 0.06) comps.push({ L: L, n: n, mean: sum / n });
      }
      comps.forEach(function (cp) {
        var minX = new Int32Array(h).fill(w), maxX = new Int32Array(h).fill(-1), edge = 0, sides = [0, 0, 0, 0];
        for (var yy2 = 0; yy2 < h; yy2++) for (var xx2 = 0; xx2 < w; xx2++) { if (lab[yy2 * w + xx2] !== cp.L) continue;
          if (xx2 < minX[yy2]) minX[yy2] = xx2; if (xx2 > maxX[yy2]) maxX[yy2] = xx2;
          if (xx2 === 0) sides[0]++; if (xx2 === w - 1) sides[1]++; if (yy2 === 0) sides[2]++; if (yy2 === h - 1) sides[3]++; }
        var pts = [], fill = 0;
        for (var yr = 0; yr < h; yr++) if (maxX[yr] >= 0) { pts.push([minX[yr], yr]); pts.push([maxX[yr] + 1, yr]); pts.push([minX[yr], yr + 1]); pts.push([maxX[yr] + 1, yr + 1]); fill += maxX[yr] - minX[yr] + 1; }
        var quad = hullQuad(pts); if (!quad) return;
        var qa = polyArea(quad), rect = Math.min(fill / qa, qa / fill), frac = qa / N;
        if (frac < 0.1 || frac > 0.985) return;
        var touch = sides.filter(function (v, k) { return v > (k < 2 ? h : w) * 0.25; }).length;
        var score = Math.pow(rect, 6) * Math.sqrt(frac) * Math.pow(cp.mean / 255, 3) * (touch >= 2 ? 0.55 : touch === 1 ? 0.85 : 1);
        if (!best || score > best.score) best = { score: score, quad: quad, rect: rect };
      });
    }
    if (!best || best.rect <= 0.82) return null;
    var q0 = best.quad.map(function (p) { return [p[0] * 2, p[1] * 2]; });
    /* خريطة خشونة ناعمة بالدقة الكاملة للتحليل */
    var I = new Float64Array((W0 + 1) * (H0 + 1));
    for (y = 0; y < H0; y++) { var rs = 0; for (x = 0; x < W0; x++) { rs += gr[y * W0 + x]; I[(y + 1) * (W0 + 1) + x + 1] = I[y * (W0 + 1) + x + 1] + rs; } }
    var T = function (X, Y) { X = X | 0; Y = Y | 0; var x1 = Math.max(0, X - 3), y1 = Math.max(0, Y - 3), x2 = Math.min(W0, X + 4), y2 = Math.min(H0, Y + 4); if (x2 <= x1 || y2 <= y1) return 0; return (I[y2 * (W0 + 1) + x2] - I[y1 * (W0 + 1) + x2] - I[y2 * (W0 + 1) + x1] + I[y1 * (W0 + 1) + x1]) / ((x2 - x1) * (y2 - y1)); };
    var G = function (X, Y) { X = Math.max(0, Math.min(W0 - 1, X | 0)); Y = Math.max(0, Math.min(H0 - 1, Y | 0)); return g0[Y * W0 + X]; };
    return refineQuad(q0, G, T, W0, H0);
  }
  /* يُلصق كل ضلع على أقوى حافة مستقيمة قريبة منه */
  function refineQuad(q, G, T, W0, H0) {
    var cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4, R = Math.round(Math.max(W0, H0) * 0.03), lines = [];
    for (var k = 0; k < 4; k++) {
      var A = q[k], B = q[(k + 1) % 4], dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy) || 1, nx = dy / len, ny = -dx / len;
      var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
      var bestS = -1, ba = 0, bb = 0;
      for (var oa = -R; oa <= R; oa++) for (var ob = -R; ob <= R; ob++) {
        var sc = 0;
        for (var t = 1; t < 20; t++) { var u = t / 20, px = A[0] + dx * u + nx * (oa + (ob - oa) * u), py = A[1] + dy * u + ny * (oa + (ob - oa) * u);
          var e = (G(px - nx * 3, py - ny * 3) - G(px + nx * 3, py + ny * 3)) + 1.5 * (T(px + nx * 5, py + ny * 5) - T(px - nx * 5, py - ny * 5)); sc += e > 0 ? Math.min(e, 60) : e * 0.5; }
        sc -= 0.4 * (Math.abs(oa) + Math.abs(ob));
        if (sc > bestS) { bestS = sc; ba = oa; bb = ob; }
      }
      lines.push([[A[0] + nx * ba, A[1] + ny * ba], [B[0] + nx * bb, B[1] + ny * bb]]);
    }
    var X = function (l1, l2) { var x1 = l1[0][0], y1 = l1[0][1], x2 = l1[1][0], y2 = l1[1][1], x3 = l2[0][0], y3 = l2[0][1], x4 = l2[1][0], y4 = l2[1][1], d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4); if (Math.abs(d) < 1e-6) return null; var a = x1 * y2 - y1 * x2, b = x3 * y4 - y3 * x4; return [(a * (x3 - x4) - (x1 - x2) * b) / d, (a * (y3 - y4) - (y1 - y2) * b) / d]; };
    var nq = [X(lines[3], lines[0]), X(lines[0], lines[1]), X(lines[1], lines[2]), X(lines[2], lines[3])];
    if (nq.some(function (p) { return !p || p[0] < -W0 * 0.02 || p[1] < -H0 * 0.02 || p[0] > W0 * 1.02 || p[1] > H0 * 1.02; })) return q;
    var ra = polyArea(nq) / polyArea(q); if (ra < 0.75 || ra > 1.35) return q;
    return nq.map(function (p) { return [Math.max(0, Math.min(W0, p[0])), Math.max(0, Math.min(H0, p[1]))]; });
  }
  /* توسيع (dil=1) أو تآكل (dil=0) بمربع نصف قطره r، على محورين منفصلين */
  function morph(m, w, h, r, dil) {
    var t = new Uint8Array(m.length), x, y, k, v;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { v = dil ? 0 : 1; for (k = -r; k <= r; k++) { var xx = x + k; var b = xx < 0 || xx >= w ? (dil ? 0 : 1) : m[y * w + xx]; if (dil ? b : !b) { v = dil ? 1 : 0; break; } } t[y * w + x] = v; }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { v = dil ? 0 : 1; for (k = -r; k <= r; k++) { var yy = y + k; var b2 = yy < 0 || yy >= h ? (dil ? 0 : 1) : t[yy * w + x]; if (dil ? b2 : !b2) { v = dil ? 1 : 0; break; } } m[y * w + x] = v; }
  }
  function polyArea(q) { var a = 0; for (var k = 0; k < q.length; k++) { var p = q[k], n = q[(k + 1) % q.length]; a += p[0] * n[1] - n[0] * p[1]; } return Math.abs(a) / 2; }
  /* الغلاف المحدّب ثم تقليصه إلى أفضل شكل رباعي */
  function hullQuad(pts) {
    if (pts.length < 4) return null;
    pts.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var cr = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }, lw = [], up = [], k;
    for (k = 0; k < pts.length; k++) { while (lw.length >= 2 && cr(lw[lw.length - 2], lw[lw.length - 1], pts[k]) <= 0) lw.pop(); lw.push(pts[k]); }
    for (k = pts.length - 1; k >= 0; k--) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], pts[k]) <= 0) up.pop(); up.push(pts[k]); }
    var hull = lw.slice(0, -1).concat(up.slice(0, -1));
    while (hull.length > 4) {
      var mi = 0, ml = Infinity;
      for (k = 0; k < hull.length; k++) { var a = hull[(k - 1 + hull.length) % hull.length], b = hull[k], c = hull[(k + 1) % hull.length], loss = Math.abs(cr(a, b, c)); if (loss < ml) { ml = loss; mi = k; } }
      hull.splice(mi, 1);
    }
    if (hull.length < 4) return null;
    /* ترتيب: أعلى يسار، أعلى يمين، أسفل يمين، أسفل يسار */
    var cx = 0, cy = 0; hull.forEach(function (p) { cx += p[0] / 4; cy += p[1] / 4; });
    hull.sort(function (a, b) { return Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx); });
    var s0 = 0; for (k = 1; k < 4; k++) if (hull[k][0] + hull[k][1] < hull[s0][0] + hull[s0][1]) s0 = k;
    return [0, 1, 2, 3].map(function (j) { return hull[(s0 + j) % 4]; });
  }
  /* تحديد دقيق لزوايا الورقة بالذكاء الاصطناعي (Gemini) — يفهم أن الورقة تشمل الشعارات أعلاها وأسفلها */
  var CORNER_PROMPT = 'This photo shows a printed official letter (one paper sheet) lying on a surface such as a table, cloth or a metal board. Locate the four physical corners of the WHOLE paper sheet: its outer edges, including the printed header with logos at the top and the footer with logos at the bottom. Do NOT return the inner text area, the green lines, or the board/background under the paper. Return JSON only: {"tl":{"x":0,"y":0},"tr":{"x":0,"y":0},"br":{"x":0,"y":0},"bl":{"x":0,"y":0}} with x and y normalized from 0 to 1000 relative to the image width and height (tl = top-left corner of the page as it appears in the photo). If no paper sheet is visible return {"none":true}.';
  function aiCorners(im) {
    if (settings.provider !== 'gemini' || !settings.geminiKey || navigator.onLine === false) return Promise.resolve(null);
    var M = 1024, k = Math.min(1, M / Math.max(im.width, im.height)), cv = document.createElement('canvas');
    cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
    var cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(im, 0, 0, cv.width, cv.height);
    var data = cv.toDataURL('image/jpeg', 0.82).split(',')[1], ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 15000);
    var model = encodeURIComponent(settings.geminiModel || DEFAULT_GEMINI);
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
      method: 'POST', signal: ctrl.signal, headers: { 'content-type': 'application/json', 'x-goog-api-key': settings.geminiKey },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inline_data: { mime_type: 'image/jpeg', data: data } }, { text: CORNER_PROMPT }] }],
        generationConfig: Object.assign({ temperature: 0, responseMimeType: 'application/json' }, noThink ? {} : { thinkingConfig: { thinkingLevel: 'minimal' } }) })
    }).then(function (r) { return r.json(); }).then(function (j) {
      clearTimeout(timer);
      var parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [], o = parseJSON(parts.map(function (x) { return x.text || ''; }).join(''));
      if (!o || o.none) return null;
      var q = ['tl', 'tr', 'br', 'bl'].map(function (n) { var p = o[n] || {}; return [Math.max(0, Math.min(1000, +p.x)) / 1000 * im.width, Math.max(0, Math.min(1000, +p.y)) / 1000 * im.height]; });
      if (q.some(function (p) { return !isFinite(p[0]) || !isFinite(p[1]); })) return null;
      /* ترتيب الزوايا وفحص أن الشكل رباعي محدّب معقول */
      var cxq = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cyq = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      q.sort(function (a, b) { return Math.atan2(a[1] - cyq, a[0] - cxq) - Math.atan2(b[1] - cyq, b[0] - cxq); });
      var s0 = 0; for (var i = 1; i < 4; i++) if (q[i][0] + q[i][1] < q[s0][0] + q[s0][1]) s0 = i;
      q = [0, 1, 2, 3].map(function (t) { return q[(s0 + t) % 4]; });
      if (polyArea(q) < im.width * im.height * 0.08) return null;
      /* توسيع خفيف حتى لا تُقص حافة الورقة */
      var e = Math.max(im.width, im.height) * 0.006;
      return q.map(function (p) { var dx = p[0] - cxq, dy = p[1] - cyq, d = Math.hypot(dx, dy) || 1; return [Math.max(0, Math.min(im.width, p[0] + dx / d * e)), Math.max(0, Math.min(im.height, p[1] + dy / d * e))]; });
    }, function () { clearTimeout(timer); return null; }).catch(function () { return null; });
  }
  function solveH(src, dst) {
    /* يحسب مصفوفة التحويل المنظوري التي تنقل نقاط dst إلى src */
    var A = [], b = [], k;
    for (k = 0; k < 4; k++) { var x = dst[k][0], y = dst[k][1], u = src[k][0], v = src[k][1];
      A.push([x, y, 1, 0, 0, 0, -x * u, -y * u]); b.push(u); A.push([0, 0, 0, x, y, 1, -x * v, -y * v]); b.push(v); }
    for (var c = 0; c < 8; c++) { var piv = c; for (var r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
      var t = A[c]; A[c] = A[piv]; A[piv] = t; var tb = b[c]; b[c] = b[piv]; b[piv] = tb;
      for (r = 0; r < 8; r++) { if (r === c) continue; var f = A[r][c] / A[c][c]; for (var j = c; j < 8; j++) A[r][j] -= f * A[c][j]; b[r] -= f * b[c]; } }
    return b.map(function (v, i) { return v / A[i][i]; }).concat([1]);
  }
  function warpQuad(im, q) {
    var dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    var W = Math.max(dist(q[0], q[1]), dist(q[3], q[2])), H = Math.max(dist(q[0], q[3]), dist(q[1], q[2]));
    var MAXS = 2400, ss = Math.min(1, MAXS / Math.max(im.width, im.height));
    var src = document.createElement('canvas'); src.width = Math.round(im.width * ss); src.height = Math.round(im.height * ss);
    var sx = src.getContext('2d', { willReadFrequently: true }); sx.drawImage(im, 0, 0, src.width, src.height);
    var sd = sx.getImageData(0, 0, src.width, src.height).data, SW = src.width, SH = src.height;
    var os = Math.min(1, 1800 / Math.max(W * ss, H * ss)), ow = Math.max(10, Math.round(W * ss * os)), oh = Math.max(10, Math.round(H * ss * os));
    var Hm = solveH(q.map(function (p) { return [p[0] * ss, p[1] * ss]; }), [[0, 0], [ow - 1, 0], [ow - 1, oh - 1], [0, oh - 1]]);
    var out = document.createElement('canvas'); out.width = ow; out.height = oh; var ox = out.getContext('2d'), od = ox.createImageData(ow, oh), o = od.data;
    for (var y = 0; y < oh; y++) for (var x = 0; x < ow; x++) {
      var z = Hm[6] * x + Hm[7] * y + 1, u = (Hm[0] * x + Hm[1] * y + Hm[2]) / z, v = (Hm[3] * x + Hm[4] * y + Hm[5]) / z;
      var x0 = Math.floor(u), y0 = Math.floor(v), fx = u - x0, fy = v - y0, oi = (y * ow + x) * 4;
      if (x0 < 0 || y0 < 0 || x0 >= SW - 1 || y0 >= SH - 1) { o[oi] = o[oi + 1] = o[oi + 2] = 255; o[oi + 3] = 255; continue; }
      var i00 = (y0 * SW + x0) * 4, i10 = i00 + 4, i01 = i00 + SW * 4, i11 = i01 + 4;
      for (var ch = 0; ch < 3; ch++) o[oi + ch] = (sd[i00 + ch] * (1 - fx) + sd[i10 + ch] * fx) * (1 - fy) + (sd[i01 + ch] * (1 - fx) + sd[i11 + ch] * fx) * fy;
      o[oi + 3] = 255;
    }
    ox.putImageData(od, 0, 0);
    return new Promise(function (res) { out.toBlob(function (b) { res(b); }, 'image/jpeg', 0.92); });
  }
  function cropFlow(file) {
    return loadImg(file).then(function (im) {
      return new Promise(function (resolve) {
        var q = [[0.06, 0.06], [0.94, 0.06], [0.94, 0.94], [0.06, 0.94]].map(function (p) { return [p[0] * im.width, p[1] * im.height]; }), auto = q.map(function (p) { return p.slice(); }), anim = 0;
        var el = document.createElement('div'); el.className = 'cropper'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'تحديد حدود الكتاب');
        el.innerHTML = '<div class="ct"><b>حدّد حدود الكتاب</b><small>اسحب الزوايا الأربع إلى أطراف الورقة، ثم اضغط «قص ومتابعة»</small></div>' +
          '<div class="cstage"><div class="cwrap"><img alt="صورة الكتاب الملتقطة"><svg aria-hidden="true"><path class="cmask" fill="rgba(5,10,30,.55)" fill-rule="evenodd"/><polygon fill="rgba(124,160,255,.10)" stroke="#7CA0FF" stroke-width="2.5" stroke-linejoin="round"/></svg><i class="cscan"></i>' +
          [0, 1, 2, 3].map(function (k) { return '<span class="hd" data-h="' + k + '" role="slider" aria-label="زاوية ' + (k + 1) + '"></span>'; }).join('') + '</div></div>' +
          '<div class="cacts"><button class="c-ok press">قص ومتابعة</button><button class="c-skip press">بدون قص</button><button class="c-auto press" aria-label="إعادة التحديد التلقائي">↺</button></div>';
        document.body.appendChild(el); sfx.nav();
        var img = el.querySelector('img'), wrap = el.querySelector('.cwrap'), poly = el.querySelector('polygon'), hs = Array.from(el.querySelectorAll('.hd'));
        var stageEl = el.querySelector('.cstage');
        var ds = 1;
        var fit = function () { var r = stageEl.getBoundingClientRect(); if (!r.width || !r.height) { requestAnimationFrame(fit); return; } ds = Math.min(r.width / im.width, r.height / im.height); var w = Math.round(im.width * ds), h = Math.round(im.height * ds); wrap.style.width = w + 'px'; wrap.style.height = h + 'px'; draw(); };
        var scl = function () { return ds; };
        var mask = el.querySelector('.cmask'), sub = el.querySelector('.ct small');
        var draw = function () { var s = scl(), pts = q.map(function (p) { return (p[0] * s).toFixed(1) + ',' + (p[1] * s).toFixed(1); }); poly.setAttribute('points', pts.join(' ')); mask.setAttribute('d', 'M0,0H' + (im.width * s) + 'V' + (im.height * s) + 'H0Z M' + pts.join(' L') + 'Z'); hs.forEach(function (h, k) { h.style.left = (q[k][0] * s) + 'px'; h.style.top = (q[k][1] * s) + 'px'; }); };
        var glide = function (to) { var from = q.map(function (p) { return p.slice(); }), t0 = performance.now(), D = 520; cancelAnimationFrame(anim);
          (function st(t) { var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); q = from.map(function (p, i) { return [p[0] + (to[i][0] - p[0]) * e, p[1] + (to[i][1] - p[1]) * e]; }); draw(); if (k < 1) anim = requestAnimationFrame(st); })(t0); };
        el.classList.add('scanning');
        var touched = false, closed = false, aiOn = settings.provider === 'gemini' && !!settings.geminiKey && navigator.onLine !== false;
        setTimeout(function () { if (closed) return; var r = detectQuad(im); auto = r.q;
          if (!touched) glide(auto);
          if (r.sure) { aiOn = false; el.classList.remove('scanning'); haptic(12); el.classList.add('found'); sub.textContent = 'حُدّدت حدود الكتاب تلقائياً — عدّل الزوايا إن لزم، ثم اضغط «قص ومتابعة»'; return; }
          var aiP = aiOn ? aiCorners(im) : Promise.resolve(null);
          if (aiOn) { sub.textContent = 'جارٍ التحديد الدقيق لحدود الكتاب…'; }
          else { el.classList.remove('scanning'); sub.textContent = r.found ? 'حُدّدت حدود الكتاب تلقائياً — عدّل الزوايا إن لزم، ثم اضغط «قص ومتابعة»' : 'لم تتضح حدود الورقة — اسحب الزوايا الأربع إلى أطرافها، ثم اضغط «قص ومتابعة»'; if (r.found) { haptic(12); el.classList.add('found'); } }
          aiP.then(function (aq) { if (closed || !aiOn) return; el.classList.remove('scanning');
            if (aq) { auto = aq; if (!touched) glide(aq); haptic(12); el.classList.remove('found'); void el.offsetWidth; el.classList.add('found'); sub.textContent = 'حُدّدت حدود الكتاب بدقة — عدّل الزوايا إن لزم، ثم اضغط «قص ومتابعة»'; }
            else sub.textContent = r.found ? 'حُدّدت حدود الكتاب تلقائياً — عدّل الزوايا إن لزم، ثم اضغط «قص ومتابعة»' : 'لم تتضح حدود الورقة — اسحب الزوايا الأربع إلى أطرافها، ثم اضغط «قص ومتابعة»'; });
        }, 120);
        img.src = im.src; el.classList.add('loading');
        (img.decode ? img.decode() : Promise.resolve()).then(function () { el.classList.remove('loading'); requestAnimationFrame(fit); }, function () { el.classList.remove('loading'); requestAnimationFrame(fit); });
        requestAnimationFrame(fit);
        el.cancel = function () { sfx.back(); done(null); };
        var drag = -1;
        hs.forEach(function (h, k) { h.addEventListener('pointerdown', function (e) { cancelAnimationFrame(anim); touched = true; drag = k; h.setPointerCapture(e.pointerId); e.preventDefault(); }); });
        el.addEventListener('pointermove', function (e) { if (drag < 0) return; var r = wrap.getBoundingClientRect(), s = scl(); q[drag] = [Math.max(0, Math.min(im.width, (e.clientX - r.left) / s)), Math.max(0, Math.min(im.height, (e.clientY - r.top) / s))]; draw(); });
        var up = function () { drag = -1; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
        var done = function (v) { closed = true; cancelAnimationFrame(anim); window.removeEventListener('resize', fit); el.remove(); resolve(v); };
        window.addEventListener('resize', fit);
        el.querySelector('.c-auto').onclick = function () { sfx.tap(); glide(auto); };
        el.querySelector('.c-skip').onclick = function () { sfx.tap(); done(file); };
        el.querySelector('.c-ok').onclick = function () { var b = this; b.disabled = true; b.textContent = 'جارٍ القص…'; sfx.tap(); setTimeout(function () { warpQuad(im, q).then(function (blob) { done(blob || file); }, function () { done(file); }); }, 30); };
      });
    }, function () { return file; });
  }
  /* حفظ صورة الكتاب في الاستوديو */
  function saveToGallery(data, name) {
    var b64 = String(data).split(',')[1] || '', P = window.Capacitor && window.Capacitor.Plugins;
    name = (name || 'wathiq').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || 'wathiq';
    var fn = name + ' ' + Date.now().toString(36) + '.jpg';
    if (P && P.Filesystem && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      return P.Filesystem.writeFile({ path: 'Pictures/Wathiq/' + fn, data: b64, directory: 'EXTERNAL_STORAGE', recursive: true }).then(function () {
        sfx.save(); toast('حُفظت الصورة في الاستوديو (Pictures/Wathiq)');
      }, function () { return saveFile(fn, b64, 'image/jpeg', 'صورة الكتاب'); });
    }
    var bin = atob(b64), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    try {
      var f = new File([arr], fn, { type: 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f], title: name }).catch(function () {});
    } catch (e) {}
    return saveFile(fn, b64, 'image/jpeg', 'صورة الكتاب');
  }
  function startRead(file) {
    if (!file) return;
    var cropped = null;
    state.srcFile = file;
    cropFlow(file).then(function (b) { if (!b) throw { cancel: true }; cropped = b; return readImage(b); }).then(function (img) {
      state.image = img; state.srcFor = img; go('scan', { silent: true });
      if (!activeKey()) {
        laserStop(); sfx.err();
        confirmBox('لم يُضبط مفتاح القراءة بالذكاء الاصطناعي بعد. اضبطه من الإعدادات، أو أدخل بيانات الدورة يدوياً.', 'إدخال يدوي', function () { state.draft = draftFrom({}, img); go('review'); }, function () { go('home'); });
        return;
      }
      setTimeout(laserStart, 200);
      var hp = headRead(cropped || file, cropped && cropped !== file);
      aiRead(img.full).then(function (r) { return hp.then(function (h) { return mergeHead(r, h); }); }).then(function (r) {
        reading = null; laserStop(); sfx.ok();
        state.draft = draftFrom(r, img); if (state.draft.kind === 'ws' && !state.draft.dur) state.draft.dur = 'يوم واحد';
        go('review', { silent: true });
        var dt = state.draft.docType;
        if (dt && dt !== state.draft.kind) {
          sfx.err(); haptic(30);
          var toWs = dt === 'ws';
          confirmBox(toWs ? 'اخترت «أمر جامعي لدورة»، لكن الكتاب مكتوب فيه «ورشة العمل».' : 'اخترت «ورشة عمل»، لكن الكتاب مكتوب فيه «الدورة التدريبية».',
            toWs ? 'تحويله إلى ورشة' : 'تحويله إلى دورة',
            function () { setKind(dt); runQR(); }, function () { runQR(); }, toWs ? 'إبقاؤه دورة' : 'إبقاؤه ورشة',
            '<div class="kalert ' + dt + '">' + kIcon(dt, 30) + '<b>' + (toWs ? 'هذا كتاب ورشة!' : 'هذا كتاب دورة!') + '</b></div>');
        } else runQR();
      }, function (e) {
        reading = null; laserStop(); if (state.screen !== 'scan') return; sfx.err();
        confirmBox('تعذّرت القراءة: ' + e.message + '. هل تريد إدخال البيانات يدوياً؟', 'إدخال يدوي', function () { state.draft = draftFrom({}, img); go('review'); }, function () { go('home', { replace: true, back: true }); });
      });
      /* لا نقرأ رمز QR تلقائياً بعد المسح — يُقرأ فقط من زرّي الاستمارة */
      function runQR() { }
      function runQR_off() {
        PG.begin().stage(0, 'جارٍ قراءة رمز QR من الكتاب…', 'البحث عن رمز قائمة المشاركين').creep(14);
        decodeQR(file).then(function (txt) {
          if (txt && (sheetInfo(txt) || /^https?:\/\//i.test(txt.trim()) && namesFromText(txt).length === 0)) { importLink(txt.trim()).then(function () { if (state.screen === 'review') render(); }, function () { PG.close(); if (state.screen === 'review') render(); }); return; }
          var names = txt ? namesFromText(txt) : [];
          if (names.length) addNames(names).then(function () { if (state.screen === 'review') render(); });
          else PG.close();
        }, function () { PG.close(); });
      }
    }, function (e) { if (e && e.cancel) { if (state.screen !== 'home') go('home', { replace: true, back: true }); return; } toast(e && e.message || 'تعذّر فتح الصورة'); });
  }

  /* ---------- Excel ---------- */
  function exportExcel(only) {
    if (!window.XLSX) { toast('مكتبة Excel غير متوفرة'); return; }
    var all = Array.isArray(only) ? only : inScope();
    if (!all.length) { toast('لا توجد دورات للتصدير'); return; }
    var head = ['ت', 'النشاط', 'العدد', 'تاريخ الكتاب', 'الاسم', 'تاريخ الإقامة', 'المدة', 'مكان الإقامة', 'عدد المحاضرين', 'أسماء المحاضرين', 'عدد الحضور', 'ذكور', 'إناث', 'التصنيف', 'مجانية/غير مجانية', 'المحرر', 'ملاحظات'];
    var widths = [5, 9, 16, 12, 42, 14, 12, 34, 10, 44, 10, 8, 8, 10, 14, 26, 24];
    var sorted = all.slice().sort(function (a, b) { var da = cDate(a), db = cDate(b); return (da ? da.key : 0) - (db ? db.key : 0); });
    function sheet(list) {
      var rows = list.map(function (c, i) { var ms = missing(c), g = gCount(c); return [i + 1, isWS(c) ? 'ورشة' : 'دورة', c.num, c.date, c.name, c.cdate, c.dur, c.place, lectCount(c), (c.lect || []).join(' ، '), num(c.att), g.m, g.f, c.cat, c.fee, edFull(c.by), ms.length ? 'ناقصة: ' + ms.join('، ') : '']; });
      var n = rows.length;
      var ws = XLSX.utils.aoa_to_sheet([head].concat(rows).concat([['', '', '', '', 'المجموع', '', '', '', '', '', '', '', '', '', '', '', '']]));
      var tr = n + 2;
      ['I', 'K', 'L', 'M'].forEach(function (col) { ws[col + tr] = { t: 'n', f: 'SUM(' + col + '2:' + col + (n + 1) + ')' }; });
      ws['D' + tr] = { t: 'n', f: 'COUNTA(E2:E' + (n + 1) + ')' };
      ws['!cols'] = widths.map(function (w) { return { wch: w }; });
      ws['!autofilter'] = { ref: 'A1:Q' + (n + 1) };
      ws['!margins'] = { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.3, footer: 0.3 };
      return ws;
    }
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, sheet(sorted), 'الكل');
    var sc = sorted.filter(function (c) { return !isWS(c); }), sw = sorted.filter(isWS);
    if (sc.length) XLSX.utils.book_append_sheet(wb, sheet(sc), 'الدورات');
    if (sw.length) XLSX.utils.book_append_sheet(wb, sheet(sw), 'الورش');
    CATS.forEach(function (k) { var l = sorted.filter(function (c) { return c.cat === k; }); if (l.length) XLSX.utils.book_append_sheet(wb, sheet(l), k); });
    var unc = sorted.filter(function (c) { return !c.cat; }); if (unc.length) XLSX.utils.book_append_sheet(wb, sheet(unc), 'بدون تصنيف');
    var att = sorted.reduce(function (a, c) { return a + num(c.att); }, 0);
    var st = [['المؤشر', 'القيمة'], ['الفترة', state.year === 'all' ? 'كل السنوات' : (state.month === 'all' ? 'سنة ' + state.year : MONTHS[state.month] + ' ' + state.year)], ['عدد الدورات', sorted.length], ['مجموع المشاركين', att], ['مجموع المحاضرين', sorted.reduce(function (a, c) { return a + lectCount(c); }, 0)], ['متوسط الحضور', sorted.length ? Math.round(att / sorted.length) : 0], [], ['التصنيف', 'عدد الدورات', 'الحضور']]
      .concat(CATS.map(function (k) { var l = sorted.filter(function (c) { return c.cat === k; }); return [k, l.length, l.reduce(function (a, c) { return a + num(c.att); }, 0)]; }))
      .concat([[], ['النشاط', 'العدد', 'المشاركون', 'ذكور', 'إناث']].concat([['الدورات', sc], ['الورش', sw], ['المجموع', sorted]].map(function (r) { var g = r[1].reduce(function (a, c) { var x = gCount(c); a.m += x.m; a.f += x.f; return a; }, { m: 0, f: 0 }); return [r[0], r[1].length, r[1].reduce(function (a, c) { return a + num(c.att); }, 0), g.m, g.f]; })))
      .concat([[], ['المحرر', 'عدد الكتب', 'الحضور']].concat(EDITORS.map(function (e) { var l = sorted.filter(function (c) { return c.by === e[0]; }); return [e[1], l.length, l.reduce(function (a, c) { return a + num(c.att); }, 0)]; })).concat([['غير محدد', sorted.filter(function (c) { return !c.by; }).length, '']]))
      .concat([[], ['نوع الدورة', 'عدد الدورات'], ['مجانية', sorted.filter(function (c) { return c.fee === 'مجانية'; }).length], ['غير مجانية', sorted.filter(function (c) { return c.fee === 'غير مجانية'; }).length], ['غير محدد', sorted.filter(function (c) { return !c.fee; }).length]]);
    var ws2 = XLSX.utils.aoa_to_sheet(st); ws2['!cols'] = [{ wch: 22 }, { wch: 16 }, { wch: 12 }, { wch: 10 }, { wch: 10 }];
    XLSX.utils.book_append_sheet(wb, ws2, 'إحصائيات');
    var L = lecturers().map(function (l) { return [l.name, l.courses.length, l.att, l.courses.map(function (c) { return c.name; }).join(' ، ')]; });
    var ws3 = XLSX.utils.aoa_to_sheet([['المحاضر', 'عدد الدورات', 'مجموع المشاركين', 'الدورات']].concat(L)); ws3['!cols'] = [{ wch: 34 }, { wch: 12 }, { wch: 16 }, { wch: 70 }];
    XLSX.utils.book_append_sheet(wb, ws3, 'المحاضرون');
    wb.Workbook = { Views: [{ RTL: true }] };
    var b64 = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });
    saveFile('wathiq-archive-' + stamp() + '.xlsx', b64, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'أرشيف الدورات — وثيق')
      .then(function () { sfx.save(); toast('تم تجهيز ملف Excel'); }, function () { toast('تعذّر تصدير الملف'); });
  }

  /* ---------- قراءة النموذج ---------- */
  /* حفظ المسودة تلقائياً: الكتاب المقروء غير المحفوظ يبقى حتى بعد الخروج أو إغلاق التطبيق */
  var K_DRAFT = 'wathiq.draft.v1', draftImg = null;
  function persistDraft() {
    if (state.screen !== 'review' || !state.draft) return;
    var d = state.draft; if (!d.name && !state.image) return;
    try { localStorage.setItem(K_DRAFT, JSON.stringify({ d: d, at: Date.now(), img: !!state.image })); } catch (e) {}
    if (state.image && draftImg !== state.image) { draftImg = state.image; idb.put('_draft', state.image.full).catch(function () {}); }
  }
  function getDraft() { try { var x = JSON.parse(localStorage.getItem(K_DRAFT) || 'null'); return x && x.d ? x : null; } catch (e) { return null; } }
  function clearDraft() { try { localStorage.removeItem(K_DRAFT); } catch (e) {} draftImg = null; idb.del('_draft').catch(function () {}); }
  function draftHTML() {
    var x = getDraft(); if (!x) return '';
    return '<div class="hdraft"><i>' + MI.doc + '</i><span><b>لديك كتاب لم يُحفظ</b><small>«' + esc(x.d.name || 'بدون اسم') + '» · ' + agoDays(x.at) + ' ' + new Date(x.at).toLocaleTimeString('ar-IQ-u-nu-latn', { hour: '2-digit', minute: '2-digit' }) + '</small></span><button class="press go" data-act="draft-go">متابعة</button><button class="press no" data-act="draft-no" aria-label="تجاهل المسودة">✕</button></div>';
  }
  function readForm() {
    var c = state.draft;
    app.querySelectorAll('[data-f]').forEach(function (el) {
      var k = el.dataset.f;
      if (k === 'lect') c.lect = el.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      else c[k] = el.value.trim();
    });
    c.num = digits(c.num); c.date = digits(c.date); c.cdate = digits(c.cdate); c.att = digits(c.att); c.lc = digits(c.lc); if (c.male !== undefined) c.male = digits(c.male); if (c.female !== undefined) c.female = digits(c.female);
  }
  function refreshTitle() {
    var c = state.draft, t = TONES[c.cat] || ['#FFFFFF', '#E8EEFB', '#1E3A8A'];
    var card = document.getElementById('title-card'), strip = document.getElementById('title-strip');
    if (!card) return;
    card.style.background = t[0]; strip.style.background = t[1]; strip.style.color = t[2];
    document.getElementById('t-cat').innerHTML = catIcon(c.cat) + esc(c.cat || 'بدون تصنيف');
    document.getElementById('t-fee').innerHTML = c.fee ? '<span class="pill ' + (c.fee === 'مجانية' ? 'free' : 'paid') + '">' + esc(c.fee) + '</span>' : '';
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K' || e.key === 'ك') && isDesk()) {
      e.preventDefault(); if (state.screen !== 'archive') go('archive');
      setTimeout(function () { var qi = document.getElementById('q'); if (qi) { qi.focus(); qi.select(); } }, 120);
    }
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button, tr[data-edit]'); if (!b || !app.contains(b)) return;
    var d = b.dataset;
    if (d.go) { if (d.ktab) state.ktab = d.ktab; else if (d.go === 'center' && state.screen !== 'center') state.ktab = 'course'; if (d.go === state.screen) { sfx.tap(); if (d.ktab) render(); return; } go(d.go); return; }
    if (suppressClick) { suppressClick = false; return; }
    if (d.edit && state.sel && state.screen === 'archive') { sfx.tap(); hap('sel'); var se = d.edit; if (state.sel[se]) delete state.sel[se]; else state.sel[se] = 1; var ce = e.target.closest('.course, .crow'); if (ce) ce.classList.toggle('picked', !!state.sel[se]); selPaint(); return; }
    if (d.fold) { sfx.tap(); hap('tick'); var fk = d.fold; state.fold = state.fold || {}; if (state.fold[fk]) delete state.fold[fk]; else state.fold[fk] = 1; var y0 = e.target.closest('[data-fold]').getBoundingClientRect().top; document.getElementById('list').innerHTML = listHTML(curList()); var nb = document.querySelector('[data-fold="' + fk + '"]'); if (nb) window.scrollBy(0, nb.getBoundingClientRect().top - y0); return; }
    if (d.sel) { selAct(d.sel); return; }
    if (d.fix) { state.fixQ = fixList().map(function (c) { return c.id; }); openCourse(d.fix); state.fixQ = state.fixQ; return; }
    if (d.edit) { openCourse(d.edit); return; }
    if (d.today) { sfx.tap(); state.sort = 'arch'; state.filter = 'الكل'; state.year = 'all'; state.month = 'all'; state.q = ''; go('archive'); return; }
    if (d.mfilter) { sfx.tap(); state.filter = d.mfilter; state.year = 'all'; state.month = 'all'; state.q = ''; go('archive'); return; }
    if (d.missing) { state.filter = 'ناقصة'; state.year = 'all'; state.month = 'all'; state.q = ''; go('archive'); return; }
    if (d.month) { var mp = d.month.split(':'); state.year = mp[0]; state.month = mp[1]; state.filter = 'الكل'; state.q = ''; go('archive'); toast('دورات ' + MONTHS[+mp[1]] + ' ' + mp[0]); return; }
    if (d.tview) { trashView(d.tview); return; }
    if (d.restore) { restoreCourse(d.restore); render(); return; }
    if (d.purge) { confirmBox('حذف هذه الدورة نهائياً؟ لا يمكن التراجع عن ذلك.', 'حذف نهائي', function () { purgeCourse(d.purge); haptic(30); sfx.back(); toast('حُذفت نهائياً'); render(); }); return; }
    if (d.glist) { sfx.tap(); genderList(d.glist); return; }
    if (d.dupopen) { var dpid = d.dupopen; confirmBox('فتح النسخة المؤرشفة؟ ستُلغى قراءة هذا الكتاب الجديد.', 'فتح المؤرشف', function () { state.image = null; openCourse(dpid); }); return; }
    if (d.filter) { sfx.tap(); state.filter = d.filter; state.fopen = false; render(); return; }
    if (d.provider) { sfx.tap(); settings.provider = d.provider; saveSettings(); render(); return; }
    if (d.by) {
      sfx.tap(); readForm(); state.draft.by = state.draft.by === d.by ? '' : d.by;
      app.querySelectorAll('[data-by]').forEach(function (x) { var on = x.dataset.by === state.draft.by; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      var sm = app.querySelector('.s5 h2 small'); if (sm) sm.textContent = state.draft.by ? 'اختيار يدوي' : 'غير محدد';
      return;
    }
    if (d.dyear) { sfx.tap(); state.dyear = +d.dyear; render(); return; }
    if (d.byf) { sfx.tap(); state.byf = d.byf; state.fopen = false; render(); return; }
    if (d.qf) { sfx.tap(); state.qf = d.qf; state.fopen = false; render(); setTimeout(function () { var qi = document.getElementById('q'); if (qi) qi.focus(); }, 120); return; }
    if (d.fee || d.cat) {
      sfx.tap(); readForm();
      if (d.fee) state.draft.fee = state.draft.fee === d.fee ? '' : d.fee; else state.draft.cat = d.cat;
      var sel = d.fee ? '[data-fee]' : '[data-cat]', val = d.fee ? state.draft.fee : state.draft.cat;
      app.querySelectorAll(sel).forEach(function (x) { var on = (x.dataset.fee || x.dataset.cat) === val; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      refreshTitle(); return;
    }
    if (d.rtype) { sfx.tap(); state.rtype = d.rtype; render(); return; }
    if (d.rscope) { sfx.tap(); state.rscope = d.rscope; render(); return; }
    if (d.lect) { state.lecturer = d.lect; go('lecturer'); return; }
    if (d.gal) { state.gkind = d.gal; state.gyear = null; if (state.screen === 'gallery') { sfx.tap(); render(); } else go('gallery'); return; }
    if (d.gyear) { sfx.nav(); state.gyear = d.gyear; render(); window.scrollTo(0, 0); return; }
    if (d.gimg) { viewImage(d.gimg); return; }
    if (d.kind) { sfx.tap(); state.kind = d.kind; settings.lastKind = d.kind; saveSettings(); render(); return; }
    if (d.dkind) { sfx.tap(); readForm(); state.draft.kind = d.dkind; if (d.dkind === 'ws' && !state.draft.dur) state.draft.dur = 'يوم واحد'; render(); return; }
    if (d.ktab) { sfx.tab(); state.ktab = d.ktab; render(); return; }
    if (d.pick) { var lbl = (b.closest('.frow') && b.closest('.frow').querySelector('label')) ? b.closest('.frow').querySelector('label').textContent : ''; if (d.pick === 'num') pickNum(); else if (d.pick === 'date' || d.pick === 'cdate') pickDate(d.pick, lbl); else pickCount(d.pick, lbl === 'الحضور' ? 'عدد الحضور' : 'عدد المحاضرين'); return; }
    if (d.step) { var st2 = d.step.split(':'), he = document.getElementById('f-' + st2[0]); if (he) { setField(st2[0], String(Math.max(0, num(he.value) + +st2[1]))); sfx.tap(); } return; }
    if (d.pflip !== undefined) {
      var pf = state.draft && state.draft.parts && state.draft.parts[+d.pflip];
      if (pf) {
        pf.g = pf.g === 'm' ? 'f' : 'm'; sfx.tap();
        b.className = 'gl ' + pf.g + ' press'; b.textContent = pf.g === 'm' ? '♂ ذكر' : '♀ أنثى';
        var gc = gCount(state.draft), gb = document.querySelectorAll('.sheet.s4 .gbox b');
        if (gb.length >= 3) { gb[0].textContent = gc.m; gb[1].textContent = gc.f; gb[2].textContent = gc.m + gc.f + gc.u; }
      }
      return;
    }
    if (d.act === 'ptoggle') { var pfo = b.closest('.pfold'); var po = !pfo.classList.contains('open'); pfo.classList.toggle('open', po); b.setAttribute('aria-expanded', po); state.plistOpen = po; sfx.tap(); return; }
    if (d.pset) { readForm(); var ps = d.pset.split(':'), pp = state.draft.parts[+ps[0]]; if (pp) { pp.g = ps[1]; state.pedit = null; sfx.tap(); render(); } return; }
    if (d.pedit !== undefined) { readForm(); state.pedit = state.pedit === +d.pedit ? null : +d.pedit; sfx.tap(); render(); return; }
    if (d.act === 'ftoggle') { sfx.tap(); var fp = document.querySelector('.fpanel'); var op = !fp.classList.contains('open'); fp.classList.toggle('open', op); b.setAttribute('aria-expanded', op); state[state.screen === 'lecturers' ? 'lfopen' : 'fopen'] = op; return; }
    if (d.ui) { sfx.tap(); settings.ui = d.ui; saveSettings(); applyUI(); render(); toast(d.ui === 'soft' ? 'تم تفعيل النمط الهادئ' : 'تمت العودة إلى النمط الكلاسيكي'); return; }
    if (d.theme) { sfx.tap(); settings.theme = d.theme; saveSettings(); applyTheme(); render(); toast(d.theme === 'seal' ? 'تمت استعادة الألوان الأصلية' : 'تم تغيير ألوان التطبيق'); return; }
    if (d.display) { sfx.tap(); settings.display = d.display; saveSettings(); applyScale(); render(); return; }
    if (d.lsort) { sfx.tap(); state.lsort = d.lsort; render(); initScrub(); return; }
    if (d.ltitle) { sfx.tap(); state.ltitle = d.ltitle; render(); initScrub(); return; }
    if (d.lmin) { sfx.tap(); state.lmin = !state.lmin; render(); initScrub(); return; }
    switch (d.act) {
      case 'camera': sfx.shutter(); document.getElementById('in-camera').click(); break;
      case 'gallery': sfx.tap(); document.getElementById('in-gallery').click(); break;
      case 'c-login': {
        var em = document.getElementById('c-email').value.trim(), pw = document.getElementById('c-pass').value;
        if (!em || !pw) { sfx.err(); toast('اكتب البريد وكلمة المرور'); break; }
        toast('جارٍ تسجيل الدخول…');
        cloud.signIn(em, pw).then(function () { sfx.ok(); toast('تم تسجيل الدخول — المزامنة مفعّلة'); render(); }, function (er) { sfx.err(); toast(er.message); });
        break;
      }
      case 'c-logout': confirmBox('تسجيل الخروج يغلق التطبيق على هذا الجهاز حتى تسجيل الدخول مرة أخرى. البيانات تبقى محفوظة في الأرشيف المشترك.', 'تسجيل الخروج', function () { cloud.signOut().then(function () { sfx.back(); render(); }); }); break;
      case 'c-push': sfx.tap(); toast('تم رفع ' + cloud.pushAll() + ' دورة'); break;
      case 'attach': sfx.tap(); document.getElementById('in-attach').click(); break;
      case 'dsearch': sfx.tap(); go('archive'); setTimeout(function () { var qi = document.getElementById('q'); if (qi) qi.focus(); }, 120); break;
      case 'manual': state.image = null; state.draft = draftFrom({}, null); go('review'); break;
      case 'parts-sync': sfx.tap(); readForm(); importLink(state.draft.sheet).then(function (n) { if (!n) toast('القائمة محدّثة'); render(); }, function (e) { if (e.message) { sfx.err(); toast(e.message); } }); break;
      case 'names-file': sfx.tap(); document.getElementById('in-names').click(); break;
      case 'qr-letter': sfx.tap(); readForm(); qrFromLetter(); break;
      case 'parts-cam': sfx.shutter(); document.getElementById('in-parts-cam').click(); break;
      case 'parts-gal': sfx.tap(); document.getElementById('in-parts').click(); break;
      case 'parts-clear': confirmBox('حذف قائمة الأسماء من هذه ' + kname(state.draft, 'الدورة', 'الورشة') + '؟', 'حذف', function () { readForm(); state.draft.parts = []; render(); }); break;
      case 'replay': showSplash(); break;
      case 'draft-go': { var dx = getDraft(); if (!dx) { render(); break; } sfx.nav(); state.draft = dx.d; state.image = null; state.attach = null;
        var openD = function () { go('review'); };
        if (dx.img) idb.get('_draft').then(function (im) { if (im) { state.image = { full: im, preview: im }; draftImg = state.image; } openD(); }, openD); else openD(); break; }
      case 'draft-no': confirmBox('تجاهل الكتاب غير المحفوظ؟ ستُحذف بياناته المقروءة.', 'تجاهل', function () { clearDraft(); sfx.back(); render(); }); break;
      case 'qclear': sfx.tap(); setQ(''); break;
      case 'mexp': sfx.tap(); state.mexp = !state.mexp; render(); break;
      case 'htoggle': sfx.tap(); state.histOpen = !state.histOpen; var hs = document.querySelector('.hist'); if (hs) { hs.classList.toggle('open', state.histOpen); hs.querySelector('.htoggle').setAttribute('aria-expanded', state.histOpen); } break;
      case 'voice': voiceSearch(); break;
      case 'cancel-scan': abortRead(); go('home'); break;
      case 'back': goBack(); break;
      case 'rescan': document.getElementById('in-camera').click(); break;
      case 'save-next': state.saveNext = true; /* falls through */
      case 'save': {
        if (d.act === 'save') state.saveNext = false;
        readForm(); var c2 = state.draft; var now = Date.now();
        if (!c2.name) { sfx.err(); toast('يرجى كتابة اسم الدورة'); document.getElementById('f-name').focus(); return; }
        var exact = exactDupOf(c2), dup = exact || dupOf(c2), replaced = false, sim = !dup && state.screen === 'review' ? similarOf(c2) : null;
        var doSave = function () {
          var rec = Object.assign({}, c2); delete rec.suggested; delete rec.doubt; rec.updatedAt = now; stamp2(rec);
          if (rec.parts && rec.parts.length) { var gc = gCount(rec); rec.male = String(gc.m); rec.female = String(gc.f); }
          if (state.attach) { rec.hasImage = true; idb.put(rec.id, state.attach.full).catch(function () { toast('تعذّر حفظ صورة الكتاب'); }); cloud.putImage(rec.id, state.attach.full); state.attach = null; }
          if (state.screen === 'review') clearDraft();
          if (state.screen === 'review' && state.image) { rec.hasImage = true; var full = state.image.full; idb.put(rec.id, full).catch(function () { rec.hasImage = false; saveCourses(); toast('تعذّر حفظ صورة الكتاب'); }); cloud.putImage(rec.id, full); state.image = null; }
          var i = courses.findIndex(function (x) { return x.id === rec.id; });
          if (i === -1) addHist(rec, { t: replaced ? 'rep' : 'new', note: replaced && exact ? '«' + (exact.name || '') + '» نُقلت إلى السلة' : '' });
          else { var chg = diffRec(courses[i], rec); rec.hist = courses[i].hist; if (chg.length) addHist(rec, { ch: chg }); }
          if (i === -1) { rec.createdAt = now; courses.push(rec); } else courses[i] = rec;
          cloud.put(rec);
          if (state.saveNext && state.screen === 'edit' && fixNext(rec) && saveCourses()) { var nx = fixNext(rec); state.saveNext = false; if (nx) { sfx.save(); hap('save'); okFx(); toast('تم الحفظ — الكتاب التالي'); var q0 = state.fixQ; openCourse(nx); state.fixQ = q0; history = ['home']; window.scrollTo(0, 0); return; } }
          if (saveCourses()) { sfx.save(); hap('save'); toast(replaced ? 'تم الحفظ — نُقلت النسخة القديمة إلى السلة' : i === -1 ? 'تم الحفظ في الأرشيف' : 'تم حفظ التعديلات'); history = ['home']; state.justId = rec.id; okFx(); go('archive', { silent: true, replace: true }); var je = document.querySelector('.just'); if (je) je.scrollIntoView({ block: 'center' }); }
        };
        if (exact && state.screen === 'review') confirmBox('يوجد في الأرشيف كتاب بالعدد والتاريخ نفسيهما (' + numParts(c2.num)[0] + ' — «' + (exact.name || '') + '»). عند الحفظ تُنقل النسخة القديمة إلى سلة المهملات.', 'حفظ واستبدال', function () { trashCourse(exact.id, true); replaced = true; doSave(); });
        else if (sim) confirmBox('يوجد كتاب باسم مشابه أُرشف ' + agoDays(archAt(sim)) + ': «' + (sim.name || '') + '» (العدد ' + (numParts(sim.num)[0] || '—') + '). قد يكون الكتاب نفسه بعدد مختلف. هل تريد حفظه مع ذلك؟', 'حفظ', doSave);
        else if (dup && state.screen === 'review') confirmBox('يوجد في الأرشيف كتاب بالعدد نفسه (' + numParts(c2.num)[0] + ' — «' + (dup && dup.name || '') + '»). هل تريد حفظه مع ذلك؟', 'حفظ', doSave); else doSave();
        break;
      }
      case 'delete': askTrash(state.editId, function () { go('archive', { silent: true, replace: true }); }); break;
      case 'empty-trash': confirmBox('حذف كل ما في السلة (' + trash.length + ') نهائياً؟ لا يمكن التراجع.', 'إفراغ السلة', function () { trash.slice().forEach(function (c) { purgeCourse(c.id); }); haptic(30); sfx.back(); toast('تم إفراغ السلة'); render(); }); break;
      case 'fclear': sfx.tap(); state.filter = 'الكل'; state.byf = 'all'; state.qf = 'all'; state.year = 'all'; state.month = 'all'; state.fopen = false; render(); break;
      case 'compact': sfx.tap(); state.compact = !state.compact; settings.compact = state.compact; saveSettings(); render(); break;
      case 'export': exportExcel(); break;
      case 'view-image': viewImage(); break;
      case 'backup': backup(); break;
      case 'restore': document.getElementById('in-restore').click(); break;
      case 'pin-on': pinSetup(); break;
      case 'pin-change': pinAsk('أدخل الرمز الحالي', function (ok) { if (ok) pinSetup(); }); break;
      case 'pin-off': pinAsk('أدخل الرمز الحالي لإيقاف القفل', function (ok) { if (ok) { delete settings.pinHash; saveSettings(); toast('تم إيقاف القفل'); render(); } }); break;
      case 'make-report': makeReport(); break;
      case 'center-report': state.rplace = 'center'; state.rscope = 'all'; state.rtype = state.rtype || 'month'; go('report', { center: true }); break;
      case 'save-settings':
        var gu = document.getElementById('s-gsurl'), gk = document.getElementById('s-gskey');
        if (gu) settings.gsUrl = gu.value.trim(); if (gk) settings.gsKey = gk.value.trim();
        if (settings.provider === 'gemini') { settings.geminiKey = document.getElementById('s-gkey').value.trim(); settings.geminiModel = document.getElementById('s-gmodel').value.trim() || DEFAULT_GEMINI; }
        else { settings.apiKey = document.getElementById('s-key').value.trim(); settings.model = document.getElementById('s-model').value.trim() || DEFAULT_MODEL; }
        saveSettings(); cloud.pushShared(); sfx.save(); toast('تم حفظ الإعدادات'); break;
    }
  });
  var draftT = null;
  document.addEventListener('input', function () { if (state.screen === 'review') { clearTimeout(draftT); draftT = setTimeout(function () { try { readForm(); } catch (er) {} persistDraft(); }, 600); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden && state.screen === 'review') { try { readForm(); } catch (er) {} persistDraft(); } });
  document.addEventListener('input', function (e) {
    if (e.target.dataset && e.target.dataset.f && state.draft && state.draft.doubt) {
      var k = e.target.dataset.f === 'lc' ? 'lect' : e.target.dataset.f; state.draft.doubt = state.draft.doubt.filter(function (x) { return x !== k; });
      var box = e.target.closest('.doubt') || (e.target.classList.contains('doubt') ? e.target : null); if (box) box.classList.remove('doubt');
    }
    if (e.target.id === 'f-lect') fitTA(e.target);
    if (e.target.id === 'lq') { state.lq = e.target.value; document.getElementById('llist').innerHTML = lecRows(lecList()); return; }
    if (e.target.id === 'q') { state.q = e.target.value; document.getElementById('list').innerHTML = listHTML(curList()); }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 's-haptic') { settings.haptic = e.target.checked; saveSettings(); if (settings.haptic) hap('save'); return; }
    if (e.target.id === 's-sound') { settings.sound = e.target.checked; saveSettings(); if (settings.sound) sfx.tap(); }
    if (e.target.id === 's-bimg') { settings.backupImages = e.target.checked; saveSettings(); }
    if (e.target.dataset && e.target.dataset.period) { if (e.target.dataset.period === 'y') { state.year = e.target.value; if (state.year === 'all') state.month = 'all'; } else state.month = e.target.value; sfx.tap(); render(); return; }
    if (e.target.dataset && e.target.dataset.sort) { state.sort = e.target.value; sfx.tap(); document.getElementById('list').innerHTML = listHTML(curList()); return; }
    if (e.target.id === 'in-restore') { var rf = e.target.files && e.target.files[0]; e.target.value = ''; if (rf) restore(rf); }
    if (e.target.id === 'in-attach') { var fa = e.target.files && e.target.files[0]; e.target.value = ''; if (fa) readImage(fa).then(function (img) { if (state.screen === 'review') state.image = img; else state.attach = img; sfx.save(); render(); toast('تم إرفاق صورة الكتاب — احفظ لتثبيتها'); }, function (er) { toast(er.message); }); return; }
    if (e.target.id === 'in-names') { var fn = e.target.files && e.target.files[0]; e.target.value = ''; importNamesFile(fn); return; }
    if (e.target.id === 'in-qr') { var fq = e.target.files && e.target.files[0]; e.target.value = ''; readQR(fq); return; }
    if (e.target.id === 'in-parts' || e.target.id === 'in-parts-cam') { var fp = e.target.files && e.target.files[0]; e.target.value = ''; readParts(fp); return; }
    if (e.target.id === 'in-camera' || e.target.id === 'in-gallery') { var f = e.target.files && e.target.files[0]; e.target.value = ''; startRead(f); }
  });

  /* ---------- صورة الكتاب ---------- */
  /* عرض كتاب محذوف قبل استرجاعه أو حذفه نهائياً (قراءة فقط) */
  function trashView(id) {
    var c = trash.find(function (x) { return x.id === id; }); if (!c) return;
    var g = gCount(c), row = function (k, v) { return v || v === 0 ? '<div class="tvr"><span>' + k + '</span><b>' + esc(String(v)) + '</b></div>' : ''; };
    openSheet('<div class="bsh"><div><b>' + (isWS(c) ? 'ورشة محذوفة' : 'دورة محذوفة') + '</b><small>للعرض فقط — استرجعها لتعديلها</small></div></div>' +
      '<div class="tview"><h3>' + esc(c.name || 'بدون اسم') + '</h3>' +
      row('العدد', numParts(c.num)[0] ? numParts(c.num)[0] + '/م.ت.م' : '') + row('تاريخ الكتاب', c.date) + row(kname(c, 'تاريخ الدورة', 'تاريخ الورشة'), c.cdate) + row('المدة', c.dur) + row('مكان الإقامة', c.place) +
      row('المحاضرون', (c.lect || []).join('، ')) + row('الحضور', num(c.att) || '') + (g.m + g.f ? row('ذكور / إناث', g.m + ' / ' + g.f) : '') + row('التصنيف', c.cat) + row('نوع الدورة', c.fee) + row('المحرر', c.by ? edFull(c.by) : '') +
      ((c.parts || []).length ? row('قائمة المشاركين', c.parts.length + ' اسماً') : '') + '</div>' +
      '<div class="tvb"><button class="press tv-img">عرض صورة الكتاب</button><button class="press t-res" data-restore="' + esc(c.id) + '">↺ استرجاع</button></div>', function (sh, close) {
      sh.querySelector('.tv-img').onclick = function () { viewImage(c.id, c); };
      sh.querySelector('.t-res').onclick = function () { close(); restoreCourse(c.id); render(); };
    });
  }
  function viewImage(id, rec) {
    var src = id ? getImage(id) : state.attach ? Promise.resolve(state.attach.full) : state.screen === 'review' && state.image ? Promise.resolve(state.image.full) : getImage(state.draft.id);
    src.then(function (data) {
      if (!data) { toast('صورة الكتاب غير متوفرة'); return; }
      var v = document.createElement('div'); v.className = 'viewer'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'صورة الكتاب الأصلية');
      var cc = rec || (id ? courses.find(function (x) { return x.id === id; }) : state.draft);
      v.innerHTML = '<button class="close press" aria-label="إغلاق">✕</button><div class="vscroll"><img src="' + data + '" alt="صورة كتاب الأمر الأصلية"></div><small>اضغط على الصورة للتكبير</small>' +
        '<button class="vsave press"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>حفظ في الاستوديو</button>';
      document.body.appendChild(v);
      v.querySelector('img').onclick = function () { this.classList.toggle('zoom'); };
      v.querySelector('.close').onclick = function () { sfx.back(); v.remove(); };
      v.querySelector('.vsave').onclick = function () { sfx.tap(); saveToGallery(data, (cc && cc.name) || 'كتاب'); };
      sfx.nav();
    }, function () { toast('تعذّر فتح الصورة'); });
  }

  /* ---------- النسخة الاحتياطية ---------- */
  function backup() {
    var withImg = settings.backupImages !== false;
    toast('جاري تجهيز النسخة…');
    (withImg ? idb.all().catch(function () { return {}; }) : Promise.resolve(null)).then(function (images) {
      var data = { app: 'wathiq', version: 2, exportedAt: new Date().toISOString(), courses: courses };
      if (images) data.images = images;
      var name = 'wathiq-backup-' + stamp() + '.json';
      return saveFile(name, utf8b64(JSON.stringify(data)), 'application/json', 'نسخة احتياطية — وثيق').then(function () {
        settings.lastBackup = new Date().toLocaleString('ar-IQ'); settings.lastBackupAt = Date.now(); saveSettings(); sfx.save(); toast('تم تجهيز النسخة الاحتياطية'); if (state.screen === 'settings') render();
      });
    }).catch(function () { sfx.err(); toast('تعذّر حفظ النسخة الاحتياطية'); });
  }
  function restore(file) {
    var fr = new FileReader();
    fr.onload = function () {
      var data; try { data = JSON.parse(fr.result); } catch (e) { sfx.err(); toast('الملف ليس نسخة احتياطية صالحة'); return; }
      if (!data || data.app !== 'wathiq' || !Array.isArray(data.courses)) { sfx.err(); toast('الملف ليس نسخة احتياطية من وثيق'); return; }
      confirmBox('استعادة ' + data.courses.length + ' دورة من نسخة ' + String(data.exportedAt || '').slice(0, 10) + '؟ تُدمج مع الدورات الحالية، والدورة الموجودة نفسها تُستبدل بنسختها المحفوظة.', 'استعادة', function () {
        data.courses.forEach(function (c) { if (!c || !c.id) return; var i = courses.findIndex(function (x) { return x.id === c.id; }); if (i === -1) courses.push(c); else courses[i] = c; cloud.put(c); });
        saveCourses();
        var imgs = data.images || {};
        Object.keys(imgs).forEach(function (k) { cloud.putImage(k, imgs[k]); });
        Promise.all(Object.keys(imgs).map(function (k) { return idb.put(k, imgs[k]); })).catch(function () {}).then(function () { sfx.save(); toast('تمت استعادة ' + data.courses.length + ' دورة'); render(); });
      });
    };
    fr.onerror = function () { toast('تعذّر قراءة الملف'); };
    fr.readAsText(file);
  }

  /* ---------- قفل التطبيق ---------- */
  function hashPin(pin) {
    var txt = 'wathiq:' + pin;
    if (window.crypto && crypto.subtle) return crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)).then(function (b) { return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join(''); });
    var h = 5381; for (var i = 0; i < txt.length; i++) h = ((h << 5) + h + txt.charCodeAt(i)) | 0; return Promise.resolve('d' + (h >>> 0).toString(16));
  }
  function pinPad(title, sub, onDone, cancellable, onDigit) {
    var old = document.querySelector('.lock'); if (old) old.remove();
    var el = document.createElement('div'); el.className = 'lock'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', title);
    var val = '';
    el.innerHTML = '<img src="img/clc-white.png" alt="" width="76" height="76"><b>' + esc(title) + '</b><small>' + esc(sub || '') + '</small><div class="dots" aria-live="polite"></div>' +
      '<div class="keys">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', cancellable ? 'إلغاء' : '', '0', '⌫'].map(function (k) { return k ? '<button class="press" data-k="' + k + '">' + k + '</button>' : '<span></span>'; }).join('') + '</div>' +
      (onDigit ? '' : '<button class="ok press" data-k="ok">تأكيد</button>');
    var dots = el.querySelector('.dots');
    var draw = function () { dots.textContent = val.replace(/./g, '●') || ' '; };
    draw();
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return; var k = b.dataset.k; sfx.tap();
      if (k === '⌫') val = val.slice(0, -1);
      else if (k === 'إلغاء') { el.remove(); onDone(null); return; }
      else if (k === 'ok') { if (val.length < 4) { toast('الرمز من 4 إلى 6 أرقام'); return; } onDone(val, el); return; }
      else if (val.length < 6) val += k;
      draw();
      if (onDigit && /^\d$/.test(k)) onDigit(val);
    };
    document.body.appendChild(el);
    return { shake: function () { val = ''; draw(); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); sfx.err(); }, close: function () { el.remove(); } };
  }
  function pinSetup() {
    var first;
    var pad = pinPad('رمز جديد', 'اكتب رمزاً من 4 إلى 6 أرقام', function step(v) {
      if (v === null) return;
      if (!first) { first = v; pad.close(); pad = pinPad('أعد كتابة الرمز', 'للتأكيد', step, true); return; }
      if (v !== first) { first = null; pad.close(); toast('الرمزان غير متطابقين، أعد المحاولة'); pad = pinPad('رمز جديد', 'اكتب رمزاً من 4 إلى 6 أرقام', step, true); return; }
      hashPin(v).then(function (h) { settings.pinHash = h; settings.pinLen = v.length; saveSettings(); pad.close(); sfx.save(); toast('تم تفعيل القفل. احتفظ بنسخة احتياطية، فلا يمكن استرجاع الرمز إن نُسي.'); render(); });
    }, true);
  }
  function autoCheck(getPad, onOk) {
    var busy = false;
    return function (v) {
      if (v.length < 4 || busy) return;
      if (settings.pinLen && v.length < settings.pinLen) return;
      busy = true;
      hashPin(v).then(function (h) {
        busy = false;
        if (h === settings.pinHash) { getPad().close(); onOk(); }
        else if (v.length >= (settings.pinLen || 6)) { getPad().shake(); }
      });
    };
  }
  function pinAsk(title, cb) {
    var pad = pinPad(title, '', function (v) { if (v === null) cb(false); }, true, autoCheck(function () { return pad; }, function () { cb(true); }));
  }
  var locked = false;
  function lockApp() {
    if (!settings.pinHash || locked) return;
    locked = true;
    var pad = pinPad('وثيق مقفل', 'أدخل رمز الدخول', function () {}, false, autoCheck(function () { return pad; }, function () { locked = false; sfx.ok(); }));
  }

  /* ---------- تقرير PDF ---------- */
  function makeReport() {
    if (!window.jspdf || !window.html2canvas) { toast('مكتبة التقارير غير متوفرة في هذه النسخة'); return; }
    var y = +document.getElementById('r-y').value, pEl = document.getElementById('r-p'), t = state.rtype === 'year' ? 'year' : 'month', pv = t === 'month' && pEl ? +pEl.value : 0, sc = state.rscope || 'all';
    var list = courses.filter(function (c) {
      if (state.rplace === 'center' && !inCenter(c)) return false;
      if (sc === 'course' && isWS(c)) return false;
      if (sc === 'ws' && !isWS(c)) return false;
      var d = cDate(c); if (!d || d.y !== y) return false;
      return t === 'month' ? d.m === pv : true;
    }).sort(function (a, b) { return (isWS(a) - isWS(b)) || (cDate(a).key - cDate(b).key); });
    var label = t === 'month' ? 'شهر ' + MONTHS[pv] + ' ' + y : 'سنة ' + y;
    var what = sc === 'course' ? 'دورات' : sc === 'ws' ? 'ورش' : 'دورات أو ورش';
    if (!list.length) { sfx.err(); toast('لا توجد ' + what + ' في ' + label); return; }
    toast('جارٍ تجهيز معاينة التقرير…');
    var R = reportData(list, label, y, pv, sc);
    /* صفوف الجدول: عناوين الأقسام ومجاميعها عند «دورات + ورش» */
    var items = [];
    if (sc === 'all') {
      [['الدورات التدريبية', list.filter(function (c) { return !isWS(c); })], ['ورش العمل', list.filter(isWS)]].forEach(function (g) {
        if (!g[1].length) return;
        items.push({ sec: g[0] + ' (' + g[1].length + ')' });
        g[1].forEach(function (c) { items.push({ c: c }); });
        items.push({ sub: 'مجموع ' + g[0], s: R.sum(g[1]) });
      });
      items.push({ tot: 'المجموع العام', s: R.tot, n: list.length });
    } else {
      list.forEach(function (c) { items.push({ c: c }); });
      items.push({ tot: 'المجموع', s: R.tot, n: list.length });
    }
    var pages = [[]], per = 15;
    for (var i = 0; i < items.length; i += per) pages.push(items.slice(i, i + per));
    if (pages.length > 2 && pages[pages.length - 1].length === 1 && pages[pages.length - 1][0].tot) pages[pages.length - 2].push(pages.pop()[0]);
    var stage = document.createElement('div'); stage.className = 'rstage'; document.body.appendChild(stage);
    var n0 = 0, T = R.tot;
    var boxes = (sc === 'all' ? [['الدورات', T.c], ['الورش', T.w]] : [[sc === 'ws' ? 'الورش' : 'الدورات', list.length]]).concat([['المشاركون', T.att], ['ذكور', T.m], ['إناث', T.f], ['المحاضرون', T.lec]]);
    var sumRow = function (cls, lbl, S, n) { return '<tr class="' + cls + '"><td colspan="4">' + esc(lbl) + '</td><td>' + S.lec + '</td><td>' + S.att + '</td><td>' + S.m + '</td><td>' + S.f + '</td><td colspan="3">' + (n != null ? n + ' ' + (sc === 'ws' ? 'ورشة' : sc === 'course' ? 'دورة' : 'نشاط') : '') + '</td></tr>'; };
    stage.innerHTML = pages.map(function (rows, pi) {
      var summary = pi === 0 ? '<h1>' + R.title + '</h1><h2>' + esc(label) + '</h2>' +
        '<div class="rsum n' + boxes.length + '">' + boxes.map(function (k) { return '<div><small>' + k[0] + '</small><b>' + k[1] + '</b></div>'; }).join('') + '</div>' +
        '<p class="rcat">التصنيف: ' + esc(R.catLine) + ' &nbsp;·&nbsp; مجانية: ' + T.free + ' · غير مجانية: ' + T.paid + '</p>' + reportCharts(list, T, sc) : '';
      var table = !rows.length ? '' : '<table><thead><tr>' + R.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.map(function (it) {
          if (it.sec) return '<tr class="sec"><td colspan="11">' + esc(it.sec) + '</td></tr>';
          if (it.sub) return sumRow('sub', it.sub, it.s);
          if (it.tot) return sumRow('tot', it.tot, it.s, it.n);
          n0++; var r = R.row(it.c, n0); return '<tr>' + r.map(function (v, k) { return '<td' + (k === 1 ? ' class="nm"' : '') + '>' + esc(String(v)) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table>';
      var foot = (pi === pages.length - 1 ? '<div class="rsign"><div><small>مسؤول شعبة التدريب</small><span>التوقيع: ....................</span></div><div><small>مدير مركز التعليم المستمر</small><span>التوقيع: ....................</span></div></div>' : '') +
        '<div class="rfoot"><span>صدر من تطبيق وثيق بتاريخ ' + R.today + '</span><span>صفحة ' + (pi + 1) + ' من ' + pages.length + '</span></div>';
      return '<div class="rpage lh">' + summary + table + foot + '</div>';
    }).join('');
    R.items = items;
    var imgs = Array.from(stage.querySelectorAll('img'));
    Promise.all(imgs.map(function (im) { return im.complete ? 1 : new Promise(function (r) { im.onload = im.onerror = r; }); })).then(function () {
      return (document.fonts && document.fonts.ready) || 1;
    }).then(function () {
      var els = Array.from(stage.querySelectorAll('.rpage')), shots = [];
      return els.reduce(function (p, el) {
        return p.then(function () { return window.html2canvas(el, { scale: 2, backgroundColor: '#ffffff' }); }).then(function (cv) { shots.push(cv.toDataURL('image/jpeg', 0.9)); });
      }, Promise.resolve()).then(function () { return shots; });
    }).then(function (shots) { stage.remove(); previewReport(shots, R); }, function () { stage.remove(); sfx.err(); toast('تعذّر إنشاء التقرير'); });
  }
  /* مخططات النسب في التقرير: أشرطة مقسّمة وقوائم نسبية بمكوّنات CSS لتظهر كما هي في ملف PDF */
  /* إحصائيات التقرير بنفس نمط تبويب الإحصائيات: لوحات بإطار كحلي وذهبي، جدول الذكور والإناث، وأشرطة لكل تصنيف */
  function reportCharts(list, T, sc) {
    var pct = function (v, t) { return t ? Math.round(v / t * 100) : 0; };
    var panel = function (title, body, wide) { return '<div class="rpx' + (wide ? ' wide' : '') + '"><div class="rpx-in"><h3><i></i>' + esc(title) + '</h3>' + body + '</div></div>'; };
    var gsum = function (L) { return L.reduce(function (a, c) { var x = gCount(c); a.m += x.m; a.f += x.f; a.att += num(c.att); return a; }, { m: 0, f: 0, att: 0 }); };
    var row = function (lbl, L, tot) { var g = gsum(L); return '<tr' + (tot ? ' class="t"' : '') + '><td>' + lbl + '</td><td>' + L.length + '</td><td>' + g.att + '</td><td class="m">' + g.m + '</td><td class="f">' + g.f + '</td></tr>'; };
    var C = list.filter(function (c) { return !isWS(c); }), W = list.filter(isWS), gT = T.m + T.f;
    var tbl = '<table class="rpx-t"><tr><th></th><th>العدد</th><th>المشاركون</th><th>♂ ذكور</th><th>♀ إناث</th></tr>' +
      (sc !== 'ws' ? row('الدورات', C) : '') + (sc !== 'course' ? row('الورش', W) : '') + row('المجموع', list, 1) + '</table>' +
      (gT ? '<div class="rpx-g"><i style="width:' + pct(T.m, gT) + '%"></i></div><p class="rpx-n">' + pct(T.m, gT) + '٪ ذكور · ' + pct(T.f, gT) + '٪ إناث — من ' + gT + ' مشاركاً حُدد جنسهم</p>' : '<p class="rpx-n">لم يُسجّل عدد الذكور والإناث بعد</p>');
    var bars = function (pairs) {
      var max = Math.max.apply(null, [1].concat(pairs.map(function (p) { return p[1]; }))), tot = pairs.reduce(function (a, p) { return a + p[1]; }, 0);
      return pairs.length ? pairs.map(function (p) { return '<div class="rpx-b"><span>' + esc(p[0]) + '</span><span class="tr"><i style="width:' + Math.max(4, Math.round(p[1] / max * 100)) + '%"></i></span><b>' + p[1] + '</b><em>' + pct(p[1], tot) + '٪</em></div>'; }).join('') : '<p class="rpx-n">لا توجد بيانات</p>';
    };
    var cnt = function (k, v) { return list.filter(function (c) { return (c[k] || '') === v; }).length; };
    return '<div class="rpxs">' + panel(sc === 'ws' ? 'الورش — ذكور وإناث' : sc === 'course' ? 'الدورات — ذكور وإناث' : 'الدورات والورش — ذكور وإناث', tbl, 1) +
      panel('حسب التصنيف', bars(CATS.map(function (k) { return [k, cnt('cat', k)]; }).filter(function (p) { return p[1]; }))) +
      panel('حسب نوع الدورة', bars([['مجانية', cnt('fee', 'مجانية')], ['غير مجانية', cnt('fee', 'غير مجانية')], ['غير محدد', cnt('fee', '')]].filter(function (p) { return p[1]; }))) + '</div>';
  }
  function reportData(list, label, y, pv, sc) {
    var sum = function (L) { var t = { c: 0, w: 0, att: 0, m: 0, f: 0, lec: 0, free: 0, paid: 0 }; L.forEach(function (c) { var g = gCount(c); if (isWS(c)) t.w++; else t.c++; t.att += num(c.att); t.m += g.m; t.f += g.f; t.lec += lectCount(c); if (c.fee === 'مجانية') t.free++; if (c.fee === 'غير مجانية') t.paid++; }); return t; };
    var tot = sum(list);
    var d = new Date();
    return {
      list: list, label: label, tot: tot, sum: sum, scope: sc || 'all',
      title: state.rplace === 'center' ? 'تقرير دورات مركز التعليم المستمر' : sc === 'course' ? 'تقرير الدورات التدريبية' : sc === 'ws' ? 'تقرير ورش العمل' : 'تقرير الدورات والورش التدريبية',
      file: 'wathiq-' + (state.rplace === 'center' ? 'center-' : '') + (sc === 'course' ? 'courses' : sc === 'ws' ? 'workshops' : 'report') + '-' + y + (pv ? '-' + pv : ''),
      today: d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate(),
      catLine: CATS.map(function (k) { var n = list.filter(function (c) { return c.cat === k; }).length; return n ? k + ': ' + n : ''; }).filter(Boolean).join(' · ') || '—',
      head: ['ت', 'الاسم', 'النشاط', 'التاريخ', 'المحاضرون', 'الحضور', 'ذكور', 'إناث', 'التصنيف', 'النوع', 'المحرر'],
      row: function (c, n) { var g = gCount(c); return [n, c.name || '', isWS(c) ? 'ورشة' : 'دورة', c.cdate || '', lectCount(c), num(c.att), g.m, g.f, c.cat || '—', c.fee || '—', c.by || '—']; }
    };
  }
  function previewReport(shots, R) {
    sfx.printer(3);
    var v = document.createElement('div'); v.className = 'rprev'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'معاينة التقرير');
    v.innerHTML = '<div class="rp-top"><button class="rp-x press" aria-label="إغلاق">✕</button><div><b>معاينة التقرير</b><small>' + esc(R.label) + ' · ' + shots.length + (shots.length > 1 ? ' صفحات' : ' صفحة') + '</small></div></div>' +
      '<div class="rp-pages">' + shots.map(function (s, i) { return '<img src="' + s + '" alt="صفحة ' + (i + 1) + ' من التقرير">'; }).join('') + '</div>' +
      '<div class="rp-acts"><button class="rp-pdf press">حفظ PDF</button><button class="rp-xls press">حفظ Excel</button></div>';
    /* الورقة تخرج من الطابعة */
    var pr = document.createElement('div'); pr.className = 'printer'; pr.setAttribute('aria-hidden', 'true');
    pr.innerHTML = '<div class="pr-paper"><img src="' + shots[0] + '" alt=""></div><div class="pr-body"><i class="pr-slot"></i><i class="pr-led"></i><span>جارٍ الطباعة…</span></div>';
    var pw = Math.min(innerWidth - 20, 560), ppw = Math.round(pw * 0.86); pr.style.setProperty('--pw', pw + 'px'); pr.style.setProperty('--ppw', ppw + 'px'); pr.style.setProperty('--pph', Math.round(Math.min(ppw * 1.414, innerHeight * 0.66)) + 'px');
    v.classList.add('printing'); v.appendChild(pr);
    document.body.appendChild(v);
    setTimeout(function () { pr.classList.add('out'); v.classList.remove('printing'); setTimeout(function () { pr.remove(); }, 700); }, 3100);
    v.querySelector('.rp-x').onclick = function () { sfx.back(); v.remove(); };
    v.querySelector('.rp-pdf').onclick = function () {
      var pdf = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' }), W = pdf.internal.pageSize.getWidth(), H = pdf.internal.pageSize.getHeight();
      shots.forEach(function (s, i) { if (i) pdf.addPage(); pdf.addImage(s, 'JPEG', 0, 0, W, H); });
      var b64 = pdf.output('datauristring').split(',')[1];
      Promise.resolve(saveFile(R.file + '.pdf', b64, 'application/pdf', 'تقرير — ' + R.label)).then(function () { sfx.save(); toast('تم حفظ التقرير PDF'); }, function () { sfx.err(); toast('تعذّر الحفظ'); });
    };
    v.querySelector('.rp-xls').onclick = function () {
      if (!window.XLSX) { toast('مكتبة Excel غير متوفرة'); return; }
      var T = R.tot, n0 = 0, top = [['جامعة الأنبار — مركز التعليم المستمر — شعبة التدريب'], [R.title + ' — ' + R.label], [],
        (R.scope === 'all' ? ['الدورات', T.c, 'الورش', T.w] : [R.scope === 'ws' ? 'الورش' : 'الدورات', R.list.length, '', '']).concat(['المشاركون', T.att, 'ذكور', T.m, 'إناث', T.f]), ['المحاضرون', T.lec, 'مجانية', T.free, 'غير مجانية', T.paid, 'التصنيف', R.catLine], [], R.head];
      var body = R.items.map(function (it) {
        if (it.sec) return [it.sec];
        if (it.sub || it.tot) return ['', it.sub || it.tot, '', '', it.s.lec, it.s.att, it.s.m, it.s.f, it.n != null ? it.n : '', '', ''];
        n0++; return R.row(it.c, n0);
      });
      var aoa = top.concat(body), ws = XLSX.utils.aoa_to_sheet(aoa), last = aoa.length;
      ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 10 } }, { s: { r: 1, c: 0 }, e: { r: 1, c: 10 } }].concat(body.map(function (r, i) { return r.length === 1 ? { s: { r: top.length + i, c: 0 }, e: { r: top.length + i, c: 10 } } : null; }).filter(Boolean));
      ws['!cols'] = [5, 40, 8, 12, 10, 9, 8, 8, 10, 12, 9].map(function (w) { return { wch: w }; });
      ws['!autofilter'] = { ref: 'A7:K' + last };
      var wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
      XLSX.utils.book_append_sheet(wb, ws, 'التقرير');
      var b64 = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });
      Promise.resolve(saveFile(R.file + '.xlsx', b64, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'تقرير — ' + R.label)).then(function () { sfx.save(); toast('تم حفظ التقرير Excel'); }, function () { sfx.err(); toast('تعذّر الحفظ'); });
    };
  }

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
      '<g class="sp-slide"><rect class="sp-tail" x=".45" y="1" width=".55" height="1.4" fill="#3E6BE0" stroke="#8FB0FF" stroke-width=".04"/></g></g></svg>' +
      '<div class="sp-menu"><div>waTheq</div><div>SHARE</div><div style="color:#8E9AC2">EDIT</div></div>' +
      '<div class="brand"><b>وثيق</b><small>WATHIQ</small></div><button class="skip">تخطي</button>';
    document.body.appendChild(el);
    sfx.intro();
    var done = function () { if (el.parentNode) el.remove(); };
    el.querySelector('.skip').onclick = function () { sfx.tap(); done(); };
    setTimeout(done, 3600);
  }

  /* ---------- شريط الحروف للمحاضرين ---------- */
  function letterColor(t) {
    var stops = [[76, 175, 80], [226, 181, 68], [196, 110, 50], [126, 87, 194]], seg = t * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(seg)), f = seg - i;
    var c = stops[i].map(function (v, k) { return Math.round(v + (stops[i + 1][k] - v) * f); });
    return 'rgb(' + c.join(',') + ')';
  }
  function initScrub() {
    var sc = document.querySelector('.scrub'); if (!sc) return; if (sc.parentNode !== app) app.appendChild(sc);
    var rail = sc.querySelector('.rail'), knob = sc.querySelector('.knob'), big = sc.querySelector('.big'), glow = sc.querySelector('.glow');
    var present = Array.from(rail.querySelectorAll('i.has')).map(function (el) { return ABC.indexOf(el.textContent); });
    var cur = -1, dragging = false;
    function place(idx, scroll) {
      var r = rail.getBoundingClientRect(), y = idx / (ABC.length - 1) * r.height, col = letterColor(idx / (ABC.length - 1));
      knob.style.top = y + 'px'; glow.style.top = y + 'px'; big.style.top = y + 'px';
      big.textContent = ABC[idx]; big.style.color = col; glow.style.setProperty('--c', col); rail.style.setProperty('--c', col);
      sc.setAttribute('aria-valuetext', ABC[idx]);
      Array.from(rail.children).forEach(function (el, k) { el.classList.toggle('near', Math.abs(k - idx) <= 1); });
      if (idx !== cur) {
        cur = idx;
        if (scroll) {
          blip(700 + idx * 22, 0, 0.012, 0.05);
          var target = null; for (var k = idx; k < ABC.length && !target; k++) target = document.getElementById('L-' + ABC[k]);
          for (k = idx - 1; k >= 0 && !target; k--) target = document.getElementById('L-' + ABC[k]);
          if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 110);
        }
      }
    }
    function fromY(cy) { var r = rail.getBoundingClientRect(); return Math.max(0, Math.min(ABC.length - 1, Math.round((cy - r.top) / r.height * (ABC.length - 1)))); }
    sc.addEventListener('pointerdown', function (e) { dragging = true; sc.classList.add('active'); sc.setPointerCapture(e.pointerId); place(fromY(e.clientY), true); e.preventDefault(); });
    sc.addEventListener('pointermove', function (e) { if (dragging) place(fromY(e.clientY), true); });
    var end = function () { dragging = false; sc.classList.remove('active'); };
    sc.addEventListener('pointerup', end); sc.addEventListener('pointercancel', end);
    sc.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { place(Math.max(0, Math.min(ABC.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1))), true); e.preventDefault(); } });
    place(present.length ? present[0] : 0, false);
  }

  /* ---------- الإيماءات: ضغطة مطوّلة وسحب البطاقة والسحب للتحديث ---------- */
  var suppressClick = false, pulling = false;
  (function () {
    var lp = null, card = null, sx = 0, sy = 0, dx = 0, mode = '', fired = false, swbg = null;
    /* طبقة خلف البطاقة تنكشف عند السحب: السلة يميناً وصورة الكتاب يساراً */
    function makeBg(c) {
      var par = c.parentNode; if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      var b = document.createElement('div'); b.className = 'swbg' + (c.classList.contains('crow') ? ' row' : '');
      b.style.top = c.offsetTop + 'px'; b.style.left = c.offsetLeft + 'px'; b.style.width = c.offsetWidth + 'px'; b.style.height = c.offsetHeight + 'px';
      b.innerHTML = '<span class="si-trash">' + MI.trash + '<small>السلة</small></span><span class="si-img"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg><small>صورة الكتاب</small></span>';
      par.insertBefore(b, c); c.style.zIndex = '2'; return b;
    }
    var ptr = null, py = 0, pd = 0;
    function endCard() {
      if (!card) return;
      var c = card, id = c.dataset.edit, bg = swbg; card = null; swbg = null; clearTimeout(lp);
      c.style.transition = 'transform .25s ease'; c.style.transform = ''; c.classList.remove('sw-l', 'sw-r');
      if (bg) bg.classList.remove('l', 'r', 'go');
      setTimeout(function () { c.style.transition = ''; c.style.zIndex = ''; if (bg) bg.remove(); }, 260);
      if (mode === 'swipe') {
        suppressClick = true; setTimeout(function () { suppressClick = false; }, 400);
        if (dx < -90) askTrash(id); else if (dx > 90) viewImage(id);
      }
      mode = '';
    }
    document.addEventListener('touchstart', function (e) {
      var t = e.target, c = t.closest && t.closest('.course, .crow');
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; fired = false;
      if (c && app.contains(c) && !state.sel && (state.screen === 'archive' || state.screen === 'lecturer')) {
        card = c; mode = '';
        lp = setTimeout(function () { if (!mode && card) { mode = 'menu'; fired = true; suppressClick = true; setTimeout(function () { suppressClick = false; }, 700); var id = card.dataset.edit; card = null; courseMenu(id); } }, 520);
      }
      if ((state.screen === 'home' || state.screen === 'archive') && window.scrollY <= 0 && !document.querySelector('.psheet, .viewer, .cropper, #modal.show')) { py = sy; pd = 0; pulling = 'ready'; } else pulling = false;
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      var x = e.touches[0].clientX, y = e.touches[0].clientY, mx = x - sx, my = y - sy;
      if (card) {
        if (!mode && (Math.abs(mx) > 8 || Math.abs(my) > 8)) { clearTimeout(lp); mode = Math.abs(mx) > Math.abs(my) * 1.3 ? 'swipe' : 'scroll'; }
        if (mode === 'swipe') {
          dx = Math.max(-140, Math.min(140, mx)); card.style.transform = 'translateX(' + dx + 'px)';
          var l = dx < -90, r = dx > 90; if ((l || r) && !fired) { fired = true; haptic(10); } if (!l && !r) fired = false;
          card.classList.toggle('sw-l', l); card.classList.toggle('sw-r', r);
          if (!swbg) swbg = makeBg(card);
          swbg.classList.toggle('l', dx < 0); swbg.classList.toggle('r', dx > 0); swbg.classList.toggle('go', l || r);
        }
      }
      if (pulling && my > 0 && Math.abs(my) > Math.abs(mx) && window.scrollY <= 0 && mode !== 'swipe') {
        pulling = 'on'; pd = Math.min(110, my * 0.5);
        if (!ptr) { ptr = document.createElement('div'); ptr.className = 'ptr'; ptr.innerHTML = '<svg viewBox="0 0 40 40" width="28" height="28"><defs><clipPath id="ptrC"><rect class="ptr-lv" x="0" y="40" width="40" height="40"/></clipPath></defs><path d="M20 4L36 20 20 36 4 20Z" fill="#E9C766" clip-path="url(#ptrC)"/><path d="M20 4L36 20 20 36 4 20Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 14l6 6-6 6-6-6Z" fill="currentColor"/></svg>'; document.body.appendChild(ptr); }
        ptr.style.transform = 'translate(-50%,' + pd + 'px) rotate(' + pd * 3.2 + 'deg)'; ptr.classList.toggle('arm', pd >= 70); var lv = ptr.querySelector('.ptr-lv'); if (lv) lv.setAttribute('y', String(40 - 40 * Math.min(1, pd / 70)));
      }
    }, { passive: true });
    document.addEventListener('touchend', function () {
      endCard();
      if (pulling === 'on' && ptr) {
        var el = ptr; ptr = null;
        if (pd >= 70) {
          haptic(10); el.classList.add('spin'); el.style.transform = 'translate(-50%,60px)';
          var done = function (msg) { el.classList.remove('spin'); el.style.transform = 'translate(-50%,-60px)'; setTimeout(function () { el.remove(); }, 300); if (msg) toast(msg); };
          var t = setTimeout(function () { done('تعذّرت المزامنة الآن — تحقق من الإنترنت'); }, 12000);
          if (!cloud.resync(function () { clearTimeout(t); sfx.ok(); done('✓ تمت المزامنة · ' + courses.length + ' دورة'); render(); })) { clearTimeout(t); setTimeout(function () { done('المزامنة غير مفعّلة — سجّل الدخول من الإعدادات'); }, 500); }
        } else { el.style.transform = 'translate(-50%,-60px)'; setTimeout(function () { el.remove(); }, 300); }
      }
      pulling = false;
    }, { passive: true });
    document.addEventListener('touchcancel', function () { endCard(); pulling = false; if (ptr) { ptr.remove(); ptr = null; } }, { passive: true });
    document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('.course, .crow')) e.preventDefault(); });
    /* الترويسة المصغّرة عند التمرير */
    var tk = false;
    window.addEventListener('scroll', function () { if (tk) return; tk = true; requestAnimationFrame(function () { tk = false; document.body.classList.toggle('scrolled', window.scrollY > 150); }); }, { passive: true });
  })();

  /* ---------- التنقل بالسحب بين التبويبات ---------- */
  (function () {
    var TABS = ['home', 'archive', 'stats', 'settings'], sx = 0, sy = 0, ok = false;
    document.addEventListener('touchstart', function (e) {
      var t = e.target;
      ok = TABS.indexOf(state.screen) !== -1 && !document.querySelector('.lock, .viewer, .splash, #modal.show') && !t.closest('input, textarea, select, .chips, .scrub, .course, .crow');
      if (ok) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
    }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (!ok) return; ok = false;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
      var i = TABS.indexOf(state.screen) + (dx > 0 ? 1 : -1);
      if (i >= 0 && i < TABS.length) go(TABS[i]);
    }, { passive: true });
  })();

  /* ---------- البدء ---------- */
  var booted = false;
  function boot() { if (booted) return; booted = true; render(); purgeOld(); cloud.init(); }
  hydrate().then(boot, boot); setTimeout(boot, 4000);
  document.addEventListener('focusout', function () { setTimeout(cloud.flush, 300); });
  applyTheme(); applyDark(); applyUI(); applyScale(); window.addEventListener('resize', applyScale);
  /* الافتتاحية تبدأ كاملة بعد انتهاء التحقق من الحساب */
  if (document.querySelector('.gate')) splashWait = true; else showSplash();
  var P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.App) P.App.addListener('backButton', function () {
    var vw = document.querySelector('.viewer'); if (vw) { vw.remove(); return; }
    var cr = document.querySelector('.cropper'); if (cr) { if (cr.cancel) cr.cancel(); else cr.remove(); return; }
    var rp = document.querySelector('.rprev'); if (rp) { sfx.back(); rp.remove(); return; }
    if (document.querySelector('.pov')) return;
    var sh = document.querySelector('.psheet'); if (sh) { sh.remove(); return; }
    if (document.querySelector('.lock')) return;
    if (!goBack()) P.App.exitApp();
  });
  lockApp();
  var hiddenAt = 0;
  document.addEventListener('visibilitychange', function () { if (document.hidden) hiddenAt = Date.now(); else if (hiddenAt && Date.now() - hiddenAt > 60000) lockApp(); });
  if (P && P.StatusBar) { try { P.StatusBar.setBackgroundColor({ color: '#2F4FA3' }); P.StatusBar.setStyle({ style: 'DARK' }); } catch (e) {} }
})();
