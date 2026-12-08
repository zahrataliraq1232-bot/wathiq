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
