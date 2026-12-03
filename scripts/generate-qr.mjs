#!/usr/bin/env node
/**
 * MoneyCare V3.5 – High-Resolution QR Code Generator (1024x1024 PNG)
 *
 * Usage (default URLs):
 *   npx -y -p qrcode node scripts/generate-qr.mjs
 *
 * Usage with automatic QR decode verification:
 *   npx -y -p qrcode -p jsqr -p pngjs node scripts/generate-qr.mjs --verify
 *
 * Usage (custom APK download URL, e.g. Google Drive or Hosting):
 *   npx -y -p qrcode node scripts/generate-qr.mjs --apk-url "https://..." --pwa-url "https://moneycare-2cde5.web.app"
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function loadPackage(pkgName) {
  const candidatePaths = [];
  if (process.env.NODE_PATH) {
    for (const p of process.env.NODE_PATH.split(path.delimiter)) {
      if (p) candidatePaths.push(p);
    }
  }
  if (process.env.PATH) {
    for (const entry of process.env.PATH.split(path.delimiter)) {
      if (entry && /[\\/]node_modules[\\/]\.bin$/i.test(entry)) {
        candidatePaths.push(path.dirname(entry));
      }
    }
  }
  const resolved = require.resolve(pkgName, {
    paths: [process.cwd(), ...candidatePaths],
  });
  return require(resolved);
}

let QRCode;
try {
  QRCode = loadPackage('qrcode');
} catch {
  console.error(
    'Missing "qrcode" package in current execution context.\n' +
      'Run with: npx -y -p qrcode node scripts/generate-qr.mjs'
  );
  process.exit(1);
}

const DEFAULT_APK_URL =
  'https://github.com/chuongtht5407-eng/MoneyCare-QuanLyChiTieu/releases/download/v3.5/MoneyCare-v3.5.apk';
const DEFAULT_PWA_URL = 'https://moneycare-2cde5.web.app';

function parseArgs(argv) {
  let apkUrl = DEFAULT_APK_URL;
  let pwaUrl = DEFAULT_PWA_URL;
  let verify = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--apk-url' && argv[i + 1]) {
      apkUrl = argv[++i];
    } else if (argv[i] === '--pwa-url' && argv[i + 1]) {
      pwaUrl = argv[++i];
    } else if (argv[i] === '--verify') {
      verify = true;
    }
  }
  return { apkUrl, pwaUrl, verify };
}

const { apkUrl, pwaUrl, verify } = parseArgs(process.argv.slice(2));
const outDir = path.resolve(process.cwd(), 'release-artifacts', 'qr');
fs.mkdirSync(outDir, { recursive: true });

const qrOptions = {
  type: 'png',
  width: 1024,
  margin: 4,
  errorCorrectionLevel: 'H',
  color: {
    dark: '#0F172A',
    light: '#FFFFFF',
  },
};

const targets = [
  {
    file: path.join(outDir, 'qr-moneycare-apk-android.png'),
    url: apkUrl,
    label: 'Android APK Download (GitHub Releases)',
  },
  {
    file: path.join(outDir, 'qr-moneycare-pwa-ios.png'),
    url: pwaUrl,
    label: 'PWA Direct Open (iPhone / Fallback)',
  },
];

for (const item of targets) {
  await QRCode.toFile(item.file, item.url, qrOptions);
  const stat = fs.statSync(item.file);
  console.log(`GENERATED: ${item.file} (${stat.size} bytes) -> ${item.url}`);
}

if (verify) {
  const jsQR = loadPackage('jsqr');
  const { PNG } = loadPackage('pngjs');
  for (const item of targets) {
    const png = PNG.sync.read(fs.readFileSync(item.file));
    if (png.width !== 1024 || png.height !== 1024) {
      throw new Error(`Unexpected QR size for ${item.file}: ${png.width}x${png.height}`);
    }
    const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    if (!decoded || decoded.data !== item.url) {
      throw new Error(
        `QR decode mismatch for ${item.file}: expected "${item.url}", got "${decoded?.data || 'null'}"`
      );
    }
    console.log(`VERIFIED_QR (${png.width}x${png.height}): ${path.basename(item.file)} === ${decoded.data}`);
  }
}
