#!/bin/bash
# 英語版の道具を入れる（新しい環境で1回）。Kokoro TTS（github.com/thewh1teagle/kokoro-onnx, Apache-2.0）＋モデル（hexgrad/Kokoro-82M, Apache-2.0）
set -e
pip install -q kokoro-onnx soundfile faster-whisper && pip install -q --no-deps num2words
K=${KOKORO_DIR:-$HOME/.cache/kokoro}; mkdir -p $K
[ -f $K/voices.npz ] && { echo "already $K"; exit 0; }
HF_HUB_DISABLE_XET=1 python3 - "$K" <<'PY'
import sys,os,glob,numpy as np
from huggingface_hub import hf_hub_download as d
K=sys.argv[1]; R='onnx-community/Kokoro-82M-v1.0-ONNX'
d(R,'onnx/model_quantized.onnx',local_dir=K)
V=['af_heart','af_bella','af_nicole','af_sarah','am_michael','am_adam','am_puck','am_fenrir','am_eric','bf_emma','bm_george']
for v in V: d(R,f'voices/{v}.bin',local_dir=K)
np.savez(f'{K}/voices.npz',**{os.path.basename(f)[:-4]:np.fromfile(f,dtype=np.float32).reshape(-1,1,256) for f in glob.glob(f'{K}/voices/*.bin')})
print('ok',K)
PY
