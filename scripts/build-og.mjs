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

const PAPER = '#f3f0e9';
const INK = '#141412';
const ACCENT = '#1f3fd1';

// Open Graph card — geometric letterforms are drawn as paths so the card
// renders identically everywhere, independent of installed fonts.
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  ${Array.from({ length: 13 }, (_, i) => `<line x1="${72 + i * 88}" y1="0" x2="${72 + i * 88}" y2="630" stroke="${INK}" stroke-opacity="0.07"/>`).join('')}
  <g fill="${INK}">
    <!-- T -->
    <path d="M72 250h120v26h-47v124h-26V276H72z"/>
    <!-- A -->
    <path d="M262 250h30l58 150h-28l-13-36h-64l-13 36h-28zm-9 90h48l-24-66z"/>
    <!-- H -->
    <path d="M370 250h26v61h70v-61h26v150h-26v-64h-70v64h-26z"/>
    <!-- I -->
    <path d="M520 250h26v150h-26z"/>
    <!-- R -->
    <path d="M576 250h66c32 0 52 18 52 46 0 22-12 37-32 43l36 61h-30l-33-57h-33v57h-26zm26 23v48h38c17 0 27-9 27-24s-10-24-27-24z"/>
    <!-- I -->
    <path d="M722 250h26v150h-26z"/>
  </g>
  <rect x="764" y="382" width="18" height="18" fill="${ACCENT}"/>
  <text x="72" y="500" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="${INK}" fill-opacity="0.72">Nezavisni studio za strategiju, dizajn i izradu sajtova.</text>
  <text x="72" y="110" font-family="Menlo, Consolas, monospace" font-size="18" letter-spacing="2" fill="${INK}" fill-opacity="0.6">DIGITALNI STUDIO</text>
  <text x="1128" y="110" text-anchor="end" font-family="Menlo, Consolas, monospace" font-size="18" letter-spacing="2" fill="${ACCENT}">DIZAJN / IZRADA</text>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('og.png'));

const favicon = await readFile(out('favicon.svg'));
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile(out('apple-touch-icon.png'));
await sharp(favicon, { density: 300 }).resize(32, 32).png().toFile(out('favicon-32.png'));
await sharp(favicon, { density: 900 }).resize(512, 512).png().toFile(out('icon-512.png'));

console.log('Generated og.png, apple-touch-icon.png, favicon-32.png, icon-512.png');
