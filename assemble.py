# © 2026 Stuart Parkins. Joins the cards, recordings and voiceover into the finished videos:
#   <name>-walkthrough-16x9.mp4   widescreen, phone beside the scene title (YouTube, website)
#   <name>-short-9x16.mp4         upright Short, with short labels burned in for muted viewing
#   <name>-captions.srt           captions for the widescreen video (upload to YouTube separately)
#   <name>-youtube.txt            title, description with chapters, tags and settings, when app.js has `youtube`
# Usage: python3 assemble.py <app folder> <work folder> <output folder>
import json, os, re, subprocess, sys

app_dir, work, out_dir = (os.path.abspath(a) for a in sys.argv[1:4])
os.makedirs(out_dir, exist_ok=True)
app = json.loads(subprocess.check_output(['node', '-e',
    "const a=require(process.argv[1]);console.log(JSON.stringify({name:a.name,url:a.url,youtube:a.youtube||null,demoLabel:a.demoLabel||null,scenes:a.scenes.map(s=>({id:s.id,title:s.title||s.id,say:s.say,card:s.card||null,clip:s.clip||null,short:s.short!==false}))}))",
    os.path.join(app_dir, 'app.js')]))
timings = json.load(open(os.path.join(work, 'timings.json')))
voice = json.load(open(os.path.join(work, 'voice', 'durations.json')))
layout = json.load(open(os.path.join(work, 'cards', 'layout.json')))
lead = timings['_meta']['lead']
cards, segs = os.path.join(work, 'cards'), os.path.join(work, 'segments')
os.makedirs(segs, exist_ok=True)
slug = re.sub(r'[^a-z0-9]+', '-', app['name'].lower()).strip('-')
FPS = 30
ENC = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', str(FPS),
       '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2']

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-2500:]); sys.exit(1)

