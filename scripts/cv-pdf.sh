#!/bin/sh
# Prints public/cv/index.html to public/Ceyhun_Topcu_Resume.pdf with local Chrome.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --no-pdf-header-footer --virtual-time-budget=5000 \
  --print-to-pdf="$PWD/public/Ceyhun_Topcu_Resume.pdf" "file://$PWD/public/cv/index.html"
