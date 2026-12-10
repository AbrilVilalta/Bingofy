# Bingofy

Aplicació mòbil feta amb **Ionic React** i **Capacitor** per descobrir música, guardar-la en playlists pròpies i jugar a un **bingo musical** amb les cançons que has triat.

Projecte final de PMDM · UVic / Teknós.

## Objectiu de l'aplicació

Bingofy uneix dues idees: un petit reproductor musical i un joc. L'usuari busca cançons, les marca com a preferides i les organitza en playlists amb portada pròpia (color o foto feta amb la càmera). Després, des de la pestanya **Bingo**, tria una playlist i l'app va reproduint les cançons en ordre aleatori perquè els jugadors intentin endevinar-les.

## API utilitzada

**[Deezer API](https://developers.deezer.com/api)** (pública, no necessita clau ni `.env`).

| Endpoint | Ús a l'app |
|---|---|
| `GET /chart` | Cançons populars de la pantalla d'inici |
| `GET /search?q=...` | Cercador de cançons i artistes |
| `GET /track/{id}` | Obtenir la URL de previsualització (30 s) que s'usa al Bingo |

Totes les peticions es fan de manera asíncrona, amb estat de càrrega (esquelets) i avisos visibles si falla la xarxa o l'API. Dins l'app (Android) les peticions van per `CapacitorHttp`; al navegador, en desenvolupament, passen pel proxy de Vite (`/deezer-api`) per evitar problemes de CORS.

## Funcionalitats principals

- **Inici:** cançons populars, cerca amb *debounce*, reproductor amb disc de vinil giratori i barra de progrés circular on es pot fer *seek*.
- **Preferits:** marca o desmarca cançons amb el cor.
- **Playlists:** crea playlists, afegeix-hi cançons des de la llista, mira'n el detall i elimina cançons o la playlist sencera.
- **Bingo musical:** tria una playlist i escolta les cançons en ordre aleatori, amb pausa, "següent", llista de les que ja han sonat i pantalla final.
- **Persistència:** playlists i preferits es guarden al `localStorage` i es mantenen en tancar l'app.
- **Avisos d'estat:** connexió perduda, recuperada, inestable o lenta, i errors de reproducció.

## Plugins de Capacitor

| Plugin | Per a què serveix a l'app |
|---|---|
| `@capacitor/camera` | Fer la foto de portada d'una playlist. Demana el permís de càmera i mostra un missatge clar si es denega. |
| `@capacitor/network` | Detecta si hi ha connexió i reacciona quan canvia (avisos a la part superior). |
| `@capacitor/haptics` | Vibració en accions importants: favorit, afegir cançó, playlist creada, errors, final del bingo. |
| `@capacitor/core` (`CapacitorHttp`) | Peticions HTTP natives a l'API de Deezer. |

## Tecnologies

Ionic React 9 · React 19 · Capacitor 9 · TypeScript · Vite · React Router 6.

## Estructura del projecte

```
src/
├── pages/        Home, Add (crear playlist), PlaylistDetail, Bingo
├── components/   Reproductor, DiscReproductor, CansoCard, SeccioCancons, AvisConnexio...
├── hooks/        useReproductor, useCancons, useBiblioteca
├── services/     deezerService (API), musicStorage (localStorage)
├── utils/        camera, haptics, colors, format, image
└── types/        Song, PlayList
```

## Com executar el projecte

Requisits: Node.js 20 o superior i npm.

```bash
npm install
npm run dev
```

L'app s'obre a `http://localhost:5173`. Al navegador la càmera i la vibració poden no estar disponibles; per provar-ho tot cal un dispositiu Android.

## Com compilar per a Android

Requisits: Android Studio i un dispositiu o emulador Android (SDK mínim 26).

```bash
npm run build            # genera la carpeta dist/
npx cap sync android     # copia dist/ i els plugins al projecte Android
npx cap open android     # obre el projecte a Android Studio
```

Des d'Android Studio, prem **Run** per instal·lar-la al dispositiu, o genera l'APK amb *Build > Build Bundle(s) / APK(s) > Build APK(s)*.

També es pot generar per línia d'ordres:

```bash
cd android
./gradlew assembleDebug
```

L'APK queda a `android/app/build/outputs/apk/debug/app-debug.apk`.

> Si canvies el codi, torna a executar `npm run build` i `npx cap sync android` abans de compilar. Si no, l'APK no inclou els canvis.

## Captures de pantalla

| Inici | Playlist | Crear playlist | Bingo |
|---|---|---|---|
| ![Inici](docs/screenshots/home.jpeg) | ![Playlist](docs/screenshots/playlist.jpeg) | ![Crear](docs/screenshots/add.jpeg) | !| Bingo |
|---|
| ![Bingo 1](docs/screenshots/bingo.jpeg)<br>![Bingo 2](docs/screenshots/bingo2.jpeg)<br>![Bingo 3](docs/screenshots/bingo3.jpeg) |

## Documentació addicional

A la carpeta [`docs/`](docs/) hi ha les instruccions per provar l'app: [`docs/PROVAR.md`](docs/PROVAR.md).