def segment(scene, fmt):
    sid, dur = scene['id'], timings[scene['id']]['duration']
    wav = os.path.join(work, 'voice', sid + '.wav')
    out = os.path.join(segs, f'{fmt}-{sid}.mp4')
    audio = f'[a0]adelay={int(lead*1000)}|{int(lead*1000)},apad,atrim=0:{dur:.3f}[a]'
    if scene['card'] == 'clip':
        # Recorded footage (e.g. Zoho's own screen): crop, blur the listed boxes for their time ranges,
        # cut the segments, fit it into the frame drawn by cards.js and hold the last frame to the end.
        c, box = scene['clip'], layout['clips'][sid][fmt]
        cx, cy, cw, ch = c['crop']
        f, v = [f'[1:v]crop={cw}:{ch}:{cx}:{cy},setsar=1,format=gbrp[c0]'], 'c0'
        for i, (x, y, w, h, t0, t1) in enumerate(c.get('blur', [])):
            f.append(f"[{v}]split[m{i}][b{i}];[b{i}]crop={w}:{h}:{x - cx}:{y - cy},scale={max(2, w // 14)}:{max(2, h // 14)}:flags=area,scale={w}:{h}:flags=bilinear,gblur=sigma=4[bb{i}];"
                     f"[m{i}][bb{i}]overlay={x - cx}:{y - cy}:enable='between(t,{t0},{t1})'[c{i + 1}]")
            v = f'c{i + 1}'
        n = len(c['segments'])
        f.append(f'[{v}]split={n}' + ''.join(f'[s{i}]' for i in range(n)) if n > 1 else f'[{v}]null[s0]')
        for i, (a, b) in enumerate(c['segments']):
            f.append(f'[s{i}]trim={a}:{b},setpts=PTS-STARTPTS[t{i}]')
        f.append(''.join(f'[t{i}]' for i in range(n)) + f"concat=n={n}:v=1:a=0,fps={FPS},format=yuv444p,scale={box['w']}:{box['h']}:flags=lanczos,"
                 f"tpad=stop_mode=clone:stop_duration=600[clip]")
        png = os.path.join(cards, f'clip-{sid}-{fmt}.png')
        f.append(f"[0]format=yuv420p[bg];[bg][clip]overlay={box['x']}:{box['y']}:shortest=0,format=yuv420p,fade=t=in:st=0:d=0.35[v]")
        f.append(f'[2]aformat=channel_layouts=stereo,volume=4dB[a0];{audio}')
        run(['ffmpeg', '-y', '-loop', '1', '-framerate', str(FPS), '-i', png, '-i', c['file'], '-i', wav,
             '-filter_complex', ';'.join(f), '-map', '[v]', '-map', '[a]', '-t', f'{dur:.3f}', *ENC, out])
    elif scene['card']:
        png = os.path.join(cards, f"text-{sid}-{fmt}.png" if scene['card'] == 'text' else f"{scene['card']}-{fmt}.png")
        fade = (f"fade=t=in:st=0:d=0.35" if scene['card'] in ('intro', 'text') else f"fade=t=out:st={dur-0.5:.3f}:d=0.5")
        run(['ffmpeg', '-y', '-loop', '1', '-framerate', str(FPS), '-i', png, '-i', wav,
             '-filter_complex', f'[0]format=yuv420p,{fade}[v];[1]aformat=channel_layouts=stereo,volume=4dB[a0];{audio}',
             '-map', '[v]', '-map', '[a]', '-t', f'{dur:.3f}', *ENC, out])
    else:
        g = layout[fmt]
        frames = os.path.join(work, 'frames', sid, 'list.ffconcat')
        bg = os.path.join(cards, f'bg-{fmt}-{sid}.png')
        mask = os.path.join(cards, f'mask-{fmt}.png')
        fc = (f"[1]fps={FPS},scale={g['phoneW']}:{g['phoneH']}:flags=lanczos,format=rgba[ph];"
              f"[2]format=gray,scale={g['phoneW']}:{g['phoneH']}[m];[ph][m]alphamerge[phr];"
              f"[0][phr]overlay={g['x']}:{g['y']}:shortest=0,format=yuv420p[v];"
              f"[3]aformat=channel_layouts=stereo,volume=4dB[a0];{audio}")
        run(['ffmpeg', '-y', '-loop', '1', '-framerate', str(FPS), '-i', bg,
             '-f', 'concat', '-safe', '0', '-i', frames, '-loop', '1', '-i', mask, '-i', wav,
             '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-t', f'{dur:.3f}', *ENC, out])
    return out

def join(files, out):
    lst = os.path.join(segs, os.path.basename(out) + '.txt')
    open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
    run(['ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', out])

def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'

def wrap(text, width=42):
    words, lines, cur = text.split(), [], ''
    for w in words:
        if cur and len(cur) + 1 + len(w) > width: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    lines.append(cur)
    return lines

