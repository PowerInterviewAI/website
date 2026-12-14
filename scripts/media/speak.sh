#!/usr/bin/env bash
# Speaks the lines of the named chapters (`../tour/story` for the tour), once each.
# usage: MEDIA_WORK=<dir> DEEPGRAM_ENV=<file with DEEPGRAM_API_KEY> speak.sh <chapter>...
cd "$(dirname "$0")"; here=$(pwd -W 2>/dev/null || pwd)
node audio/collect.mjs "$MEDIA_WORK/lines.json" $(for c in "$@"; do echo "$here/chapters/$c.mjs"; done) || exit 1
node audio/speak.mjs "$MEDIA_WORK/lines.json" "$MEDIA_WORK/voice"
