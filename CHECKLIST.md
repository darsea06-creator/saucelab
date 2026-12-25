# SauceLab — Master Checklist

✅ = built **and tested by automated playtests** · 🟡 = works, needs more · ⬜ = not done · 🔒 = needs the owner (outside the code)

Last verified: Dec 25, 2026 (qa 14/14 · 14/14 · 15/15, qa2 8/8, sweep 0 errors, fit clean)

## Studio core
- ✅ Simple Studio (BandLab-style) and Pro Studio (FL-style) share one project format
- ✅ Recording: count-in, metronome, monitoring, input gain + meter, clip warning, takes
- ✅ Playback: smooth playhead, phone follow-mode, draggable playhead
- ✅ Multitrack editing: split, move, duplicate, lock, fades, clip volume
- ✅ Undo / redo (Ctrl+Z / Ctrl+Shift+Z), covering edits, effects, mixer, automation
- ✅ Keyboard shortcuts in both modes, with a list behind `?`
- ✅ Every pop-up has a ✕ button
- 🟡 Punch-in/out, loop recording, comping: these exist; they need a phone playtest
- ⬜ Mic picker for multiple inputs (only partly built)
- ✅ **Crossfades**: overlapping clips on a track crossfade automatically (equal-power, level stays steady)

## Vocal tools
- ✅ Vocal Cleanup: noise, hum, breath reduction; A/B preview; restore original
- ✅ AutoPitch: applies live and caches pitch detection
- ✅ **New: Remove silence** (clip ⋯ menu), with smooth edges and undo
- ✅ 12 vocal style presets; tap an active preset again to turn it off
- 🟡 Vocal doubling and alignment: doubling exists; alignment ⬜

## MIDI / beats
- ✅ Piano roll, step sequencer, Pattern/Song mode (Pro)
- 🟡 Swing, humanize, chord and scale helpers, arpeggiator: these exist and need a polish pass
- ⬜ Velocity lane editing on phone

## Mixing / mastering / audio quality
- ✅ Effects process real audio; chain order matters; parameter changes update the sound
- ✅ Effect automation is applied on export (export matches playback)
- ✅ 9 mastering styles with redrawn icons
- ✅ **New: Loudness check**: LUFS (BS.1770 method, matches the reference tone) plus peak, explained in plain words
- ✅ **New: peak safety stage** on the master, so exports never go over 0 dB (the demo song was peaking at +0.8 dB; it now peaks at −0.1 dB)
- ✅ Mix Check (clipping, harshness, mud)
- ✅ **Live loudness meter** in Mastering while playing, with the streaming level (−14) marked

## Projects
- ✅ Autosave, a crash draft, and a recovery prompt
- ✅ **Improved: version history** now keeps up to 40 versions (the last 10 saves, hourly for 2 days, then daily) instead of only the last 10
- ✅ **New: named versions** (Ctrl+Shift+S), and a **Versions** button in the Tools hub
- ✅ Backup and restore of everything (zip), tested in a fresh browser
- ✅ Import stems or a full song from BandLab exports
- ✅ **6 templates**: Rap, Melodic rap, R&B, Vocal recording, Podcast, Full song. Each comes with named tracks, vocal presets and tempo
- ✅ Library search, sort (Recent / A–Z), favorites, Drafts/Finished filters (already built; verified)

## Accounts / cloud (Supabase)
- ✅ Sign up, sign in, sign out, change password, cloud save, collab
- 🔒 Password-reset emails: check that Gmail SMTP delivers
- ⬜ Self-serve account deletion (needs a small server function; for now the privacy page says to ask the team)

## Production readiness
- ✅ Only the public Supabase anon key is in the frontend (safe by design; data is protected by row-level security)
- ✅ HTTPS through Netlify; offline cache (service worker v4)
- ✅ **New: Privacy & your data page** (Settings): local vs. cloud storage, on-device AI processing, cookies, backups, rights
- 🔒 Own domain, then move email off Gmail
- 🔒 Full Terms of Service: needs the owner's decisions (age limit, content rules)
- ⬜ Real-device test on iOS Safari and Android Chrome (automated tests use desktop Chrome)

## Known limitations (kept honest)
- Bluetooth headphones add about 150–300 ms of monitoring delay; use wired for live monitoring
- Phone browsers may stop audio when the screen locks
- Storage is the browser's: clearing site data deletes songs that only live on this device, so back up
