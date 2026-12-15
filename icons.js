// يُشغَّل بعد "npx cap sync": يضع أيقونة وثيق ويثبّت مفتاح التوقيع في مشروع أندرويد
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const res = path.join(root, 'android', 'app', 'src', 'main', 'res');

async function icons() {
  let sharp;
  try { sharp = require('sharp'); } catch (e) { console.warn('sharp not available, keeping generated icons'); return; }
  const src = path.join(root, 'assets', 'icon-only.png');
  const srcR = fs.existsSync(path.join(root, 'assets', 'icon-round.png')) ? path.join(root, 'assets', 'icon-round.png') : src;
  const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [d, s] of Object.entries(sizes)) {
    const dir = path.join(res, 'mipmap-' + d);
    fs.mkdirSync(dir, { recursive: true });
    const sq = Buffer.from(`<svg width="${s}" height="${s}"><rect width="${s}" height="${s}" rx="${Math.round(s * 0.22)}"/></svg>`);
    const rd = Buffer.from(`<svg width="${s}" height="${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2}"/></svg>`);
    await sharp(src).resize(s, s).composite([{ input: sq, blend: 'dest-in' }]).png().toFile(path.join(dir, 'ic_launcher.png'));
    await sharp(srcR).resize(s, s).composite([{ input: rd, blend: 'dest-in' }]).png().toFile(path.join(dir, 'ic_launcher_round.png'));
    await sharp(src).resize(Math.round(s * 2.25), Math.round(s * 2.25)).png().toFile(path.join(dir, 'ic_launcher_foreground.png'));
  }
  fs.rmSync(path.join(res, 'mipmap-anydpi-v26'), { recursive: true, force: true });
  console.log('Wathiq launcher icons installed');
}

function signing() {
  const gradle = path.join(root, 'android', 'app', 'build.gradle');
  if (!fs.existsSync(gradle)) return;
  let g = fs.readFileSync(gradle, 'utf8');
  if (g.includes('wathiqKey')) return;
  const ks = path.join(root, 'signing', 'debug.keystore').replace(/\\/g, '/');
  g = g.replace(/android\s*\{/, `android {
    signingConfigs {
        wathiqKey {
            storeFile file("${ks}")
            storePassword "android"
            keyAlias "androiddebugkey"
            keyPassword "android"
        }
    }`);
  g = g.replace(/buildTypes\s*\{/, `buildTypes {
        debug {
            signingConfig signingConfigs.wathiqKey
        }`);
  fs.writeFileSync(gradle, g);
  console.log('fixed signing config added to build.gradle');
}

if (!fs.existsSync(res)) { console.log('android not found, skipping'); process.exit(0); }
signing();
icons().catch((e) => console.warn('icons failed:', e.message));
