# Speech-to-text with faster-whisper on CPU. Usage: python3 -I src/transcribe.py audio16k.wav medium.en transcript.json
import sys,json
from faster_whisper import WhisperModel
m=WhisperModel(sys.argv[2],device="cpu",compute_type="int8")
import numpy as np,wave
w=wave.open(sys.argv[1]);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
segs,info=m.transcribe(a,language="en",beam_size=5,word_timestamps=True,vad_filter=False,temperature=0.0)
out={"model":"faster-whisper "+sys.argv[2],"params":{"language":"en","beam_size":5,"word_timestamps":True,"vad_filter":False,"temperature":0.0,"compute_type":"int8"},"duration":info.duration,"segments":[]}
for s in segs:
    out["segments"].append({"start":round(s.start,2),"end":round(s.end,2),"text":s.text.strip(),"words":[{"w":w.word,"s":round(w.start,2),"e":round(w.end,2),"p":round(w.probability,3)} for w in s.words]})
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text.strip()}")
json.dump(out,open(sys.argv[3],"w"),indent=1)
