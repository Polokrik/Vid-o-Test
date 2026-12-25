#!/bin/bash
# usage : bash finir.sh <film> <image.mp4 ou dossier d'images %04d.jpg> [crf]   ajoute la musique et range le film dans ce projet
set -e; ici=$(cd "$(dirname "$0")"; pwd); f=$1; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; v=$2
[ -d "$v" ] && ffmpeg -v error -y -framerate 24 -i "$v/%04d.jpg" -vf "scale=1080:1920:flags=lanczos" -c:v libx264 -crf 12 -preset veryfast -pix_fmt yuv420p "$T/v.mp4" && v="$T/v.mp4"
PARTITIONS="$ici/partitions.py" CRF=${3:-21} bash "$ici/../../petites-boucles/source/son.sh" "$f" "$v" "$ici/../$f.mp4"
