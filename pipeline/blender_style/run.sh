#!/bin/bash
# 6つの見本を2つ同時に書き出す（途中で止まっても続きから）
cd "$(dirname "$0")"; mkdir -p out; printf '%s\n' s4_clay s1_body s5_toon s3_fur s2_mini s6_phys | xargs -P 2 -I{} sh -c 'python3 {}.py > out/{}.log 2>&1; echo {} done >> out/run.log'
