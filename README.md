# App walkthroughs

One shared tool that makes the YouTube walkthrough, the upright Short, the captions and
screenshots for each of my free apps, using an AI voice and made-up demo data.

The apps' code stays in their own repos. Each app has a small settings folder here, in `apps/`,
naming its repo. The tool downloads the latest copy of that repo before recording.

| App | Settings | Code |
|---|---|---|
| SmartDrinkTracker | `apps/smartdrinktracker` | scparkins-png/smart-drinks-tracker |
| Emergency Home Pack | `apps/emergencyhomepack` | scparkins-png/emrgency-home-pack |
| Important Home List | `apps/importanthomelist` | scparkins-png/important-home-list |
| Do 30 Day Challenge | `apps/do30daychallenge` | scparkins-png/30-day-challenge |
| Speak Receipts | `apps/speakreceipts` | scparkins-png/speak-expenses |
| Pocket Karate | `apps/pocketkarate` | scparkins-png/pocket-karate |
| Pocket Karate Club | `apps/pocketkarateclub` | scparkins-png/app-clubs |
| Do 30 Day Challenge Club (club.do30daychallenge.com) | `apps/challengeclub` | scparkins-png/app-clubs |
| CRM SafeKeep, Monitor plan | `apps/crmsafekeep-monitor` | scparkins-png/crm-safekeep (private) |
| CRM SafeKeep, Protect plan | `apps/crmsafekeep-protect` | scparkins-png/crm-safekeep (private) |
| CRM SafeKeep help clip C00 "CRM SafeKeep in 3 minutes" | `apps/crmsafekeep-c00` | scparkins-png/crm-safekeep (private) |
| CRM SafeKeep help clip C02 "Connect your Zoho read-only" | `apps/crmsafekeep-c02` | scparkins-png/crm-safekeep (private) |
| AI SafeKeep help clip A00 "AI SafeKeep in 3 minutes" | `apps/aisafekeep-a00` | scparkins-png/ai-pack (private) |
| AI SafeKeep help clip A03 "The free AI check" | `apps/aisafekeep-a03` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "Get an AI policy" | `apps/aisafekeep-t-policy` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "What data can go into AI" | `apps/aisafekeep-t-data` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "What AI are staff using" | `apps/aisafekeep-t-staff` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "Where does my business stand with AI" | `apps/aisafekeep-t-check` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "Is our AI tool set up properly" | `apps/aisafekeep-t-tool` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "Show customers or insurers how you handle AI" | `apps/aisafekeep-t-proof` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "Train staff to use AI safely" | `apps/aisafekeep-t-train` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "Trial a new AI tool safely" | `apps/aisafekeep-t-trial` | scparkins-png/ai-pack (private) |
| AI SafeKeep topic video "Do I need a DPIA for AI" | `apps/aisafekeep-t-dpia` | scparkins-png/ai-pack (private) |

## What it makes

| File | What it's for |
|---|---|
| `<app>-walkthrough-16x9.mp4` | The full walkthrough for YouTube and myhandyapps.com. Phone beside each scene title. |
| `<app>-short-9x16.mp4` | YouTube Short / phone version. Short labels in the picture for people watching muted. |
| `<app>-captions.srt` | Captions for the widescreen video. Upload to YouTube as a subtitle file. |
| `<app>-youtube.txt` | Only when `app.js` has `youtube`: title, description with chapters (from the real timings), tags and upload settings for both videos. |
| `thumbnail-16x9.png` | The intro card, usable as a YouTube thumbnail. |
| `screenshots/` | One phone screenshot per scene, e.g. for the Buy Me a Coffee gallery. |

Every recorded scene shows a "Demo data" badge.

## Making the videos

```
./run.sh smartdrinktracker
```

Files land in `output/smartdrinktracker/`. Nothing in `output/`, `.work/` or `apps-code/` is saved to the repo. It takes a couple of minutes. The first run downloads
the Kokoro voice model (about 350 MB).

Needs Node with Playwright, Python 3 and ffmpeg.

## How it works

1. `voice.py` reads each scene's line and makes the voiceover with Kokoro, an open-source
   text-to-speech model that runs offline. The voice is set in the app's `app.js`. AI SafeKeep topic videos use a male British voice by default; swap now and then with `voice: 'female'` (Stuart, 12 Dec 2026).
2. `record.js` opens the app at phone size with the demo data loaded, carries out each
   scene's taps (with a visible tap marker) and records it, holding each scene for as long as
   its voice line.
3. `cards.js` draws the intro and outro cards, each scene's background and the phone mask.
4. `assemble.py` puts the phone recording into both layouts, adds the voice and joins the
   scenes, then writes the captions file.

## Changing the script or adding an app

Everything about an app is in its own folder in `apps/`:

- `app.js`: the app's repo, name, tagline, web address, colours, voice, outro wording and the scene list.
  Each scene has a title, a Short label, the voiceover line and the taps to carry out.
- `demo-data.js`: the made-up history loaded before recording.

To change a line, edit `say` in `app.js` and run again. If the AI voice mispronounces a word,
add a `tts` spelling for the voice only (for example "Smart Drink Tracker").

