import {
  IonActionSheet,
  IonContent,
  IonHeader,
  IonImg,
  IonPage,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import logo from '../assets/logo.png';
import { AvisConnexio } from '../components/AvisConnexio';
import { DiscReproductor } from '../components/DiscReproductor';
import { Reproductor } from '../components/Reproductor';
import { SeccioCancons } from '../components/SeccioCancons';
import { Loading } from '../components/loadingComponent';
import { useBiblioteca } from '../hooks/useBiblioteca';
import { useCancons } from '../hooks/useCancons';
import { useReproductor } from '../hooks/useReproductor';
import { isColor } from '../utils/colors';

import './Home.css';

const Home: React.FC = () => {
  const [errorApi, setErrorApi] = useState<string | null>(null);

  const player = useReproductor(setErrorApi);
  const biblioteca = useBiblioteca(setErrorApi);
  const { populars, resultats, setCerca, loading } = useCancons(setErrorApi);
  const cancons = resultats ?? populars;

  // Home continua muntada quan canvies de pestanya: si entres al Bingo, para la música d'aquí
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname === '/bingo') player.audioRef.current?.pause();
  }, [pathname, player.audioRef]);

  const accions = {
    favorites: biblioteca.favorites,
    playingId: player.playingId,
    isPlaying: player.isPlaying,
    onFavorite: biblioteca.toggleFavorite,
    onPlay: player.handleSelect,
    onAdd: biblioteca.startAddToPlaylist,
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
        <Reproductor
          audioRef={player.audioRef}
          setProgress={player.setProgress}
          setDuration={player.setDuration}
          setIsPlaying={player.setIsPlaying}
          setPlayingId={player.setPlayingId}
        />

        <DiscReproductor
          currentSong={player.currentSong}
          isPlaying={player.isPlaying}
          progress={player.progress}
          duration={player.duration}
          onTogglePlay={player.togglePlay}
          onSeek={player.seek}
        />

        {loading ? (
          <>
            <Loading />
            <div className="loading-mitja">
              <Loading />
            </div>
          </>
        ) : (
          <>
            {biblioteca.playlists.length > 0 && (
              <section className="music-section">
                <div className="section-title">
                  <h2>PLAYLISTS</h2>
                  <span>/ LES TEVES COL·LECCIONS</span>
                </div>
                <div className="horizontal-list">
                  {biblioteca.playlists.map((playlist) => (
                    <Link
                      to={`/playlist/${playlist.id}`}
                      key={playlist.id}
                      className="music-card playlist-card"
                    >
                      <div
                        className="card-cover"
                        style={
                          isColor(playlist.cover)
                            ? { backgroundColor: playlist.cover }
                            : { backgroundImage: `url(${playlist.cover})` }
                        }
                      />
                      <p className="card-title">{playlist.name}</p>
                      <p className="card-subtitle">{playlist.songs.length} cançons</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <IonSearchbar
              className="music-search"
              debounce={400}
              placeholder="Cerca cançons o artistes..."
              onIonInput={(e) => setCerca(e.detail.value ?? '')}
            />

            <SeccioCancons
              titol={resultats ? 'RESULTATS' : 'CANÇONS'}
              subtitol={resultats ? 'LA TEVA CERCA' : 'POPULARS'}
              cancons={cancons}
              buitMissatge={resultats ? "No s'ha trobat res." : undefined}
              {...accions}
            />

            <SeccioCancons
              titol="PREFERITS"
              subtitol="LES TEVES CANÇONS"
              cancons={biblioteca.favorites}
              buitMissatge="Encara no tens cap cançó preferida. ♡"
              {...accions}
            />

            <IonActionSheet
              isOpen={biblioteca.songToAdd !== null}
              header="Afegeix a la playlist"
              cssClass="playlist-action-sheet"
              buttons={[
                ...biblioteca.playlists.map((p) => ({
                  text: p.name,
                  handler: () => biblioteca.addToPlaylist(p),
                })),
                { text: 'Cancel·la', role: 'cancel' },
              ]}
              onDidDismiss={biblioteca.cancelAdd}
            />
          </>
        )}

        <AvisConnexio
          audioRef={player.audioRef}
          avisExtern={errorApi}
          onAvisExternTancat={() => setErrorApi(null)}
        />
      </IonContent>
    </IonPage>
  );
};

export default Home;