import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Injects the exact hashed JS/CSS bundles from dist/assets/ and a build fingerprint
 * into dist/sw.js so the PWA Service Worker precaches the complete App Shell on first install
 * and works reliably offline (without ever caching Firebase/Firestore/AI API responses).
 */
function moneycarePwaPrecachePlugin(): Plugin {
  return {
    name: 'moneycare-pwa-precache',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const swPath = path.join(distDir, 'sw.js');
      const assetsDir = path.join(distDir, 'assets');
      if (!fs.existsSync(swPath)) return;

      const assetUrls: string[] = [];
      if (fs.existsSync(assetsDir)) {
        const files = fs.readdirSync(assetsDir).sort();
        for (const file of files) {
          if (file.endsWith('.js') || file.endsWith('.css')) {
            assetUrls.push(`/assets/${file}`);
          }
        }
      }

      const buildHash = crypto
        .createHash('sha256')
        .update(assetUrls.join('|') || String(Date.now()))
        .digest('hex')
        .slice(0, 10);

      let swCode = fs.readFileSync(swPath, 'utf8');
      swCode = swCode.replace(/__BUILD_HASH__/g, buildHash);
      swCode = swCode.replace(
        /\/\*__PRECACHE_ASSETS__\*\/\s*\[\]/,
        JSON.stringify(assetUrls)
      );
      fs.writeFileSync(swPath, swCode, 'utf8');
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    moneycarePwaPrecachePlugin(),
  ],
  // Defense-in-depth: strictly strip local App Check debug tokens from production bundles
  define:
    mode === 'production'
      ? {
          'import.meta.env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN': JSON.stringify(''),
        }
      : undefined,
}));
