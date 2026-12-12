// ينسخ مكتبة Excel والخطوط من node_modules إلى مجلد www قبل بناء التطبيق
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const copy = (from, to) => {
  const src = path.join(root, 'node_modules', from);
  const dst = path.join(root, 'www', to);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  console.log('copied', from, '->', to);
};
copy('xlsx/dist/xlsx.full.min.js', 'lib/xlsx.full.min.js');
copy('jspdf/dist/jspdf.umd.min.js', 'lib/jspdf.umd.min.js');
copy('html2canvas/dist/html2canvas.min.js', 'lib/html2canvas.min.js');
try { copy('jsqr/dist/jsQR.js', 'lib/jsQR.js'); } catch (e) { console.warn('jsQR not found:', e.message); }
// مكتبة Firebase للمزامنة بين الأجهزة (نسخ compat تعمل دون أدوات تجميع)
for (const f of ['firebase-app-compat.js', 'firebase-auth-compat.js', 'firebase-firestore-compat.js']) {
  const base = path.join(root, 'node_modules', 'firebase');
  const find = (dir, depth) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isFile() && e.name === f) return full;
      if (e.isDirectory() && depth < 3 && e.name !== 'node_modules') { const r = find(full, depth + 1); if (r) return r; }
    }
    return null;
  };
  const src = fs.existsSync(path.join(base, f)) ? path.join(base, f) : find(base, 0);
  if (!src) throw new Error('Firebase file not found: ' + f);
  fs.mkdirSync(path.join(root, 'www', 'lib'), { recursive: true });
  fs.copyFileSync(src, path.join(root, 'www', 'lib', f));
  console.log('copied', path.relative(root, src), '-> lib/' + f);
}
for (const w of [400, 500, 600, 700]) {
  try {
    copy(`@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-${w}-normal.woff2`, `fonts/plex-${w}.woff2`);
  } catch (e) {
    console.warn('font not found, system font will be used:', w);
  }
}

// مفتاح توقيع ثابت حتى تُثبَّت التحديثات فوق النسخة السابقة دون حذفها
try {
  const os = require('os');
  const dir = path.join(os.homedir(), '.android');
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(path.join(root, 'signing', 'debug.keystore'), path.join(dir, 'debug.keystore'));
  console.log('fixed signing key installed');
} catch (e) { console.warn('signing key not installed:', e.message); }