def captions():
    # One caption block per sentence (two lines at most), timed by its share of the line's length.
    n, t, blocks = 1, 0.0, []
    for s in app['scenes']:
        start, vd = t + lead, voice[s['id']]
        parts = re.split(r'(?<=[.?!])\s+', s['say'].strip())
        chunks = []
        for p in parts:
            # Split long sentences into evenly sized blocks of up to two lines, so no word is left on its own.
            pieces = [p]
            if len(p) > 80:   # split at the comma nearest the middle, or failing that the middle word
                commas = [m.end() for m in re.finditer(r',\s', p)]
                cut = min(commas, key=lambda c: abs(c - len(p) / 2)) if commas else None
                if cut is None or abs(cut - len(p) / 2) > len(p) * 0.3:
                    w = p.split(); cut = len(' '.join(w[:len(w) // 2])) + 1
                pieces = [p[:cut].strip(), p[cut:].strip()]
            for chunk in pieces:
                ls = wrap(chunk, max(24, -(-len(chunk) // 2) + 6)) if len(chunk) > 42 else [chunk]
                chunks.append('\n'.join(ls))
        total = sum(len(c) for c in chunks); c0 = start
        for c in chunks:
            d = vd * len(c) / total
            blocks.append(f'{n}\n{ts(c0)} --> {ts(c0 + d)}\n{c}\n'); n += 1; c0 += d
        t += timings[s['id']]['duration']
    open(os.path.join(out_dir, f'{slug}-captions.srt'), 'w').write('\n'.join(blocks))

for fmt, name in (('wide', f'{slug}-walkthrough-16x9.mp4'), ('tall', f'{slug}-short-9x16.mp4')):
    files = []
    for s in app['scenes']:
        if fmt == 'tall' and not s['short']: continue   # scenes marked short: false stay out of the Short
        print(f'{fmt:<5} {s["id"]}'); files.append(segment(s, fmt))
    join(files, os.path.join(out_dir, name))
def mmss(t):
    t = int(t); return f'{t // 60}:{t % 60:02}'

VOICE_NOTE = 'The voice in this video is AI-generated. The screens are from the real app, with made-up demo data.'

def youtube():
    # Everything needed to upload both videos, so nothing has to be written by hand each time.
    # Chapters come from the real scene timings; YouTube needs the first at 0:00, three or more, each 10 s+.
    y = app['youtube']
    if not y: return
    marks, t = [], 0.0
    for s in app['scenes']:
        name = 'Intro' if s['card'] == 'intro' else ('Where to start' if s['card'] == 'outro' else s['title'])
        if not marks or t - marks[-1][0] >= 10: marks.append((t, name))
        t += timings[s['id']]['duration']
    if marks and t - marks[-1][0] < 10 and len(marks) > 1: marks.pop()
    chapters = '\n'.join(f'{mmss(a)} {n}' for a, n in marks) if len(marks) >= 3 else ''
    link, tags = y.get('link', 'https://' + app['url']), y.get('tags', [])
    note = (app.get('demoLabel') or 'Example screens with demo data') + '.'
    voice = VOICE_NOTE  # every video here uses the Kokoro AI voice (Stuart, 12 Dec 2026)
    body = '\n\n'.join(y.get('description', []))
    wide = f'{body}\n\nStart free: {link}' + (f'\n\nChapters\n{chapters}' if chapters else '') + \
        f'\n\n{note} AI SafeKeep is a service of SP Data Consultancy Ltd.\n\n{voice}\n\n' + ' '.join(y.get('hashtags', []))
    short = f"{y.get('description', [''])[0]}\n\nStart free: {link}\n\n{note}\n\n{voice}\n\n" + ' '.join(y.get('hashtags', []) + ['#Shorts'])
    tag_line = ', '.join(tags)
    txt = f"""YOUTUBE DETAILS: {app['name']}
(made by app-walkthroughs; copy each part into YouTube Studio)

== Widescreen video: {slug}-walkthrough-16x9.mp4 ==
Title ({len(y['title'])} of 100):
{y['title']}

Description:
{wide}

Tags ({len(tag_line)} of 500 characters):
{tag_line}

Thumbnail: thumbnail-16x9.png
Subtitles: {slug}-captions.srt (Subtitles > Add language: English (United Kingdom) > Upload file > With timing)
Playlist: AI SafeKeep: how to
Audience: No, it's not made for kids
Category: Science & Technology
Video language: English (United Kingdom)
Licence: Standard YouTube licence
Altered or synthetic content: Yes (the voice is AI-generated)
Visibility: Public (or Scheduled)

== Short: {slug}-short-9x16.mp4 ==
Title:
{y.get('shortTitle', y['title'])}

Description:
{short}

Same tags, audience, category, language and AI-voice answer as above.
"""
    open(os.path.join(out_dir, f'{slug}-youtube.txt'), 'w').write(txt)

captions()
youtube()
total = sum(timings[s['id']]['duration'] for s in app['scenes'])
print(f'done: {total:.1f}s per video ->', out_dir)
