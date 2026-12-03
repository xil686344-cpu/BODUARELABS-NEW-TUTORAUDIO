#!/bin/sh
# Prepara cartella www per Xcode: sh ios/copy-www.sh poi trascina ios/www in Xcode (Create folder references).
set -e
cd "$(dirname "$0")"
mkdir -p www/core
cp ../index.html www/ 2>/dev/null || cp ../../index.html www/ || true
cp ../app.js www/ 2>/dev/null || cp ../../app.js www/ || true
if [ -d ../core ]; then cp ../core/*.js www/core/; elif [ -d ../../core ]; then cp ../../core/*.js www/core/; fi
cp ../manifest.json www/ 2>/dev/null || true
cp ../icon.svg www/ 2>/dev/null || true
echo "ios/www pronta"
