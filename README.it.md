[🇬🇧 English](README.md) | **🇮🇹 Italiano** | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ TutorAudio

![TutorAudio: ascolta, ripeti, prendi il punteggio](docs/screenshot-tutoraudio-it.png)

![Demo TutorAudio: scegli il mazzo, ascolta, ripeti, stelle — passo passo](docs/demo-tutoraudio-it.gif)

Web app, il tuo **tutore linguistico audio locale**: mazzi pronti in italiano, inglese, spagnolo, francese, tedesco, cinese, giapponese, coreano e russo — ascolta col TTS, ripeti nel microfono, prendi il punteggio %, guadagna stelle, mostra le frasi a schermo grande in viaggio. Aggiungi le tue frasi in qualsiasi lingua. Tutti i dati restano sul tuo dispositivo. Gira su **Mac, PC, iOS e Android**. ★ BoduareLabs ©.

## Funzioni

- 🗣️ 81 frasi pronte (saluti, ristorante, viaggio) + le tue frasi personali
- 🔊 Ascolto TTS + ripetizione al microfono con punteggio % di sovrapposizione, 0–3 stelle
- ⛶ Schermo grande per mostrare frasi alla gente, archivio CSV, ricerca
- 🌐 5 lingue interfaccia, zero dipendenze, installabile, 100% offline

## Avvio rapido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-TutorAudio.git
cd BoduareLabs-NEW-TutorAudio
```

1. Apri `index.html` (oppure `python3 server.py`).
2. Scegli un mazzo, premi Allenati: Ascolta, Ripeti, punteggio.
3. Aggiungi le tue frasi da + Frase.

## Privacy

Tutto resta sul tuo dispositivo (localStorage).

## Monterey su Mac Pro 2013 (Trashcan): TIPS e WORKAROUND

Pensato per questo Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6-core, 64 GB di RAM, doppia AMD FirePro D500 — con macOS Monterey (12.x)**, l'ultimo macOS ufficiale per questa macchina. Catalina resta supportata: sotto trovi note aggiuntive per Monterey.

- **Browser**: su Monterey usa Chrome o Firefox aggiornati (Safari 16 va bene per le funzioni base; microfono e dettatura funzionano meglio su Chrome). Tutto gira in locale: apri `index.html` oppure `python3 server.py 808X` e vai su http://localhost:808X.
- **Microfono**: concedilo al browser in Impostazioni di Sistema → Privacy e Sicurezza; la dettatura usa la voce integrata del browser.
- **Installabile e offline**: su iPhone/Android Condividi → Aggiungi a Home; su Mac/PC funziona come pagina offline. Nessun account, nessun cloud.
- **WORKAROUND porte**: se la porta è occupata cambiala (`python3 server.py 8085`) o chiudi l'altra app — il Trashcan Pack usa 8081–8098.

## Licenza

**MIT © 2026 BoduareLabs** — testo completo in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
