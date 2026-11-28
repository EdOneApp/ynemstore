// Génère les visuels 3D des produits depuis la page /studio (serveur de dev lancé sur PORT).
// node scripts/render.mjs [filtre-slug]   →  public/produits/<slug>/01.webp, 02.webp, couleurs/<couleur>.webp
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const PORT = process.env.PORT || 3210;
const SIZE = 1000;
const only = process.argv[2];

const b = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const page = await b.newPage({ viewport: { width: SIZE, height: SIZE } });
const base = `http://localhost:${PORT}/studio/`;
await page.goto(base);
await page.waitForFunction(() => window.__catalogue);
const cat = await page.evaluate(() => window.__catalogue);
const tmp = path.resolve("assets-src/renders");
fs.mkdirSync(tmp, { recursive: true });
let n = 0;
for (const p of cat) {
  if (only && !p.slug.includes(only)) continue;
  const dir = `public/produits/${p.slug}`;
  fs.mkdirSync(`${dir}/couleurs`, { recursive: true });
  for (const [i, c] of p.couleurs.entries()) {
    for (const vue of ["dos", "face"]) {
      for (let essai = 0; ; essai++) {
        const page = await b.newPage({ viewport: { width: SIZE, height: SIZE } });
        await page.goto(`${base}?slug=${p.slug}&c=${i}&vue=${vue}`);
        try {
          await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
          await page.screenshot({ path: path.join(tmp, `${p.slug}__${i}~${c}__${vue}.png`), omitBackground: true });
          await page.close();
          break;
        } catch (e) {
          await page.close();
          if (essai >= 2) throw e;
          console.log("… nouvel essai", p.slug, c, vue);
        }
      }
      n++;
    }
  }
  console.log("✓", p.slug);
}
await b.close();
console.log(n, "rendus PNG dans assets-src/renders — lancer python3 scripts/webp.py");
