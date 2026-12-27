#!/bin/bash
# 2つに分けて書き出す（途中で止まっても続きから）
cd "$(dirname "$0")"; export Q=1 SPP=5 NOSSS=1 DET=1 TH=2
python3 scene.py 0 2 > out/r0.log 2>&1 & python3 scene.py 1 2 > out/r1.log 2>&1 & wait
