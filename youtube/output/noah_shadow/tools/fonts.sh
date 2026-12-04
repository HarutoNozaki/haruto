#!/bin/sh
# Fonts (SIL Open Font License 1.1, named in ../CREDITS): fetched into fonts/, not kept in git.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
get() { [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0; curl -fsSL --retry 2 -o "$D/$1.part" "$2"; mv "$D/$1.part" "$D/$1"; echo "fonts/$1"; }
get CormorantGaramond-SemiBold.ttf "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_iE9GnM.ttf"
get CormorantGaramond-Bold.ttf "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_hg9GnM.ttf"
get ShipporiMincho-ExtraBold.ttf "https://fonts.gstatic.com/s/shipporimincho/v17/VdGDAZweH5EbgHY6YExcZfDoj0B4e9Om5A.ttf"
