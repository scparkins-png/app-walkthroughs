# © 2026 SP Data Consultancy Ltd. Studio look: the AI voiceover, one WAV per spoken line, so the picture can follow the words.
# Usage: python3 studio/voice.py <work folder> [model folder]     Reads <work>/script.json, writes <work>/voice/ and voice.json
import json, os, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
work = sys.argv[1]; models = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser('~/tts')
s = json.load(open(os.path.join(work, 'script.json')))
k = Kokoro(os.path.join(models, 'kokoro-v1.0.onnx'), os.path.join(models, 'voices-v1.0.bin'))
os.makedirs(os.path.join(work, 'voice'), exist_ok=True)
out = {}
for i, sc in enumerate(s['scenes']):
    for j, l in enumerate(sc['lines']):
        text = l.get('tts') or l['say']
        a, sr = k.create(text, voice=s['voice'], speed=s.get('speed', 1.0), lang='en-gb')
        loud = np.where(np.abs(a) > 0.012)[0]                       # trim the silence at each end
        a = a[max(0, loud[0] - int(.03 * sr)): loud[-1] + int(.09 * sr)]
        sf.write(os.path.join(work, 'voice', f'{i}-{j}.wav'), a, sr)
        out[f'{i}-{j}'] = {'d': round(len(a) / sr, 3), 'phonemes': k.tokenizer.phonemize(text, 'en-gb')}
json.dump(out, open(os.path.join(work, 'voice.json'), 'w'), indent=1, ensure_ascii=False)
print('voice', round(sum(v['d'] for v in out.values()), 1), 's of speech')
