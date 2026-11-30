import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

// Restore dev version of index.html so Vite can use hot module replacement
// (after `npm run build`, index.html gets overwritten with the production bundle reference)
const DEV_HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💼</text></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>林恩汝 (Lin) | 產品與數位轉型專案經理 (Product & Transformation) • 個人履歷與精選專案</title>
    <meta name="description" content="林恩汝 (Lin) 的個人求職首頁。產品與數位轉型專案經理 (Product & Transformation)，從問題到解方：將複雜業務需求轉化為可落地的數位解方。擅長需求洞察、PRD規格制定、跨部門協調、AI應用導入與營運流程自動化。" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+TC:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./src/main.jsx"></script>
  </body>
</html>`;

writeFileSync('index.html', DEV_HTML, 'utf-8');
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
