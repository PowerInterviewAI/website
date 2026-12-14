#!/usr/bin/env bash
# Records chapters, twice more if the machine was too busy for one. usage: MEDIA_WORK=<dir> record.sh <chapter>...
cd "$(dirname "$0")"
here=$(pwd -W 2>/dev/null || pwd)
export STUDIO="file:///$here/studio/main.mjs"
for c in "$@"; do
  export CHAPTER="$here/chapters/$c.mjs" OUT="$MEDIA_WORK/rec/$c"
  for try in 1 2 3; do
    timeout 420 "$MEDIA_WORK/app/node_modules/electron/dist/electron.exe" "$MEDIA_WORK/app" > "$MEDIA_WORK/rec-$c.log" 2>&1
    code=$?
    echo "$c: exit $code"
    grep -aE "^(frames|CHAPTER FAILED|Error)|^\s+at .*(chapters|studio)|not on screen|never " "$MEDIA_WORK/rec-$c.log" | tail -8
    [ $code = 0 ] && break
  done
done
