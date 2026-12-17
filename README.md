# SauceLab

A free, easy-to-use music studio that runs in your browser. Record vocals, edit takes and apply one-tap presets in **Simple** mode, or switch to **Pro** mode for a full beat-making workspace with a step sequencer, piano roll and mixer. Export finished songs to MP3 or WAV.

## Features
- Multitrack recording with count-in, monitoring and punch-in takes
- Split, trim, fade, cut, copy, paste and duplicate clips
- Vocal presets, a custom preset builder, and pitch correction
- Drum kits, 808s, synths, loops, step sequencer and piano roll
- Mixer, mastering presets, and MP3/WAV export
- Audio device, sample rate and MIDI keyboard settings
- Projects and recordings save automatically on your device

## App sections
- **Home**: quick actions, continue where you left off, recent songs, notes, albums and recently played
- **Studio**: the music editor (Simple and Pro layouts)
- **Library**: songs (drafts, finished, favorites), albums, playlists, imported audio, recently played, a video/audio converter (MP3/WAV), and Trash (30-day restore)
- **Notes**: songwriting notes with sections, syllable and bar counts, favorite lines, rhyme finder, voice memos, reminders, drafts, and links to songs

Everything is saved on the device in the browser (localStorage and IndexedDB). Accounts, cross-device sync and community features need a backend and aren't built yet.

## Running it
It's a single static page (`index.html`). Host it on any static host (Netlify, GitHub Pages) over HTTPS so the browser allows microphone recording.

## Third-party code
MP3 encoding uses [lamejs](https://github.com/zhuker/lamejs) (`lame.min.js`), licensed under the LGPL. See `licenses/lamejs-LICENSE.txt`.
