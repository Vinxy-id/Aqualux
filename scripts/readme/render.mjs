/**
 * Membuat ulang gambar mockup README dari tampilan asli situs.
 *
 *   node scripts/readme/render.mjs
 *
 * Skrip menyalakan Vite sendiri di port 4104, mengambil screenshot 2x dengan
 * Google Chrome, menyusunnya, lalu menyimpan PNG ke docs/readme/.
 *
 * Variabel opsional:
 *   README_URL    pakai server yang sudah berjalan, mis. http://127.0.0.1:4104
 *   README_SHOTS  folder untuk ikut menyimpan screenshot mentah
 */
import { chromium } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { banner, desktopPair, phoneRow } from './templates.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'docs/readme');
const PORT = 4104;

const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 800 };

// Tiap kelompok memakai satu halaman browser yang sama.
// `section` = id bagian yang digulir ke atas layar, `offset` = geseran tambahan (px).
const GROUPS = [
  {
    path: '/',
    viewport: DESKTOP,
    shots: [
      { name: 'heroDesktop', height: 776 },
      { name: 'programDesktop', section: 'program', offset: 6 },
      { name: 'hargaDesktop', section: 'harga', offset: 6 },
    ],
  },
  {
    path: '/',
    viewport: PHONE,
    phone: true,
    shots: [
      { name: 'heroPhone' },
      { name: 'programPhone', section: 'program', offset: -26 },
      { name: 'hargaPhone', section: 'harga', offset: -26 },
      { name: 'lokasiPhone', section: 'lokasi', offset: -26 },
    ],
  },
  { path: '/#links', viewport: PHONE, phone: true, shots: [{ name: 'bioPhone' }] },
];

async function startSite() {
  if (process.env.README_URL) {
    return { url: process.env.README_URL.replace(/\/$/, ''), stop: async () => {} };
  }
  const { createServer } = await import('vite');
  const server = await createServer({
    root: ROOT,
    logLevel: 'error',
    server: { port: PORT, strictPort: true, host: '127.0.0.1' },
  });
  await server.listen();
  return { url: `http://127.0.0.1:${PORT}`, stop: () => server.close() };
}

/** Gulir ke posisi gambar dan tunggu sampai posisinya benar-benar tercapai dan diam. */
async function scrollToShot(page, { section, offset = 0 }) {
  await page.waitForFunction(({ section, offset }) => {
    const target = section ? document.getElementById(section) : null;
    if (section && !target) throw new Error(`Bagian #${section} tidak ditemukan`);
    const top = target ? target.getBoundingClientRect().top + window.scrollY + offset : 0;
    const settled = Math.abs(window.scrollY - top) < 2;
    window.__settled = settled ? (window.__settled ?? 0) + 1 : 0;
    if (!settled) window.scrollTo({ top, behavior: 'instant' });
    if (window.__settled < 4) return false;
    window.__settled = 0;
    return true;
  }, { section, offset }, { polling: 50, timeout: 10_000 });
}

async function captureGroup(browser, siteUrl, group, save) {
  const context = await browser.newContext({
    viewport: group.viewport,
    deviceScaleFactor: 2,
    isMobile: Boolean(group.phone),
    hasTouch: Boolean(group.phone),
    locale: 'id-ID',
  });
  try {
    // Hanya aset situs dan Google Fonts yang dimuat; peta, WhatsApp, dll. diblokir.
    const siteHost = new URL(siteUrl).host;
    await context.route('**/*', (route) => {
      const url = new URL(route.request().url());
      const allowed =
        !url.protocol.startsWith('http') ||
        url.host === siteHost ||
        ['fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.host);
      return allowed ? route.continue() : route.abort();
    });

    const page = await context.newPage();
    await page.goto(siteUrl + group.path, { waitUntil: 'load' });
    await page.locator('h1').first().waitFor();

    // Gulir sampai bawah supaya gambar lazy-load dan animasi masuk terpicu.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.6;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 200));
      }
    });

    // Hentikan carousel hero di kartu pertama supaya hasilnya selalu sama.
    await page.evaluate(() => {
      document.querySelector('[aria-label="Jeda putar otomatis"]')?.click();
      document.querySelector('[aria-label="Go to slide 1"]')?.click();
    });

    await page.addStyleTag({ content: '::-webkit-scrollbar{display:none}' });
    await page.evaluate(() => document.fonts.ready);

    const broken = await page.evaluate(() =>
      [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src));
    if (broken.length) throw new Error(`Gambar gagal dimuat: ${broken.join(', ')}`);

    for (const shot of group.shots) {
      await page.setViewportSize({ ...group.viewport, height: shot.height ?? group.viewport.height });
      await scrollToShot(page, shot);
      await page.waitForTimeout(900); // transisi carousel dan header selesai
      // Posisi bisa bergeser saat komputer sibuk, jadi pastikan sekali lagi.
      await scrollToShot(page, shot);
      await save(shot.name, await page.screenshot({ type: 'png' }));
    }
  } finally {
    await context.close();
  }
}

async function compose(browser, name, { html, width, height }) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, name), type: 'png' });
  await page.close();
  console.log(`docs/readme/${name}  ${width}x${height}`);
}

const dataUrl = (buffer) => `data:image/png;base64,${buffer.toString('base64')}`;

await mkdir(OUT, { recursive: true });
const site = await startSite();
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });

  const img = { icon: dataUrl(await readFile(path.join(ROOT, 'public/aqualux-icon.png'))) };
  const save = async (name, png) => {
    img[name] = dataUrl(png);
    if (process.env.README_SHOTS) {
      await mkdir(process.env.README_SHOTS, { recursive: true });
      await writeFile(path.join(process.env.README_SHOTS, `${name}.png`), png);
    }
  };
  await Promise.all(GROUPS.map((group) => captureGroup(browser, site.url, group, save)));

  await compose(browser, 'banner.png', banner(img));
  await compose(browser, 'program-dan-harga.png', desktopPair(img));
  await compose(browser, 'tampilan-hp.png', phoneRow(img));
} finally {
  await browser?.close();
  await site.stop();
}
