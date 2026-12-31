#!/usr/bin/env bash
# © 2026 SP Data Consultancy Ltd. The studio look: zooms, pointers and large captions in time with the voice (30 Dec 2026).
# Usage: APP_CODE=<ai-pack folder> ./studio.sh <app> [prepare|wide|tall|finish]   (no step = all of them)
# Needs a studio.js in apps/<app>. run.sh and the first look are unchanged for every other app.
set -euo pipefail
cd "$(dirname "$0")"; app="apps/$1"; step="${2:-all}"; work=".work/studio-$1"; out="output/studio-$1"
b() { node studio/build.js "$app" "$work" "$out" "$@"; }
case "$step" in prepare|all) b script; python3 studio/voice.py "$work"; b capture; b stills scenes wide; b stills scenes tall;; esac
case "$step" in wide|all) b render wide;; esac
case "$step" in tall|all) b render tall;; esac
case "$step" in finish|all) b finish;; esac
