#!/usr/bin/env bash
# Sube cdn/ a DigitalOcean Spaces en v5-web/ (servido en https://cdn.mipos.co.cr/v5-web/), público y con caché larga.
# Credenciales: SPACES_KEY, SPACES_SECRET, SPACES_BUCKET, SPACES_REGION (por omisión ~/.mipos-v5.env; nunca en el repositorio).
# Uso: npm run cdn            sube todo lo que cambió (compara el ETag con el MD5 local)
#      npm run cdn -- --todo  sube todo
set -euo pipefail
ENV_FILE="${MIPOS_ENV_FILE:-$HOME/.mipos-v5.env}"
[ -f "$ENV_FILE" ] && { set -a; source "$ENV_FILE"; set +a; }
: "${SPACES_KEY:?falta SPACES_KEY}"; : "${SPACES_SECRET:?falta SPACES_SECRET}"; : "${SPACES_BUCKET:?falta SPACES_BUCKET}"
REGION="${SPACES_REGION:-sfo2}"
BASE="https://$SPACES_BUCKET.$REGION.digitaloceanspaces.com/v5-web"
TODO="${1:-}"
cd "$(dirname "$0")/../cdn"
tipo() { case "${1##*.}" in webp) echo image/webp;; png) echo image/png;; jpg|jpeg) echo image/jpeg;; svg) echo image/svg+xml;; mp4) echo video/mp4;; webm) echo video/webm;; pdf) echo application/pdf;; exe) echo application/vnd.microsoft.portable-executable;; zip) echo application/zip;; *) echo application/octet-stream;; esac; }
subidos=0; iguales=0
while IFS= read -r -d '' f; do
  ruta="${f#./}"
  md5=$(md5 -q "$f" 2>/dev/null || md5sum "$f" | cut -d' ' -f1)
  if [ "$TODO" != "--todo" ]; then
    etag=$(curl -sI "https://cdn.mipos.co.cr/v5-web/$ruta" | tr -d '\r' | awk -F'"' 'tolower($0) ~ /^etag:/ {print $2}')
    if [ "$etag" = "$md5" ]; then iguales=$((iguales+1)); continue; fi
  fi
  cache="public, max-age=31536000"
  case "$ruta" in *.pdf|*.exe|*.zip) cache="public, max-age=86400";; esac
  codigo=$(curl -s -o /dev/null -w "%{http_code}" --aws-sigv4 "aws:amz:$REGION:s3" --user "$SPACES_KEY:$SPACES_SECRET" \
    -X PUT -H "x-amz-acl: public-read" -H "Content-Type: $(tipo "$ruta")" -H "Cache-Control: $cache" \
    --data-binary "@$f" "$BASE/$ruta")
  [ "$codigo" = "200" ] || { echo "ERROR $codigo $ruta"; exit 1; }
  echo "subido  $ruta"; subidos=$((subidos+1))
done < <(find . -type f ! -name '.DS_Store' -print0)
echo "listo: $subidos subidos, $iguales sin cambios"
