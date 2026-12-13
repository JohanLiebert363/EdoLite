/**
 * Generates raster brand assets from SVG sources with sharp (bundled with Astro):
 *   public/og.png (1200×630), public/apple-touch-icon.png, public/favicon-32.png, public/icon-512.png
 * Run with: npm run og
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../public/', import.meta.url);
const out = (name) => fileURLToPath(new URL(name, root));

const PAPER = '#f5f5f7';
const INK = '#1d1d1f';
const GREY = '#6e6e73';
const ACCENT = '#0071e3';
const FONT = "-apple-system, 'SF Pro Display', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

// Open Graph card in the site's own look: a light grey band, the name large
// and centred with its blue full stop, a grey line under it, one blue pill.
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <text x="600" y="300" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="150" letter-spacing="-4" fill="${INK}">EdoLite<tspan fill="${ACCENT}">.</tspan></text>
  <text x="600" y="384" text-anchor="middle" font-family="${FONT}" font-size="40" fill="${GREY}">Sajtovi iz istih ruku.</text>
  <rect x="455" y="440" width="290" height="64" rx="32" fill="${ACCENT}"/>
  <text x="600" y="482" text-anchor="middle" font-family="${FONT}" font-size="26" fill="#ffffff">Dizajn i izrada sajtova</text>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('og.png'));

const favicon = await readFile(out('favicon.svg'));
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile(out('apple-touch-icon.png'));
await sharp(favicon, { density: 300 }).resize(32, 32).png().toFile(out('favicon-32.png'));
await sharp(favicon, { density: 900 }).resize(512, 512).png().toFile(out('icon-512.png'));

console.log('Generated og.png, apple-touch-icon.png, favicon-32.png, icon-512.png');
