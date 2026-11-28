// Image Open Graph (1200×630) + icône Apple (180×180). node scripts/og.cjs (PLAYWRIGHT=chemin)
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const f = (p) => "file://" + path.join(root, p);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const html = path.join(root, "assets-src/og.html");
  fs.writeFileSync(html, `<html><body style="margin:0;width:1200px;height:630px;overflow:hidden;font-family:Poppins,system-ui;background:radial-gradient(90% 90% at 75% 40%,#2f3fc4 0%,#1e2a8a 40%,#0b1150 100%);color:#fff;position:relative">
  <img src="${f("public/brand/ynem-horizontal-blanc.svg")}" style="position:absolute;left:70px;top:70px;height:92px">
  <div style="position:absolute;left:70px;top:230px;font-size:64px;font-weight:700;letter-spacing:-2px;line-height:1.02;width:600px">Connectez-vous<br>à l'authenticité.</div>
  <div style="position:absolute;left:72px;top:420px;font-size:24px;opacity:.8;width:560px">iPhone, Mac, iPad, AirPods, Apple Watch authentiques · Marché Samsung, Treichville · Commande WhatsApp</div>
  <img src="${f("public/produits/ynem-0003-iphone-17-pro-max/couleurs/bleu-intense.webp")}" style="position:absolute;right:150px;top:40px;height:560px;transform:rotate(-8deg)">
  <img src="${f("public/produits/ynem-0001-iphone-18-pro-max/01.webp")}" style="position:absolute;right:-10px;top:60px;height:580px;transform:rotate(6deg)">
  </body></html>`);
  await p.goto("file://" + html); await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(root, "public/og.jpg"), type: "jpeg", quality: 88 });
  await p.setViewportSize({ width: 180, height: 180 });
  await p.goto(f("public/brand/ynem-app-icon.svg"));
  await p.screenshot({ path: path.join(root, "public/brand/apple-touch-icon.png"), omitBackground: true });
  await b.close();
})();