For another app, copy `apps/smartdrinktracker` to a new folder, then change `app.js` (starting
with `repo`) and `demo-data.js` to suit that app, and add it to the table above. To record a
local copy of an app instead of its repo, set `APP_CODE` to its folder.

If an app's screens depend on the date, add `clock` to its `app.js` (for example
`clock: '2026-11-19T09:30:00Z'`). The recording then starts at that date and time and runs normally from
there, so the demo data can use fixed dates. Apps without `clock` use the real date.

If something needs its own server (for example a club, which is a Cloudflare Worker with a database), add `site`
to its `app.js`: a `setup` step, the `command` that starts it, its `url` and a `ready` path to wait for, and an
`afterStart` step. The Challenge Club uses this to run a local copy with a fresh database of made-up members
(`apps/challengeclub/demo-data.js`), so the live club is never touched. Scenes can open other pages with `h.go('badges')`.

A scene can be a text card instead of a recording, for example to set out the problem before the app answers it:
`card: 'text'` with a `heading`, a few short `lines` and an optional `kicker` (a small line above the heading).
Add `short: false` to any scene to leave it out of the Short. `demoLabel` in app.js changes the demo caption (help clips use "Example screen with demo data for an invented business"); leave out the `intro`/`outro` scenes for clips that start on the task.

CRM SafeKeep's two walkthroughs share `apps/crmsafekeep-shared`: `demo-server.mjs` runs the real app code in Node with a
fresh in-memory database, a pretend Zoho and eight weeks of made-up history for an invented business, so the live app,
Zoho and real clients are never touched. Its repo is private, so `run.sh` needs GitHub access to download it (or set `APP_CODE`).

Wide (desktop, 1440 × 900) screenshots for the AI SafeKeep topic pages and guides: `APP_CODE=<ai-pack> node apps/aisafekeep-shared/wide-shots.mjs <folder>` (same demo business and caption; ai-pack keeps them as WebP).

AI SafeKeep topic videos (one per topic page) use the house look in `apps/aisafekeep-shared/topic.js` (Stuart, 12 Dec 2026): intro card, problem card, the walkthrough, a summary card and the outro, in the male voice `bm_george`. The demo server also has a stand-in for the staff email queue, `/__demo/stafflink?n=` and `/__demo/staffanswers`.

AI SafeKeep's help clips share `apps/aisafekeep-shared` in the same way: `demo-server.mjs` runs the real ai-pack code in Node
with a fresh in-memory database and an invented business (Larkfield Bookkeeping Ltd). It has no secrets and refuses every
outgoing request, so the live app, its database and real clients are never touched. Demo routes: `/__demo/new` (a brand-new
owner), `/__demo/signin` (the ready-made business), `/__demo/finish` (answers the rest of the AI check) and `/__demo/plan?tier=`.
The repo (ai-pack) is private too.

If an app can't be opened as a plain file (for example it uses `<base href="/">`), add `serve` to its
`app.js`, set to the app's web folder. The recording then opens it from a small local web server.

British voices available: `bf_emma`, `bf_isabella`, `bf_alice`, `bf_lily`, `bm_george`,
`bm_lewis`, `bm_daniel`, `bm_fable`.

© 2026 Stuart Parkins. All rights reserved.

## The studio look (30 December 2026)

A better-made option for an app's video: smooth zooms to what's being talked about, the rest dimmed, taps you can see on a phone, key points that build with the voice, an upright version laid out for a phone with large captions, and a designed thumbnail. An app chooses it by having a `studio.js` in its folder. `run.sh` and every other app's videos are unchanged.

```
APP_CODE=<ai-pack folder> ./studio.sh aisafekeep-t-data            # everything
APP_CODE=<ai-pack folder> ./studio.sh aisafekeep-t-data prepare    # voice, screens and stills only: look at these first
```

Then `wide`, `tall` and `finish` one at a time. Files go to `output/studio-<app>/`, stills to `.work/studio-<app>/stills/`.

- **How it works:** the app's screens are photographed (phone at 3x, laptop at 2x), then `studio/stage.js` moves around them in time with each spoken line. `studio/build.js` has the steps and `studio/voice.py` the voice.
- **In `studio.js`:** each scene has a `kicker`, `title`, `items` and `lines`. A line's `do` list says what happens and when (`at` is how far through the line, 0 to 1): `show` a screen, `look` at a named part, `tap` it. A screen called `x-m` is the phone copy of `x`, used by the upright version by itself.
- **Held wording:** the render stops if a price, "Allowed for now", "Decide what to do" or the Decisions link would be in the picture (`HELD` in `studio/build.js`).
- **AI SafeKeep videos using it:** `aisafekeep-t-data`, `aisafekeep-a00`, `aisafekeep-t-policy`, `aisafekeep-t-staff`, `aisafekeep-t-tool`, `aisafekeep-a03`, `aisafekeep-t-proof`, `aisafekeep-t-dpia`, `aisafekeep-t-train`, `aisafekeep-t-trial`. Shared pictures and end scenes are in `apps/aisafekeep-shared/studio-bits.js`. The demo business's steps are in `apps/aisafekeep-shared/studio-demo.js`.
- No music in the file: Stuart adds it in YouTube.
