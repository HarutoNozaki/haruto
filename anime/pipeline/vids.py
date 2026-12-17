import json, subprocess
U = {
 "s1":"https://v3b.fal.media/files/b/0ab6cfe4/JzKFT9B-2nygMq-Zl8T4T_o8OsJG49.png",
 "s2":"https://v3b.fal.media/files/b/0ab6cfe4/ZOpEKBw1nef8Wyjuo0RPQ_iIGb5bnn.png",
 "s3":"https://v3b.fal.media/files/b/0ab6cfe4/Aal71v9fs9GmXMBLNH6So_cJtVmLRt.png",
 "s4":"https://v3b.fal.media/files/b/0ab6cfe9/oSXE2UgLoEkFBj_mT10vx_ttxiFjcl.png",
 "s5":"https://v3b.fal.media/files/b/0ab6cfe5/TrdR6dmZNLBrkuT_QoaDd_YJZBWZex.png",
 "s6":"https://v3b.fal.media/files/b/0ab6cfe4/fJQzHNwNiXgIGQHX7BMs0_2lHn2ZYo.png",
}
P = {
 "s1":"Slow cinematic camera tilt down from the starry Milky Way sky to the seaside town. The shooting star glides across the sky leaving a fading trail. Stars twinkle, lighthouse beam slowly sweeps, gentle waves shimmer. Smooth anime animation, steady camera.",
 "s2":"The glass wind chime sways gently in the night breeze, the sheer curtain flutters, the star fragments inside the jar pulse softly with light. Subtle slow camera push in. Calm, quiet anime animation.",
 "s3":"Night wind blows the girl's long hair and skirt in flowing anime motion; she slowly lifts her face toward the sky. Stars twinkle, town lights flicker softly below. Slow gentle camera push in toward her back.",
 "s4":"The meteor shower intensifies: glowing cyan and golden falling stars streak diagonally down across the sky continuously, their reflections dance on the sea, lighthouse beam sweeps. Slow upward camera drift. Magical, epic anime animation.",
 "s5":"The girl's eyes widen in wonder as light from the falling stars flickers across her face, wind lifts strands of her hair, she blinks once slowly and a faint smile forms. Sparkle particles drift. Subtle camera push in. Expressive anime animation.",
 "s6":"The glowing star fragment slowly descends and settles into her open palm, then its light swells brighter and brighter, rays and sparkles bursting outward until the light fills the screen. Her fingers gently close around it. Anime animation.",
}
procs=[]
for k in U:
    payload={"prompt":P[k],"image_url":U[k],"duration":"5","negative_prompt":"blur, distortion, morphing face, extra fingers, low quality, text, watermark","cfg_scale":0.5}
    procs.append((k,subprocess.Popen(["python3","fal.py","fal-ai/kling-video/v2.5-turbo/pro/image-to-video",json.dumps(payload),f"vid/{k}.mp4"],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)))
for k,p in procs: print(k,p.communicate()[0].strip()[:300],flush=True)
