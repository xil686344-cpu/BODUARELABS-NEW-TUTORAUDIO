[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | **🇩🇪 Deutsch**

# ★ TutorAudio

![TutorAudio: anhören, nachsprechen, Punkte holen](docs/screenshot-tutoraudio-de.png)

![TutorAudio-Demo: Stapel wählen, anhören, nachsprechen, Sterne — Schritt für Schritt](docs/demo-tutoraudio-de.gif)

Web-App, dein **lokaler Audio-Sprachtutor**: fertige Stapel in Italienisch, Englisch, Spanisch, Französisch, Deutsch, Chinesisch, Japanisch, Koreanisch und Russisch — per TTS anhören, ins Mikro nachsprechen, %-Punkte holen, Sterne verdienen, Sätze unterwegs im Großbildschirm zeigen. Füge eigene Sätze in jeder Sprache hinzu. Alle Daten bleiben auf deinem Gerät. Läuft auf **Mac, PC, iOS und Android**. ★ BoduareLabs ©.

## Funktionen

- 🗣️ 81 fertige Sätze (Grüße, Restaurant, Reise) + eigene Sätze
- 🔊 TTS-Anhören + Nachsprechen mit %-Trefferquote, 0–3 Sterne
- ⛶ Großbildschirm zum Vorzeigen, CSV-Archiv, Suche
- 🌐 5 UI-Sprachen, keine Abhängigkeiten, installierbar, 100 % offline

## Schnellstart

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-TutorAudio.git
cd BoduareLabs-NEW-TutorAudio
```

1. Öffne `index.html` (oder `python3 server.py`).
2. Wähle einen Stapel, tippe auf Üben: Anhören, Nachsprechen, Punkte.
3. Füge eigene Sätze über + Satz hinzu.

## Datenschutz

Alles bleibt auf deinem Gerät (localStorage). Beispielsätze tragen eine italienische Glosse; die interne Dokumentation ist auf Italienisch.

## Monterey auf Mac Pro 2013 (Trashcan): TIPPS und WORKAROUNDS

Gedacht für diesen Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-Kern-Xeon, 64 GB RAM, doppelte AMD FirePro D500 — mit macOS Monterey (12.x)**, dem letzten offiziellen macOS für dieses Gerät. Catalina wird weiterhin unterstützt: unten zusätzliche Hinweise für Monterey.

- **Browser**: Auf Monterey aktuelles Chrome oder Firefox (Safari 16 reicht für Basics; Mikro und Diktat laufen auf Chrome am besten). Alles läuft lokal: `index.html` öffnen oder `python3 server.py 808X`, dann http://localhost:808X.
- **Mikrofon**: Im Browser in Systemeinstellungen → Datenschutz & Sicherheit erlauben; Diktat nutzt die Browser-Stimme.
- **Installierbar und offline**: Auf iPhone/Android Teilen → Zum Home-Bildschirm; auf Mac/PC als Offline-Seite. Kein Konto, keine Cloud.
- **WORKAROUND Ports**: Falls der Port belegt ist, ändern (`python3 server.py 8085`) oder die andere App schließen — der Trashcan Pack nutzt 8081–8098.

## Lizenz

**MIT © 2026 BoduareLabs** — vollständiger Text in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
