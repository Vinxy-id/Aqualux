/** Tata letak HTML untuk gambar README. Warna dan font mengikuti situs (biru, Outfit). */

const DOMAIN = 'aqualux.my.id';

const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; }
  body { overflow: hidden; font-family: Outfit, sans-serif; }
  .stage { position: relative; overflow: hidden; }
  .blue { background: linear-gradient(100deg, #2563eb 0%, #1d4ed8 48%, #1e40af 100%); }
  .light { background: linear-gradient(180deg, #e0f2fe 0%, #f8fafc 55%, #dbeafe 100%); }
  .wave { position: absolute; left: 0; bottom: 0; width: 100%; }
  .abs { position: absolute; }

  .browser { position: absolute; background: #fff; border-radius: 22px; overflow: hidden;
    box-shadow: 0 50px 90px -25px rgba(2, 16, 60, .55), 0 0 0 1px rgba(15, 23, 42, .12); }
  .bar { height: 52px; display: flex; align-items: center; gap: 11px; padding: 0 22px;
    background: #f1f5f9; border-bottom: 1px solid #cbd5e1; }
  .bar i { width: 14px; height: 14px; border-radius: 50%; }
  .bar span { flex: 1; max-width: 460px; margin: 0 auto; padding: 5px 0; text-align: center;
    border-radius: 99px; background: #fff; border: 1px solid #cbd5e1; color: #475569;
    font: 500 17px Inter, sans-serif; }
  .bar b { width: 64px; }
  .browser img, .phone img { display: block; width: 100%; }

  .phone { position: absolute; padding: 11px; border-radius: 58px; background: #0f172a;
    box-shadow: 0 45px 80px -22px rgba(2, 16, 60, .6), inset 0 0 0 2px #475569; }
  .screen { overflow: hidden; border-radius: 47px; }
  .notch { height: 40px; display: flex; align-items: center; justify-content: center; }
  .notch::after { content: ''; width: 104px; height: 25px; border-radius: 99px; background: #0f172a; }
`;

const page = (width, height, tone, body) => ({
  width,
  height,
  html: `<!doctype html><html lang="id"><head><meta charset="utf-8">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800;900&family=Inter:wght@500;600&display=block">
    <style>${BASE_CSS}</style></head>
    <body><div class="stage ${tone}" style="width:${width}px;height:${height}px">${body}</div></body></html>`,
});

const browserFrame = (src, { left, top, width }) => `
  <div class="browser" style="left:${left}px;top:${top}px;width:${width}px">
    <div class="bar"><i style="background:#f87171"></i><i style="background:#fbbf24"></i><i style="background:#34d399"></i>
      <span>${DOMAIN}</span><b></b></div>
    <img src="${src}">
  </div>`;

const phoneFrame = (src, { left, top, width, notch = '#ffffff' }) => `
  <div class="phone" style="left:${left}px;top:${top}px;width:${width}px">
    <div class="screen" style="background:${notch}"><div class="notch"></div><img src="${src}"></div>
  </div>`;

const waves = (width, a, b) => `
  <svg class="wave" viewBox="0 0 2000 300" width="${width}" preserveAspectRatio="none">
    <path fill="${a}" d="M0 120C300 20 560 20 900 110s700 100 1100-20V300H0Z"/>
    <path fill="${b}" d="M0 200c360-90 700-70 1040 0s640 60 960-40V300H0Z"/>
  </svg>`;

export const banner = (img) => page(2000, 1000, 'blue', `
  ${waves(2000, 'rgba(56,189,248,.22)', 'rgba(56,189,248,.28)')}
  <div class="abs" style="left:90px;top:215px;width:510px;color:#fff">
    <div style="width:132px;height:132px;border-radius:34px;background:#fff;display:grid;place-items:center;box-shadow:0 18px 40px -12px rgba(2,16,60,.5)">
      <img src="${img.icon}" style="width:108px;height:108px;object-fit:contain"></div>
    <div style="margin-top:38px;font-size:104px;line-height:1;font-weight:900;letter-spacing:-.025em">AQUALUX</div>
    <div style="margin-top:8px;font-size:49px;font-weight:700;color:#bae6fd">Swimming Course</div>
    <div style="margin-top:30px;font:500 31px/1.45 Inter,sans-serif;color:#eff6ff">Landing page kursus renang privat dan reguler di Kota Malang</div>
  </div>
  ${browserFrame(img.heroDesktop, { left: 650, top: 165, width: 1120 })}
  ${phoneFrame(img.heroPhone, { left: 1655, top: 250, width: 290 })}
`);

export const desktopPair = (img) => page(2000, 1520, 'light', `
  ${waves(2000, 'rgba(37,99,235,.16)', 'rgba(37,99,235,.24)')}
  ${browserFrame(img.programDesktop, { left: 70, top: 70, width: 1240 })}
  ${browserFrame(img.hargaDesktop, { left: 690, top: 622, width: 1240 })}
`);

export const phoneRow = (img) => {
  const width = 410;
  const gap = 66;
  const left = (2000 - (width * 4 + gap * 3)) / 2;
  const phones = [
    [img.programPhone, 'Program kursus'],
    [img.hargaPhone, 'Paket harga'],
    [img.lokasiPhone, 'Lokasi kolam'],
    [img.bioPhone, 'Halaman bio link', '#e6f4fe'],
  ];
  return page(2000, 1090, 'blue', `
    ${waves(2000, 'rgba(56,189,248,.22)', 'rgba(56,189,248,.28)')}
    ${phones.map(([src, label, notch], i) => {
      const x = left + i * (width + gap);
      return `<div class="abs" style="left:${x}px;top:52px;width:${width}px;text-align:center;color:#fff;font-size:36px;font-weight:700">${label}</div>
        ${phoneFrame(src, { left: x, top: 124, width, notch })}`;
    }).join('')}
  `);
};
