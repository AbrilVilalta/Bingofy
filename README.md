# Com provar Bingofy

Guia ràpida per comprovar les funcionalitats obligatòries a l'APK.

## Abans de començar

- Instal·la `app-debug.apk` en un dispositiu Android (cal permetre la instal·lació d'orígens desconeguts).
- L'app necessita **connexió a internet** per carregar les cançons i reproduir les previsualitzacions.
- No cal cap compte, clau d'API ni configuració.

## Recorregut recomanat

1. **API + interacció.** A *Inici* es carreguen les cançons populars (surten esquelets mentre carrega). Escriu un nom al cercador i comprova que els resultats canvien.
2. **Reproductor.** Toca el botó de play d'una cançó: el disc gira. Mou el dit per la barra circular per saltar a un punt de la cançó.
3. **Preferits.** Toca el cor d'una cançó i mira que apareix a la secció *Preferits*.
4. **Càmera (plugin 1).** A la pestanya *Afegir*, toca "Fer una foto". La primera vegada demana el permís de càmera.
   - Si el denegues, l'app mostra un missatge explicant com activar-lo.
   - Si tanques la càmera sense fer foto, no passa res.
5. **Playlist.** Posa un nom i crea la playlist. Torna a *Inici* i afegeix cançons amb el botó **+** de cada targeta.
6. **Detall.** Toca la playlist per veure'n el detall; allà pots treure cançons o esborrar-la.
7. **Bingo.** A la pestanya *Bingo*, tria una playlist amb cançons i juga. Si hi havia música sonant a *Inici*, s'atura en entrar.
8. **Xarxa (plugin 2).** Activa el mode avió: apareix l'avís "Sense connexió a internet". Desactiva'l i apareix "Connexió recuperada".
9. **Vibració (plugin 3).** Es nota en afegir un preferit, crear una playlist, en cometre un error (nom duplicat) i en acabar el bingo.

## Observacions

- Les cançons són **previsualitzacions de 30 segons** (és el que ofereix Deezer sense compte).
- Algunes cançons poden no tenir previsualització; el Bingo les salta automàticament.
- Les URL de previsualització de Deezer caduquen al cap d'una estona. Si una cançó no sona, torna a carregar l'app.
- Playlists i preferits es guarden al dispositiu (`localStorage`); si esborres les dades de l'app, es perden.

## Dispositiu de prova

- Dispositiu / emulador: S24 FE

| Inici | Playlist | Crear playlist |
|---|---|---|
| ![Inici](docs/screenshots/home.jpeg) | ![Playlist](docs/screenshots/playlist.jpeg) | ![Crear](docs/screenshots/add.jpeg) |

| Bingo Inici | Bingo1 | Bingo1.1 |
|---|---|---|
| ![Bingo 1](docs/screenshots/bingo1.jpeg) | ![Bingo 2](docs/screenshots/bingo2.jpeg) | ![Bingo 3](docs/screenshots/bingo2,1.jpeg) |
