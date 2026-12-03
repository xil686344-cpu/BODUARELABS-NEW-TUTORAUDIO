[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | **🇪🇸 Español** | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ TutorAudio

![TutorAudio: escucha, repite, consigue puntos](docs/screenshot-tutoraudio-es.png)

![Demo TutorAudio: elige el mazo, escucha, repite, estrellas — paso a paso](docs/demo-tutoraudio-es.gif)

Web app, tu **tutor de idiomas por audio local**: mazos listos en italiano, inglés, español, francés, alemán, chino, japonés, coreano y ruso — escucha con TTS, repite al micrófono, consigue puntos %, gana estrellas, muestra frases en pantalla grande viajando. Añade tus frases en cualquier idioma. Todos los datos quedan en tu dispositivo. Funciona en **Mac, PC, iOS y Android**. ★ BoduareLabs ©.

## Funciones

- 🗣️ 81 frases listas (saludos, restaurante, viaje) + tus propias frases
- 🔊 Escucha TTS + repetición al micrófono con puntos % de coincidencia, 0–3 estrellas
- ⛶ Pantalla grande para mostrar frases a la gente, archivo CSV, búsqueda
- 🌐 5 idiomas de interfaz, cero dependencias, instalable, 100% sin conexión

## Inicio rápido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-TutorAudio.git
cd BoduareLabs-NEW-TutorAudio
```

1. Abre `index.html` (o `python3 server.py`).
2. Elige un mazo, pulsa Practicar: Escuchar, Repetir, puntos.
3. Añade tus frases desde + Frase.

## Privacidad

Todo queda en tu dispositivo (localStorage). Las frases de ejemplo llevan glosa en italiano; la documentación interna está en italiano.

## Monterey en Mac Pro 2013 (Trashcan): TIPS y SOLUCIONES

Pensado para este Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon de 6 núcleos, 64 GB de RAM, doble AMD FirePro D500 — con macOS Monterey (12.x)**, el último macOS oficial para esta máquina. Catalina sigue siendo compatible: abajo hay notas adicionales para Monterey.

- **Navegador**: en Monterey usa Chrome o Firefox actualizados (Safari 16 vale para lo básico; micrófono y dictado van mejor en Chrome). Todo corre en local: abre `index.html` o `python3 server.py 808X` y ve a http://localhost:808X.
- **Micrófono**: concédelo al navegador en Ajustes del Sistema → Privacidad y Seguridad; el dictado usa la voz integrada del navegador.
- **Instalable y offline**: en iPhone/Android Compartir → Añadir a inicio; en Mac/PC funciona como página offline. Sin cuenta, sin nube.
- **WORKAROUND puertos**: si el puerto está ocupado cámbialo (`python3 server.py 8085`) o cierra la otra app — el Trashcan Pack usa 8081–8098.

## Licencia

**MIT © 2026 BoduareLabs** — texto completo en [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
