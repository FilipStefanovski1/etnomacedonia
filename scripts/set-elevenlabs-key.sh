#!/bin/sh
# Saves your ElevenLabs API key to .env without showing it on screen. .env is never committed.
cd "$(dirname "$0")/.." || exit 1
printf 'Paste your ElevenLabs API key and press Enter (nothing will show): '
stty -echo
read -r key
stty echo
printf '\n'
[ -z "$key" ] && { echo 'No key entered.'; exit 1; }
touch .env
grep -v '^ELEVENLABS_API_KEY=' .env > .env.tmp
printf 'ELEVENLABS_API_KEY=%s\n' "$key" >> .env.tmp
mv .env.tmp .env
echo 'Saved to .env.'
