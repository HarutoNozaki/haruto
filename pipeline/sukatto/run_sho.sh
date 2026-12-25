# usage: run_sho.sh <dir> …  音声(VOICEVOX)→yomi_check
cd "$(dirname "$0")"; R=$PWD
(cd /opt/vv/opt/voicevox_engine && exec ./run --host 127.0.0.1 >/tmp/vv.log 2>&1) & V=$!
for i in $(seq 60); do curl -s 127.0.0.1:50021/version >/dev/null && break; sleep 1; done
for d in "$@"; do (cd $d && SPEED=${SPEED:-1.2} python3 ../tts.py); done
kill $V; pkill -P $V
