#!/usr/bin/env bash
# Local (necesita ImageMagick): crea la versión de 720 px de cada imagen ancha de cdn/img y actualiza
# src/data/imagenes.json con sus medidas. Después: npm run cdn y commit del json.
set -euo pipefail; cd "$(dirname "$0")/.."
for f in cdn/img/*/*.webp; do case $f in *-720.webp) continue;; esac
  [ -f "${f%.webp}-720.webp" ] && continue
  [ "$(magick identify -format %w "$f")" -gt 900 ] && magick "$f" -resize 720x -quality 82 "${f%.webp}-720.webp"
done
python3 - <<'PY'
import subprocess,json,glob,os
m={}
for f in sorted(glob.glob('cdn/img/**/*.*',recursive=True)):
  if '-720.' in f: continue
  w,h=subprocess.check_output(['magick','identify','-format','%w %h',f+'[0]']).decode().split()
  v=f.rsplit('.',1); m[f[8:]]={'w':int(w),'h':int(h),'m':os.path.exists(v[0]+'-720.'+v[1])}
json.dump(m,open('src/data/imagenes.json','w'),indent=1); print(len(m),'imágenes')
PY
