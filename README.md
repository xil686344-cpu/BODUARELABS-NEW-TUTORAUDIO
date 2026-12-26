**🇬🇧 English** | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ TutorAudio

![TutorAudio: listen, repeat, get your score](docs/screenshot-tutoraudio-en.png)

![TutorAudio demo: pick a deck, listen, repeat, stars — step by step](docs/demo-tutoraudio-en.gif)

Web app, your **local audio language tutor**: ready decks in Italian, English, Spanish, French, German, Chinese, Japanese, Korean and Russian — listen with TTS, repeat into the mic, get your % score, earn stars, show phrases big-screen while travelling. Add your own phrases in any language. All data stays on your device. Runs on **Mac, PC, iOS and Android**. ★ BoduareLabs ©.

## Features

- 🗣️ 81 ready phrases (greetings, restaurant, travel) + your own custom phrases
- 🔊 TTS listening + mic repeat with % token-overlap score, 0–3 stars each
- ⛶ Big-screen mode for showing phrases to people, CSV archive, search
- 🌐 5 UI languages, zero dependencies, installable, 100% offline

## Quick start

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-TutorAudio.git
cd BoduareLabs-NEW-TutorAudio
```

1. Open `index.html` (or `python3 server.py`).
2. Pick a deck, press Practice: Listen, Repeat, score.
3. Add your own phrases from + Phrase.

## Privacy

Everything stays on your device (localStorage). Example phrases carry an Italian gloss; internal docs are in Italian.

## Monterey on Mac Pro 2013 (Trashcan): TIPS and WORKAROUNDS

Written for this Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-core Xeon, 64 GB RAM, dual AMD FirePro D500 — running macOS Monterey (12.x)**, the last official macOS for this machine. Catalina is still supported: below are extra notes for Monterey.

- **Browser**: on Monterey use up-to-date Chrome or Firefox (Safari 16 is fine for basics; mic and dictation work best on Chrome). Everything runs locally: open `index.html` or run `python3 server.py 808X`, then http://localhost:808X.
- **Microphone**: grant it to the browser in System Settings → Privacy & Security; dictation uses the browser's built-in voice.
- **Installable and offline**: on iPhone/Android Share → Add to Home; on Mac/PC it works as an offline page. No account, no cloud.
- **WORKAROUND ports**: if the port is busy change it (`python3 server.py 8085`) or quit the other app — the Trashcan Pack uses 8081–8098.

## License

**MIT © 2026 BoduareLabs** — full text in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>

## Linea base di pensiero — metodo "Ruoli, non contenitori" (2026-12-26)
Vedi `METODO-LINEA-BASE.md` nella root di questa repo (testo completo, 8 fasi).
Attivala con: "applica la linea base" / "brainstorming vero" / "non e' il massimo".
Regola: classifica prima i vincoli (H hard / E engineering / C convenzionale / I ignoto), separa i ruoli dai contenitori, prototipo minimo con soglia scritta prima. Ogni "impossibile" va datato: "impossibile con [strumenti] al [data]".
