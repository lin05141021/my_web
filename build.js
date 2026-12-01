import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureSourceIndexHtml } from './scripts/html-utils.js';

console.log('🔧 [Build] Preparing Vite source index.html...');
ensureSourceIndexHtml();

console.log('⚙️ [Build] Running vite build...');
execSync('npx vite build', { stdio: 'inherit' });

console.log('📦 [Build] Syncing dist output to root index.html, 404.html, and assets/...');
fs.copyFileSync('dist/index.html', 'index.html');
fs.copyFileSync('dist/index.html', '404.html');

// Remove stale hashed assets so old broken bundles do not accumulate
fs.rmSync('assets', { recursive: true, force: true });
fs.mkdirSync('assets', { recursive: true });

const assetFiles = fs.readdirSync('dist/assets');
for (const file of assetFiles) {
  fs.copyFileSync(path.join('dist/assets', file), path.join('assets', file));
}

console.log('✅ [Build] Successfully generated and synced production files!');
