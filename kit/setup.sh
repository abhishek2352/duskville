#!/bin/bash
# Installs everything the kit needs. Safe to run again.
set -e
cd "$(dirname "$0")"
python3 -c "import kokoro_onnx,sherpa_onnx,pyworld,soundfile,scipy,playwright,PIL" 2>/dev/null || pip install -q --break-system-packages kokoro-onnx sherpa-onnx pyworld soundfile scipy playwright pillow
mkdir -p models ~/.fonts && cp -n fonts/*.ttf ~/.fonts/ 2>/dev/null || true; fc-cache -f >/dev/null 2>&1 || true
K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s models/k.onnx ] || { curl -fsSL --retry 3 -o models/k.tmp $K/kokoro-v1.0.onnx && mv models/k.tmp models/k.onnx; }
[ -s models/voices.bin ] || { curl -fsSL --retry 3 -o models/v.tmp $K/voices-v1.0.bin && mv models/v.tmp models/voices.bin; }
[ -d models/sherpa-onnx-whisper-base.en ] || curl -fsSL --retry 3 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj -C models
[ -d node_modules/three ] || npm install --silent --no-audit --no-fund
command -v ffmpeg >/dev/null || { echo "ffmpeg missing"; exit 1; }
echo ready
