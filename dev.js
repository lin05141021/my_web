import { spawn } from 'node:child_process';
import { ensureSourceIndexHtml } from './scripts/html-utils.js';

ensureSourceIndexHtml();
console.log('🔧 [Dev] Restored index.html to dev mode (src/main.jsx)');

const vite = spawn('vite', ['--host', '127.0.0.1'], {
  stdio: 'inherit',
  shell: true,
});

vite.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
