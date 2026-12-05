#!/usr/bin/env bash
set -euo pipefail
ROOT="/home/anatoly/nadi-art"
HERO="$ROOT/public/hero"
ASSETS="/mnt/c/Users/wwwmi/.cursor/projects/wsl-localhost-Ubuntu-home-anatoly-nadi-art/assets"
MVP="$ROOT/tmp/mvp"
NADYA="$MVP/Надя"

mkdir -p "$HERO"

cp "$NADYA/рыбы..jpg" "$HERO/red-blue-sea.jpg"
cp "$MVP/Uc9j9O1RoSb9xPh01yS6JvVdCPci-QoX1Ce4byNOymAJP5WX__D4BHCnZ57XpTtH58afdvCJgJybF7lIoc7v5GTc.jpg" "$HERO/restless-sea.jpg"
cp "$MVP/0h1yw9BouQpiPdfALslo1VLWAH46L3XlWKSFKW-2t1HwA3O1H0BDBVQuJw_SBq7pgfadyqlmljUug22QFns0NwiawLJCkQ.jpg" "$HERO/tower-flowers.jpg"
cp "$MVP/ZxtxBbI6g_cGUTB3swzQx5Yf5cmfkv-5Td1XoPYcSdkm9dpJvCSViNLIT2qHCno2ckMIde51ywbhf5ojVmMWPzYGv11rrg.jpg" "$HERO/primal-form.jpg"
cp "$MVP/qONjwe_YFkudEPZN4fVYphLdPmd9zSYL-Ld_29A0KQxY224yoe-q0zyE1dqOdINjEbXzJEV1tcwbKxBasqrrkEY8.jpg" "$HERO/peonies.jpg"
cp "$MVP/OCOMvE9prPB3Iv-IFYSipEWxkl3ofSNxaA1kYqgAyo38-4-osRtyvdsFYwCyE1gFMIYFG7NQYVdpfUUpu35C1ZgE.jpg" "$HERO/purple-horizon.jpg"
cp "$MVP/U59mMlZW_SKDdapZftarTQgwjns8veIC4PB6_WjvgmqYXiC3uYAXSJBxnfLEri9sTk9bT0yIbupEe5VuWdzWMnLZzbDFLQ.jpg" "$HERO/radial-burst.jpg"
cp "$NADYA/f2L4eICNB5VlVg2lUkLL324a0GR5U0tiGAATCdJ4rn1bB-F1TrjBKyOPaVyN2U8kJ6GyftYpgO9jeOg54XwBVql1.jpg" "$HERO/nadi-on-water-raw.jpg"

# Generated portraits
if [[ -f "$ASSETS/nadi-portrait.jpg" ]]; then
  cp "$ASSETS/nadi-portrait.jpg" "$HERO/nadi-portrait.jpg"
fi
if [[ -f "$ASSETS/nadi-on-water-enhanced.jpg" ]]; then
  cp "$ASSETS/nadi-on-water-enhanced.jpg" "$HERO/nadi-on-water.jpg"
fi

python3 <<'PY'
from pathlib import Path
try:
    from PIL import Image, ImageEnhance, ImageFilter, ImageOps
except ImportError:
    print("PIL not available, skipping enhancement")
    raise SystemExit(0)

hero = Path("/home/anatoly/nadi-art/public/hero")

def enhance(path: Path, crop=None, contrast=1.08, color=1.06, sharp=1.15):
    img = Image.open(path).convert("RGB")
    if crop:
        w, h = img.size
        l, t, r, b = crop
        img = img.crop((int(w*l), int(h*t), int(w*r), int(h*b)))
    img = ImageOps.autocontrast(img, cutoff=1)
    img = ImageEnhance.Contrast(img).enhance(contrast)
    img = ImageEnhance.Color(img).enhance(color)
    img = ImageEnhance.Sharpness(img).enhance(sharp)
    out = path.with_name(path.stem + "-web.jpg")
    img.save(out, "JPEG", quality=92, optimize=True)
    img.save(path, "JPEG", quality=92, optimize=True)
    print(f"enhanced {path.name} -> {img.size}")

# Crop framed/cluttered photos toward canvas
enhance(hero / "red-blue-sea.jpg", crop=(0.02, 0.02, 0.98, 0.98), contrast=1.1, color=1.08, sharp=1.2)
enhance(hero / "restless-sea.jpg", crop=(0.01, 0.01, 0.99, 0.99))
enhance(hero / "tower-flowers.jpg", crop=(0.03, 0.02, 0.97, 0.98), contrast=1.12, color=1.1)
enhance(hero / "primal-form.jpg", crop=(0.02, 0.02, 0.98, 0.98), contrast=1.1, color=1.05)
enhance(hero / "peonies.jpg", crop=(0.04, 0.05, 0.96, 0.95), contrast=1.1, color=1.08, sharp=1.25)
enhance(hero / "purple-horizon.jpg", crop=(0.12, 0.08, 0.88, 0.92), contrast=1.12, color=1.08)
enhance(hero / "radial-burst.jpg", crop=(0.08, 0.08, 0.92, 0.92), contrast=1.15, color=1.1, sharp=1.2)
if (hero / "nadi-portrait.jpg").exists():
    enhance(hero / "nadi-portrait.jpg", contrast=1.05, color=1.04, sharp=1.05)
if (hero / "nadi-on-water.jpg").exists():
    enhance(hero / "nadi-on-water.jpg", contrast=1.08, color=1.05, sharp=1.1)
print("done")
PY

ls -la "$HERO"
