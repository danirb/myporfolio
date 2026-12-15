// Genera el juego de favicons del logo "D + >" (claro y oscuro) en public/favicons/.
// Uso: node scripts/brand-icons.mjs
// favicon.ico (16/32/48) se genera aparte con Pillow a partir de esos tamaños.
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const mark = (d, chevron) =>
  `<path d="M13 12h17a20 20 0 0 1 0 40H13z" fill="${d}"/>` +
  `<path d="M22 23l10 9-10 9" fill="none" stroke="${chevron}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;

const modes = {
  'light-mode': { bg: '#26547C', d: '#FCFCFC', c: '#5FD6B5' },
  'dark-mode': { bg: '#1B1B1B', d: '#F2C94C', c: '#5FD6B5' },
};

for (const [dir, m] of Object.entries(modes)) {
  const base = `public/favicons/${dir}`;
  // Favicon con esquinas redondeadas
  const rounded = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${m.bg}"/>${mark(m.d, m.c)}</svg>`;
  // Cuadrado completo (iOS y manifest maskable redondean por su cuenta); marca reducida al 80 % para la zona segura
  const full = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" fill="${m.bg}"/><g transform="translate(6.4 6.4) scale(.8)">${mark(m.d, m.c)}</g></svg>`;
  writeFileSync(`${base}/favicon.svg`, rounded + '\n');
  const png = (svg, size, out) => sharp(Buffer.from(svg), { density: 1200 }).resize(size, size).png().toFile(`${base}/${out}`);
  await png(rounded, 96, 'favicon-96x96.png');
  for (const s of [16, 32, 48]) await png(rounded, s, `ico-${s}.png`);
  await png(full, 180, 'apple-touch-icon.png');
  await png(full, 192, 'web-app-manifest-192x192.png');
  await png(full, 512, 'web-app-manifest-512x512.png');
  writeFileSync(
    `${base}/site.webmanifest`,
    JSON.stringify(
      {
        name: 'Daniel Redondo · Desarrollo web e IA',
        short_name: 'Daniel Redondo',
        icons: [192, 512].map((s) => ({ src: `/favicons/${dir}/web-app-manifest-${s}x${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'maskable' })),
        theme_color: m.bg,
        background_color: m.bg,
        display: 'standalone',
      },
      null,
      2,
    ) + '\n',
  );
}
console.log('Favicons generados');
