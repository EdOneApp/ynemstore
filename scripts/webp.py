"""Convertit les rendus PNG (assets-src/renders) en WebP recadrés pour public/produits."""
from pathlib import Path
from PIL import Image

src = Path("assets-src/renders")
for f in sorted(src.glob("*.png")):
    slug, ic, vue = f.stem.split("__")
    idx, couleur = ic.split("~")
    im = Image.open(f).convert("RGBA")
    # recadrage carré centré sur l'objet, avec marge
    box = im.getbbox()
    if box:
        cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
        side = max(box[2] - box[0], box[3] - box[1]) * 1.14
        side = min(max(side, 600), im.width)
        im = im.crop((int(cx - side / 2), int(cy - side / 2), int(cx + side / 2), int(cy + side / 2)))
    im = im.resize((900, 900), Image.LANCZOS)
    d = Path(f"public/produits/{slug}/couleurs"); d.mkdir(parents=True, exist_ok=True)
    out = d / (f"{couleur}.webp" if vue == "dos" else f"{couleur}-face.webp")
    im.save(out, "WEBP", quality=84, method=6)
    if idx == "0":  # 01 = première couleur de dos, 02 = de face
        im.save(d.parent / ("01.webp" if vue == "dos" else "02.webp"), "WEBP", quality=84, method=6)
print("ok")
