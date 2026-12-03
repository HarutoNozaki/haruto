#!/bin/bash
# 新しいコンテナ用の準備: 描画ライブラリ + VOICEVOX engine (/opt/vv)
set -e
cd "$(dirname "$0")"
[ -d node_modules/@napi-rs/canvas ] || npm install --no-audit --no-fund >/dev/null
python3 -c "import numpy" 2>/dev/null || pip install -q numpy
if [ ! -x /opt/vv/opt/voicevox_engine/run ]; then
  mkdir -p /opt/vv
  TOK=$(curl -sS "https://auth.docker.io/token?service=registry.docker.io&scope=repository:voicevox/voicevox_engine:pull" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
  curl -sSL --retry 3 -H "Authorization: Bearer $TOK" https://registry-1.docker.io/v2/voicevox/voicevox_engine/blobs/sha256:920e8e05e3d53f63043f43011d65b15aa2b6b58b3126184638ae3e0a1d21198b | tar -xz -C /opt/vv
fi
echo "setup ok: VOICEVOX=/opt/vv/opt/voicevox_engine"
