// Renders the PNG app icons from public/icons/favicon.svg.
// Run with `npm run icons` after changing the SVG.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const dir = new URL('../public/icons/', import.meta.url);
const svg = await readFile(new URL('favicon.svg', dir));

const render = (size) => sharp(svg, { density: 384 }).resize(size, size).png();

await render(192).toFile(new URL('pwa-192.png', dir).pathname);
await render(512).toFile(new URL('pwa-512.png', dir).pathname);

// Apple touch icon: full-bleed square (iOS rounds the corners itself).
const square = Buffer.from(svg.toString().replace('rx="112"', 'rx="0"'));
await sharp(square, { density: 384 }).resize(180, 180).png().toFile(new URL('apple-touch-icon.png', dir).pathname);

// Maskable: artwork scaled into the 80% safe zone on a full-bleed background.
const inner = await sharp(square, { density: 384 }).resize(410, 410).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#10131a' } })
  .composite([{ input: inner, gravity: 'center' }])
  .png()
  .toFile(new URL('maskable-512.png', dir).pathname);

console.log('icons written');
