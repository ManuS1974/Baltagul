import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distAssetsDir = path.join(rootDir, 'dist', 'assets');
const publicDir = path.join(rootDir, 'public');
const outputHtmlPath = path.join(publicDir, 'baltagul-google-sites.html');
const originalImagePath = path.join(rootDir, 'src/assets/images/baltag_obiect_arhaic_1797519408183.jpg');
const tempInlineImagePath = '/tmp/baltag_inline.jpg';
const tempMinJsPath = '/tmp/baltag_prod_iife.js';
const tempMinCssPath = '/tmp/baltag_prod.css';

if (!fs.existsSync(distAssetsDir)) {
  throw new Error('dist/assets not found. Run npm run build first.');
}

const cssFile = fs.readdirSync(distAssetsDir).find((f) => f.endsWith('.css'));
if (!cssFile) {
  throw new Error('Compiled CSS asset missing in dist/assets.');
}

// Minify compiled Tailwind CSS
const cssPath = path.join(distAssetsDir, cssFile);
execSync(`npx esbuild "${cssPath}" --minify --outfile="${tempMinCssPath}"`, { stdio: 'pipe' });
const cssContent = fs.readFileSync(tempMinCssPath, 'utf8').replace(/<\/style/gi, '<\\/style');

// Bundle production React app as a compact classic IIFE (no type="module")
execSync(
  `npx esbuild src/main.tsx --bundle --minify --format=iife --jsx=automatic '--define:process.env.NODE_ENV="production"' --loader:.css=empty --outfile="${tempMinJsPath}"`,
  { stdio: 'pipe' }
);
let jsContent = fs.readFileSync(tempMinJsPath, 'utf8');

// Optimize and inline the archaic baltag illustration as compact base64 data URI
if (fs.existsSync(originalImagePath)) {
  try {
    execSync(
      `convert "${originalImagePath}" -resize 640x480\\> -quality 76 -strip "${tempInlineImagePath}"`,
      { stdio: 'pipe' }
    );
  } catch {
    fs.copyFileSync(originalImagePath, tempInlineImagePath);
  }

  const imageBuffer = fs.readFileSync(
    fs.existsSync(tempInlineImagePath) ? tempInlineImagePath : originalImagePath
  );
  const dataUri = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;
  jsContent = jsContent.replaceAll('/src/assets/images/baltag_obiect_arhaic_1797519408183.jpg', dataUri);
}

// Escape closing script tags safely for inline HTML embedding
jsContent = jsContent.replace(/<\/script/gi, '<\\/script');

const standaloneHtml = `<!doctype html>
<html lang="ro" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Baltagul — Mihail Sadoveanu</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>html,body{margin:0;padding:0;min-height:100%;}</style>
    <style>${cssContent}</style>
  </head>
  <body class="antialiased selection:bg-[#D4A853]/30">
    <div id="root"></div>
    <script>${jsContent}</script>
  </body>
</html>
`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(outputHtmlPath, standaloneHtml, 'utf8');

const sizeKb = (Buffer.byteLength(standaloneHtml, 'utf8') / 1024).toFixed(1);
console.log(`Generated ${outputHtmlPath} (${sizeKb} KB)`);
