// Redessine le logo Ynem Store (relevé sur une photo floue du sac) en géométrie propre.
// Sortie : src/components/brand/mark.ts (polygones partagés par le SVG et la 3D) + public/logo.svg + public/brand/*.svg
// Lancer : node scripts/logo.mjs
import fs from "node:fs";
import opentype from "opentype.js";

const BLUE = "#1E2A8A";
const R = 100; // rayon de l'anneau (axe)
const W = 18; // épaisseur du trait
const RI = R - W / 2;
const RO = R + W / 2;
const C_IN = 11; // demi-largeur du canal en « Y »
const C_OUT = C_IN + W;
const NOTCH = 13; // degrés : l'encoche qui ouvre chaque branche (effet « connecteur »)
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;
const pt = (r, a) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))];
const round = (p) => p.map((v) => Math.round(v * 100) / 100);

function arc(r, a0, a1, steps = 28) {
  const out = [];
  for (let i = 0; i <= steps; i++) out.push(pt(r, a0 + ((a1 - a0) * i) / steps));
  return out;
}

// point sur la droite parallèle à la direction phi, décalée de c côté « side » (+1 = sens trigo), à la distance r du centre
const onLine = (phi, c, r, side) => pt(r, phi + side * deg(Math.asin(c / r)));

function unit(theta) {
  const p1 = theta + 60; // bras côté trigo
  const p2 = theta - 60; // bras côté horaire
  // Chevron (V pointé vers le centre)
  const inner = pt(C_IN / Math.sin(rad(60)), theta);
  const outer = pt(C_OUT / Math.sin(rad(60)), theta);
  const chevron = [
    inner,
    onLine(p1, C_IN, RO, -1),
    ...arc(RO, p1 - deg(Math.asin(C_IN / RO)), p1 - deg(Math.asin(C_OUT / RO)), 4).slice(1, -1),
    onLine(p1, C_OUT, RO, -1),
    outer,
    onLine(p2, C_OUT, RO, +1),
    ...arc(RO, p2 + deg(Math.asin(C_OUT / RO)), p2 + deg(Math.asin(C_IN / RO)), 4).slice(1, -1),
    onLine(p2, C_IN, RO, +1),
  ];
  // Arc de l'anneau : part de l'encoche (côté p2) et rejoint le bras p1 par une coupe parallèle au canal
  const aStart = p2 + deg(Math.asin(C_OUT / R)) + NOTCH;
  const ring = [
    ...arc(RO, aStart, p1 - deg(Math.asin(C_IN / RO)), 40),
    ...arc(RI, p1 - deg(Math.asin(C_IN / RI)), aStart, 40),
  ];
  return { chevron: chevron.map(round), ring: ring.map(round) };
}

const UNITS = [90, 210, 330].map(unit);
const shapes = UNITS.flatMap((u) => [u.ring, u.chevron]);

// SVG : y vers le bas
const toPath = (poly, dx = 0, dy = 0, s = 1) =>
  "M" + poly.map(([x, y]) => `${(dx + x * s).toFixed(2)} ${(dy - y * s).toFixed(2)}`).join("L") + "Z";
const markPaths = (dx, dy, s) => shapes.map((p) => toPath(p, dx, dy, s));

fs.writeFileSync(
  "src/components/brand/mark.ts",
  `// Généré par scripts/logo.mjs — ne pas éditer à la main.
// Polygones du symbole Ynem (repère mathématique, rayon extérieur ${RO}), partagés par le SVG et la 3D.
export const MARK_RADIUS = ${RO};
export const MARK_SHAPES: [number, number][][] = ${JSON.stringify(shapes)};
export const MARK_PATHS: string[] = ${JSON.stringify(markPaths(0, 0, 1))};
`,
);

// Mot « ynem » + « STORE » vectorisés depuis Poppins
const load = (w) => {
  const b = fs.readFileSync(`node_modules/@fontsource/poppins/files/poppins-latin-${w}-normal.woff`);
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const bold = load(700);
const semi = load(600);
function textPath(font, text, size, cx, baseline, tracking = 0) {
  const glyphs = font.stringToGlyphs(text);
  const scale = size / font.unitsPerEm;
  let width = 0;
  glyphs.forEach((g, i) => (width += g.advanceWidth * scale + (i < glyphs.length - 1 ? tracking : 0)));
  let x = cx - width / 2;
  let d = "";
  for (const g of glyphs) {
    d += g.getPath(x, baseline, size).toPathData(2);
    x += g.advanceWidth * scale + tracking;
  }
  return { d, width };
}

const mark = (fill, cx, cy, s) => `<g fill="${fill}">${markPaths(cx, cy, s).map((d) => `<path d="${d}"/>`).join("")}</g>`;
const word = textPath(bold, "ynem", 128, 200, 398);
const store = textPath(semi, "STORE", 40, 200, 452, 9);

const svg = (fg, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" role="img" aria-label="Ynem Store">
${bg ? `<rect width="400" height="480" fill="${bg}"/>` : ""}${mark(fg, 200, 142, 1.2)}
<path fill="${fg}" d="${word.d}"/>
<path fill="${fg}" d="${store.d}"/>
</svg>
`;
const markSvg = (fg, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-120 -120 240 240" role="img" aria-label="Ynem Store">
${bg ? `<rect x="-120" y="-120" width="240" height="240" rx="54" fill="${bg}"/>` : ""}${mark(fg, 0, 0, bg ? 0.82 : 1)}
</svg>
`;
const horiz = (fg) => {
  const w = textPath(bold, "ynem", 120, 0, 0);
  const s = textPath(semi, "STORE", 34, 0, 0, 7);
  const x0 = 250;
  const wd = textPath(bold, "ynem", 120, x0 + w.width / 2, 142);
  const st = textPath(semi, "STORE", 34, x0 + s.width / 2 + 4, 196, 7);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(x0 + Math.max(w.width, s.width) + 10)} 230" role="img" aria-label="Ynem Store">
${mark(fg, 115, 115, 0.98)}<path fill="${fg}" d="${wd.d}"/><path fill="${fg}" d="${st.d}"/>
</svg>
`;
};

fs.writeFileSync("public/logo.svg", svg(BLUE));
fs.writeFileSync("public/brand/ynem-logo-blanc.svg", svg("#FFFFFF", BLUE));
fs.writeFileSync("public/brand/ynem-mark.svg", markSvg(BLUE));
fs.writeFileSync("public/brand/ynem-mark-blanc.svg", markSvg("#FFFFFF"));
fs.writeFileSync("public/brand/ynem-app-icon.svg", markSvg("#FFFFFF", BLUE));
fs.writeFileSync("public/brand/ynem-horizontal.svg", horiz(BLUE));
fs.writeFileSync("public/brand/ynem-horizontal-blanc.svg", horiz("#FFFFFF"));
console.log("logo ok");
