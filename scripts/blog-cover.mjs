// Genera la portada de un post del blog a partir de su título.
// Uso: bun scripts/blog-cover.mjs <slug> <servicio> [lang]
//   servicio: web | reservas | ia | auto | tech
// Lee el título del frontmatter de src/features/blog/content/<lang>/<slug>.mdx
// y escribe src/assets/blog/<slug>.webp (1500x1000).
// En el .mdx: heroImage.url = '../../../../assets/blog/<slug>.webp'
import { readFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const [slug, service = 'tech', lang = 'es'] = process.argv.slice(2);
if (!slug) {
  console.error('Uso: bun scripts/blog-cover.mjs <slug> <web|reservas|ia|auto|tech> [lang]');
  process.exit(1);
}

const mdx = readFileSync(`src/features/blog/content/${lang}/${slug}.mdx`, 'utf8');
const title = (mdx.match(/^title:\s*['"](.+)['"]\s*$/m) || [])[1];
if (!title) throw new Error('No encuentro el title en el frontmatter');

const icons = {
  // Iconos de trazo (24x24) dibujados a mano, sin librerías externas.
  web: '<rect x="2.5" y="4" width="19" height="14" rx="2"/><path d="M2.5 8h19M8 21h8M12 18v3"/><circle cx="5.5" cy="6" r=".4"/><circle cx="7.5" cy="6" r=".4"/>',
  reservas: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="m8.5 15 2.3 2.3 4.7-4.8"/>',
  ia: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/><path d="M10 14.5 12 9.5l2 5M10.7 13h2.6"/>',
  auto: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.5 6h3a3 3 0 0 1 3 3v.5M8.5 18h3a3 3 0 0 0 3-3v-.5"/>',
  tech: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
};
const services = {
  web: { label: 'Diseño web · SEO', color: '#5fd6b5' },
  reservas: { label: 'Reservas online', color: '#f4c95d' },
  ia: { label: 'IA para empresas', color: '#9db4ff' },
  auto: { label: 'Automatización', color: '#ff9f7a' },
  tech: { label: 'Guía técnica', color: '#c9d1d9' },
};
const servicesEn = {
  web: 'Web design · SEO',
  reservas: 'Online booking',
  ia: 'AI for business',
  auto: 'Automation',
  tech: 'Technical guide',
};
const s = services[service] && { ...services[service], ...(lang === 'en' ? { label: servicesEn[service] } : {}) };
const tagline = lang === 'en' ? 'Web development & AI · Spain' : 'Desarrollo web e IA · Jaén y Granada';
if (!s) throw new Error(`Servicio desconocido: ${service}`);

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const size = title.length > 45 ? 76 : title.length > 32 ? 86 : 96;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:1125px;height:750px;font-family:Inter,'DejaVu Sans',sans-serif;color:#f3f5f7;
  background:radial-gradient(circle at 85% 20%, ${s.color}33 0, transparent 45%),
  linear-gradient(135deg,#0f2a44 0%,#163c5f 55%,#0d2238 100%);position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(#ffffff0d 1px,transparent 1px),
  linear-gradient(90deg,#ffffff0d 1px,transparent 1px);background-size:48px 48px;
  mask-image:linear-gradient(120deg,transparent 30%,#000 100%)}
.big{position:absolute;right:-50px;top:-50px;width:400px;height:400px;opacity:.12;color:${s.color}}
.wrap{position:relative;height:100%;padding:72px 80px;display:flex;flex-direction:column}
.chip{display:inline-flex;align-items:center;gap:14px;align-self:flex-start;padding:12px 22px;border-radius:999px;
  background:${s.color}22;border:2px solid ${s.color}88;color:${s.color};font-weight:600;font-size:26px;letter-spacing:.2px}
.chip svg{width:30px;height:30px}
h1{margin-top:auto;margin-bottom:auto;font-size:${size}px;line-height:1.08;font-weight:800;letter-spacing:-1.5px;max-width:930px;
  text-wrap:balance}
.bar{width:120px;height:8px;border-radius:4px;background:${s.color};margin-bottom:28px}
.foot{display:flex;justify-content:space-between;align-items:flex-end;font-size:24px;color:#c8d3de}
.foot b{color:#fff;font-size:28px;display:block;margin-bottom:4px}
</style></head><body><div class="grid"></div>
<svg class="big" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${icons[service]}</svg>
<div class="wrap">
<div class="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[service]}</svg>${s.label}</div>
<h1>${esc(title)}</h1>
<div class="bar"></div>
<div class="foot"><div><b>Daniel Redondo</b>${tagline}</div><div>danielredondoblanco.vercel.app</div></div>
</div></body></html>`;

// Si la versión de Playwright del repo no encuentra su navegador (pasa en la nube),
// usa cualquier Chromium ya instalado en PLAYWRIGHT_BROWSERS_PATH.
async function launch() {
  try {
    return await chromium.launch();
  } catch (err) {
    const { readdirSync, existsSync } = await import('node:fs');
    const root = process.env.PLAYWRIGHT_BROWSERS_PATH || '/opt/pw-browsers';
    const candidates = existsSync(root)
      ? readdirSync(root).flatMap((d) => [
          `${root}/${d}/chrome-headless-shell-linux64/chrome-headless-shell`,
          `${root}/${d}/chrome-linux64/chrome`,
        ])
      : [];
    const exe = candidates.find((p) => existsSync(p));
    if (!exe) throw err;
    return chromium.launch({ executablePath: exe });
  }
}
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1125, height: 750 }, deviceScaleFactor: 2 });
await page.setContent(html, { waitUntil: 'networkidle' });
const png = await page.screenshot({ type: 'png' });
await browser.close();

mkdirSync('src/assets/blog', { recursive: true });
const out = `src/assets/blog/${slug}.webp`;
await sharp(png).resize(1500, 1000).webp({ quality: 85 }).toFile(out);
console.log(`Portada creada: ${out}`);
