import fs from 'node:fs';

/**
 * Normalize root index.html back to Vite source entry mode before running dev or build.
 * Removes injected production bundle tags while preserving head metadata and title.
 */
export function ensureSourceIndexHtml(filePath = 'index.html') {
  let html = fs.readFileSync(filePath, 'utf-8');

  // Strip Vite-injected production JS/CSS asset tags from previous builds
  html = html.replace(/^[ \t]*<script\b[^>]*\bsrc=["']\.?\/assets\/[^"']+["'][^>]*><\/script>[ \t]*\r?\n?/gm, '');
  html = html.replace(/^[ \t]*<link\b[^>]*\bhref=["']\.?\/assets\/[^"']+["'][^>]*>[ \t]*\r?\n?/gm, '');

  // Ensure the Vite dev/source entry script is present before </body>
  if (!/src=["']\.?\/src\/main\.jsx["']/.test(html)) {
    html = html.replace(
      /<\/body>/i,
      '    <script type="module" src="./src/main.jsx"></script>\n  </body>'
    );
  }

  fs.writeFileSync(filePath, html, 'utf-8');
}
