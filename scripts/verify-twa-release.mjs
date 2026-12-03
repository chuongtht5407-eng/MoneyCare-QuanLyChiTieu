#!/usr/bin/env node
/**
 * MoneyCare V3.5 – TWA APK Packaging, QR Generation & Pre-Release Verification
 *
 * Performs local read/build/package verification WITHOUT committing, pushing, or deploying:
 *   1. Copies android-twa/app/build/outputs/apk/release/app-release.apk -> release-artifacts/MoneyCare-v3.5.apk
 *   2. Verifies APK signature & SHA-256 certificate digest via apksigner + metadata via aapt2
 *   3. Runs `npm run build` in web/ and verifies web/dist/.well-known/assetlinks.json matches the APK 100%
 *   4. Generates & decode-verifies 1024x1024 QR PNGs via scripts/generate-qr.mjs --verify
 *   5. Audits `git status --short` to ensure zero secrets, keystores, or .apk binaries are exposed to Git
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const SRC_APK = path.join(ROOT, 'android-twa', 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk');
const OUT_DIR = path.join(ROOT, 'release-artifacts');
const OUT_APK = path.join(OUT_DIR, 'MoneyCare-v3.5.apk');

const JAVA_EXE = process.env.JAVA_HOME
  ? path.join(process.env.JAVA_HOME, 'bin', 'java.exe')
  : 'D:\\Android Studio\\jbr\\bin\\java.exe';

const SDK_DIR =
  process.env.ANDROID_HOME ||
  process.env.ANDROID_SDK_ROOT ||
  path.join(process.env.LOCALAPPDATA || 'C:\\Users\\thien\\AppData\\Local', 'Android', 'Sdk');

const BUILD_TOOLS_DIR = path.join(SDK_DIR, 'build-tools', '36.0.0');
const APKSIGNER_JAR = path.join(BUILD_TOOLS_DIR, 'lib', 'apksigner.jar');
const AAPT2_EXE = path.join(BUILD_TOOLS_DIR, 'aapt2.exe');

function runCmd(command, args, cwd = ROOT) {
  const res = spawnSync(command, args, {
    cwd,
    encoding: 'utf8',
    shell: process.platform === 'win32',
    stdio: 'pipe',
  });
  if (res.error) throw res.error;
  if (res.status !== 0) {
    throw new Error(
      `Command failed (${res.status}): ${command} ${args.join(' ')}\nSTDOUT:\n${res.stdout}\nSTDERR:\n${res.stderr}`
    );
  }
  return (res.stdout || '') + (res.stderr || '');
}

function normalizeSha256(hexOrColon) {
  const raw = hexOrColon.replace(/[^0-9a-fA-F]/g, '').toUpperCase();
  if (raw.length !== 64) {
    throw new Error(`Invalid SHA-256 length: ${hexOrColon}`);
  }
  return raw.match(/.{2}/g).join(':');
}

// 1. Copy APK to release-artifacts/MoneyCare-v3.5.apk
if (!fs.existsSync(SRC_APK)) {
  throw new Error(`Built release APK not found at ${SRC_APK}`);
}
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.copyFileSync(SRC_APK, OUT_APK);
const apkStat = fs.statSync(OUT_APK);
console.log(`=== 1. APK COPIED ===`);
console.log(`PATH: ${OUT_APK}`);
console.log(`SIZE: ${apkStat.size} bytes (${(apkStat.size / (1024 * 1024)).toFixed(2)} MB)`);

// 2. Verify APK signature via apksigner.jar
console.log(`\n=== 2. APKSIGNER VERIFY ===`);
const apksignerOut = execFileSync(
  JAVA_EXE,
  ['-jar', APKSIGNER_JAR, 'verify', '--verbose', '--print-certs', OUT_APK],
  { cwd: ROOT, encoding: 'utf8' }
);
console.log(apksignerOut.trim());

const shaMatch = apksignerOut.match(/Signer #1 certificate SHA-256 digest:\s*([0-9a-fA-F]+)/i);
if (!shaMatch) {
  throw new Error('Could not parse Signer #1 SHA-256 digest from apksigner output.');
}
const apkSha256 = normalizeSha256(shaMatch[1]);
console.log(`APK_SIGNER_SHA256: ${apkSha256}`);

// 3. Inspect APK metadata via aapt2
console.log(`\n=== 3. AAPT2 METADATA ===`);
const badgingOut = execFileSync(AAPT2_EXE, ['dump', 'badging', OUT_APK], {
  cwd: ROOT,
  encoding: 'utf8',
});
const importantLines = badgingOut
  .split(/\r?\n/)
  .filter((line) =>
    /^(package:|sdkVersion:|targetSdkVersion:|application-label:|launchable-activity:)/.test(line)
  );
console.log(importantLines.join('\n'));

const pkgMatch = badgingOut.match(/package:\s+name='([^']+)'/);
const apkPackageName = pkgMatch ? pkgMatch[1] : '';
if (apkPackageName !== 'com.moneycare.app') {
  throw new Error(`Unexpected APK package_name: ${apkPackageName}`);
}

// 4. Run web production build & verify web/dist/.well-known/assetlinks.json
console.log(`\n=== 4. WEB BUILD & ASSETLINKS CHECK ===`);
const buildOut = runCmd('npm', ['run', 'build'], path.join(ROOT, 'web'));
console.log(buildOut.trim().split(/\r?\n/).slice(-12).join('\n'));

const distAssetLinksPath = path.join(ROOT, 'web', 'dist', '.well-known', 'assetlinks.json');
if (!fs.existsSync(distAssetLinksPath)) {
  throw new Error(`Missing built assetlinks.json at ${distAssetLinksPath}`);
}
const assetLinks = JSON.parse(fs.readFileSync(distAssetLinksPath, 'utf8'));
const target = assetLinks?.[0]?.target;
const distPkg = target?.package_name;
const distSha = target?.sha256_cert_fingerprints?.[0];
if (distPkg !== apkPackageName || normalizeSha256(distSha || '') !== apkSha256) {
  throw new Error(
    `assetlinks.json mismatch! dist=(${distPkg}, ${distSha}) vs apk=(${apkPackageName}, ${apkSha256})`
  );
}
console.log(`ASSETLINKS_VERIFIED: ${distAssetLinksPath}`);
console.log(`  package_name = ${distPkg}`);
console.log(`  sha256       = ${distSha}`);

// 5. Generate & decode-verify both 1024x1024 PNG QR codes
console.log(`\n=== 5. QR CODE GENERATION & DECODE VERIFY ===`);
const qrOut = runCmd(
  'npx',
  ['-y', '-p', 'qrcode', '-p', 'jsqr', '-p', 'pngjs', 'node', 'scripts/generate-qr.mjs', '--verify'],
  ROOT
);
console.log(qrOut.trim());

// 6. Git security audit
console.log(`\n=== 6. GIT SECURITY AUDIT ===`);
const gitStatusOut = runCmd('git', ['status', '--short'], ROOT);
const forbidden = gitStatusOut
  .split(/\r?\n/)
  .filter((line) => /\.(keystore|jks|apk)\b|keystore\.properties|\.env\.local|release-artifacts/i.test(line));
if (forbidden.length > 0) {
  throw new Error(`FORBIDDEN files detected in git status:\n${forbidden.join('\n')}`);
}
console.log(gitStatusOut.trim() || '(clean)');
console.log('\nALL_CHECKS_PASSED: OK');
