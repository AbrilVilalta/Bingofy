import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import { trashOutline } from 'ionicons/icons';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { deletePlaylist, getPlaylists, removeSongFromPlaylist } from '../services/musicStorage';
import { isColor } from '../utils/colors';
import { formatDuration } from '../utils/format';
import { hapticExit, hapticToc } from '../utils/haptics';

import './PlaylistDetail.css';

function PlaylistDetail(): React.JSX.Element {
  const { id } = useParams<{ id: string }>();
  const [playlist, setPlaylist] = useState(
    getPlaylists().find((p) => p.id === id)
  );

  useIonViewWillEnter(() => {
    const updatedPlaylist = getPlaylists().find((p) => p.id === id);
    setPlaylist(updatedPlaylist);
  });

  const handleRemoveSong = (songId: number) => {
    const updatedPlaylists = removeSongFromPlaylist(id!, songId);
    hapticToc();

    const updatedPlaylist = updatedPlaylists.find((p) => p.id === id);

    setPlaylist(updatedPlaylist);
  };

  const navigate = useNavigate();

    const handleDeletePlaylist = () => {
        deletePlaylist(id!);
        hapticExit();
        navigate('/home');
    };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="../" />
          </IonButtons>
          <IonTitle>Bingofy</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="playlist-detail-content">
        {playlist ? (
          <div className="playlist-detail-container">

            {/* Informació de la playlist */}
            <div className="playlist-detail-header">
                <div
                    className="playlist-detail-cover"
                    style={
                    isColor(playlist.cover)
                        ? { backgroundColor: playlist.cover }
                        : { backgroundImage: `url("${playlist.cover}")` }
                    }
                />

                <div className="playlist-detail-info">
                    <span className="playlist-label">PLAYLIST</span>
                    <h1>{playlist.name}</h1>
                    <p>{playlist.songs.length} cançons</p>
                    <p className="playlist-date">
                    Creada el {new Date(playlist.createdAt).toLocaleDateString('ca-ES')}
                    </p>
                </div>

                <IonButton
                    fill="clear"
                    className="playlist-delete-button-playlist"
                    aria-label="Esborra la playlist"
                    onClick={handleDeletePlaylist}
                >
                    <IonIcon icon={trashOutline} slot="icon-only" />
                </IonButton>
            </div>

            <div className="playlist-detail-divider" />

            {/* Llista de cançons */}
            <div className="playlist-songs-section">
              <h2>Les teves cançons</h2>

              {playlist.songs.length > 0 ? (
                <div className="playlist-songs-list">
                  {playlist.songs.map((song, index) => (
                    <div className="playlist-song-card" key={song.id}>
                        <span className="playlist-song-number">
                            {index + 1}
                        </span>

                        <IonImg
                            className="playlist-song-cover"
                            src={song.album.cover_medium}
                            alt={song.title}
                        />

                        <div className="playlist-song-info">
                            <h3>{song.title}</h3>
                            <p>{song.artist.name}</p>
                        </div>

                        <span className="playlist-song-duration">
                            {formatDuration(song.duration)}
                        </span>

                        <IonButton
                            fill="clear"
                            className="playlist-delete-button"
                            onClick={() => handleRemoveSong(song.id)}
                        >
                            <IonIcon icon={trashOutline} />
                        </IonButton>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="playlist-empty">
                  Encara no hi ha cap cançó en aquesta playlist.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="playlist-not-found">
            <h2>Playlist no trobada</h2>
            <p>Aquesta playlist no existeix o ha estat eliminada.</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}

export default PlaylistDetail;