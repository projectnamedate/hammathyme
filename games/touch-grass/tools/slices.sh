#!/bin/sh
# Mesh -> sprite-stack strip, through the sprite-stacking skill's mesh route.
#   sh tools/slices.sh <name> <px> [front-axis]
# Reads the latest out/props/<name>/<name>-mesh-vNN.glb, writes out/props/<name>/views-vNN/ and
# public/art/<name>.png + .json (the game loads every name listed in public/art/strips.json).
set -e
name=$1; px=$2; front=${3:--Y}
here=$(cd "$(dirname "$0")/.." && pwd)
skill=/Users/hammer/Desktop/vibe/skills/sprite-stacking/scripts
dir=$here/out/props/$name
glb=$(ls "$dir"/$name-mesh-v*.glb | sort | tail -1)
v=1; while [ -e "$dir/views-v$(printf %02d $v)" ]; do v=$((v+1)); done
views=$dir/views-v$(printf %02d $v)
"/Applications/Blender 5.2.app/Contents/MacOS/Blender" -b --factory-startup --python-exit-code 1 -P "$skill/mesh_views.py" -- "$glb" "$views" --px "$px" --front "$front" > "$views.log" 2>&1
mkdir -p "$here/public/art"
uv run -q "$skill/views_to_slices.py" --top "$views/top.png" --side "$views/side.png" --front "$views/front.png" --back "$views/back.png" \
  --occupancy "$views/occupancy.json" --colours 20 --shade 0.22 "$views/slices.png"
cp "$views/slices.png" "$here/public/art/$name.png"
python3 - "$views/slices.json" "$here/public/art/$name.json" <<'EOF'
import json, sys
m = json.load(open(sys.argv[1])); json.dump({k: m[k] for k in ('count', 'slice_w', 'slice_h')}, open(sys.argv[2], 'w'))
print(sys.argv[2], m['count'], 'slices of', m['slice_w'], 'x', m['slice_h'])
EOF
