import {
  IonButton, IonContent, IonHeader, IonIcon, IonImg, IonPage, IonTitle, IonToolbar,
  useIonViewWillEnter, useIonViewWillLeave,
} from '@ionic/react';
import { play, pause, playSkipForward } from 'ionicons/icons';
import { useState, useEffect } from 'react';

import logo from '../assets/logo.png'
import { getTrackPreview } from '../services/deezerService';
import { getPlaylists } from '../services/musicStorage';
import type { PlayList, Song } from '../types/music';
import { isColor } from '../utils/colors';
import { hapticToc, hapticExit } from '../utils/haptics';

import './Bingo.css'

// Barreja Fisher-Yates (no modifica l'array original)
const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const Bingo: React.FC = () => {
  const [audio] = useState(() => new Audio());

  const [playlists, setPlaylists] = useState<PlayList[]>(() => getPlaylists());
  const [queue, setQueue] = useState<Song[]>([]);
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const current = queue[index];
  const finished = started && index >= queue.length;

  // Quan acaba una cançó, passa a la següent
  useEffect(() => {
    const onEnded = () => {
      if (started) setIndex((i) => i + 1);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    return () => {
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, [started, audio]);

  // Cada cop que canvia la cançó actual, es reprodueix
  useEffect(() => {
    if (!started || !current) return;

    let cancelled = false;

    const play = async () => {
        const url = await getTrackPreview(current.id);
        if (cancelled) return;

        if (!url) {
            setIndex((i) => i + 1); // sense preview: salta
            return;
        }

        audio.pause();
        audio.src = url;
        try {
            await audio.play();
        } catch (err) {
            if (err instanceof DOMException && err.name === 'AbortError') return;
            console.error(err);
            setIndex((i) => i + 1);
        }
        };

  play();

  // si canvia la cançó mentre es demana la URL, descarta aquesta petició
  return () => {
    cancelled = true;
  };
}, [index, started, queue]);

  // Vibració quan s'acaba la playlist
  useEffect(() => {
    if (finished) hapticExit();
  }, [finished]);

  // Cada cop que entres a la pestanya, recarrega les playlists
  useIonViewWillEnter(() => {
    setPlaylists(getPlaylists());
  });

  const stopGame = () => {
    audio.pause();
    setStarted(false);
    setQueue([]);
    setIndex(0);
  };

  // Si surts de la pàgina, para el joc
  useIonViewWillLeave(() => stopGame());

  const startGame = (playlist: PlayList) => {
    setQueue(shuffle(playlist.songs));
    setIndex(0);
    setStarted(true);
  };

  const next = () => {
    hapticToc();
    setIndex((i) => i + 1);
  };

  const togglePause = () => {
    if (!audio.src) return;

    if (audio.paused) {
      audio.play().catch(console.error);
    } else {
      audio.pause();
    }
  };

  
return (
  <IonPage>
    <IonHeader>
      <IonToolbar className="toolbar-header">
        <div className="header-brand">
          <IonImg className="logo" src={logo} alt="Bingofy Logo" />
          <IonTitle>Bingofy</IonTitle>
        </div>
      </IonToolbar>
    </IonHeader>

    <IonContent>
      <div className="bingo-container">

        {/* FASE 1: TRIAR PLAYLIST */}

        {!started && (
          <>
            <div className="bingo-heading">
              <span>JUGA AMB LA MÚSICA /</span>
              <h1>BINGO MUSICAL</h1>
              <p>Tria una playlist i deixa que comenci el joc!</p>
            </div>

            <div className="bingo-section-title">
              <h2>TRIA UNA PLAYLIST</h2>
              <span>/ LES TEVES COL·LECCIONS</span>
            </div>

            {playlists.length === 0 ? (
              <p className="bingo-empty">
                Encara no tens playlists. Crea'n una primer!
              </p>
            ) : (
              <div className="bingo-playlists">
                {playlists.map((p) => (
                  <button
                    key={p.id}
                    className="bingo-playlist-card"
                    disabled={p.songs.length === 0}
                    onClick={() => startGame(p)}
                  >
                    <div
                      className="bingo-playlist-cover"
                      style={
                        isColor(p.cover)
                          ? { backgroundColor: p.cover }
                          : { backgroundImage: `url(${p.cover})` }
                      }
                    >
                      <span><IonIcon icon={play} /></span>
                    </div>

                    <div className="bingo-playlist-info">
                      <h3>{p.name}</h3>
                      <p>{p.songs.length} cançons</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {/* FASE 2: JOC */}

        {started && !finished && current && (
          <>
            <div className="bingo-game-heading">
              <span>BINGO MUSICAL / EN REPRODUCCIÓ</span>
              <h1>ENDAVANT!</h1>
              <p>Escolta la cançó i intenta endevinar-la.</p>
            </div>

            <div className="bingo-progress">
              <span>CANÇÓ {index + 1} DE {queue.length}</span>

              <div className="bingo-progress-bar">
                <div
                  style={{
                    width: `${((index + 1) / queue.length) * 100}%`
                  }}
                />
              </div>
            </div>

            <div className="bingo-current-card">

              <IonImg
                className="bingo-current-cover"
                src={current.album.cover_medium}
                alt="Portada de la cançó"
              />

              <div className="bingo-song-info">
                <span>CANÇÓ ACTUAL</span>
                <h2>{current.title}</h2>
                <p>{current.artist.name}</p>
              </div>

              <div className="bingo-controls">
                <IonButton
                  className="bingo-play-button"
                  onClick={togglePause}
                >
                  <IonIcon icon={isPlaying ? pause : play} slot="start" />
                  {isPlaying ? 'PAUSA' : 'REPRODUIR'}
                </IonButton>

                <IonButton
                  className="bingo-next-button"
                  onClick={next}
                >
                  SEGÜENT
                  <IonIcon icon={playSkipForward} slot="end" />
                </IonButton>
              </div>

              <IonButton
                fill="clear"
                color="medium"
                className="bingo-stop-button"
                onClick={stopGame}
              >
                ACABAR EL JOC
              </IonButton>
            </div>

            {/* CANÇONS QUE JA HAN SONAT */}

            <div className="bingo-section-title">
              <h2>JA HAN SONAT</h2>
              <span>/ {index} CANÇONS</span>
            </div>

            {index === 0 ? (
              <p className="bingo-empty">
                Encara no ha sonat cap cançó.
              </p>
            ) : (
              <div className="bingo-played-list">
                {queue.slice(0, index).map((s) => (
                  <div className="bingo-played-item" key={s.id}>
                    <img
                      src={s.album.cover_medium}
                      alt={s.title}
                    />

                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.artist.name}</p>
                    </div>

                    <span>✓</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* FINAL */}

        {finished && (
          <div className="bingo-finished">
            <div className="bingo-finished-icon">♫</div>

            <span>BINGO MUSICAL / FINAL</span>

            <h1>S'HA ACABAT!</h1>

            <p>Has escoltat totes les cançons de la playlist.</p>

            <IonButton
              expand="block"
              className="bingo-play-button"
              onClick={stopGame}
            >
              TORNAR A JUGAR
            </IonButton>
          </div>
        )}

      </div>
    </IonContent>
  </IonPage>
);

};

export default Bingo;