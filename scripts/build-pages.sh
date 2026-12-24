#!/bin/bash
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
WORK=$(mktemp -d "${TMPDIR:-/tmp}/landing-pages.XXXXXX")
trap 'rm -rf "$WORK"' EXIT
rsync -a --exclude=.git --exclude=.next --exclude=node_modules --exclude=out --exclude=tsconfig.tsbuildinfo --exclude='.env*' --exclude=app/api --exclude=public/doctor-dorozhkin.jpg --exclude=public/doctor-hero.jpg --exclude=public/dorozhkin-portrait.jpg --exclude=public/hero-portrait.webp "$ROOT/" "$WORK/"
ln -s "$ROOT/node_modules" "$WORK/node_modules"
cd "$WORK"
# Next static export needs metadata handlers marked static, whereas server cacheComponents forbids that route option.
printf '\nexport const dynamic = "force-static";\n' >> app/robots.ts
printf '\nexport const dynamic = "force-static";\n' >> app/sitemap.ts
STATIC_EXPORT=1 NEXT_PUBLIC_STATIC_BOOKING=1 NEXT_PUBLIC_SITE_URL=https://yakovdorozhkin.ru npm run build -- --webpack
printf 'yakovdorozhkin.ru\n' > out/CNAME
touch out/.nojekyll
mkdir -p "$ROOT/out"
rsync -a --delete out/ "$ROOT/out/"
printf 'Built %s/out\n' "$ROOT"
