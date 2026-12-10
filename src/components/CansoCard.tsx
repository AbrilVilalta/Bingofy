import { IonIcon } from '@ionic/react';
import { pause, play } from 'ionicons/icons';

import type { Song } from '../types/music';
import { formatDuration } from '../utils/format';

interface CansoCardProps {
  canco: Song;
  isFavorite: boolean;
  isPlaying: boolean; // aquesta cançó està sonant
  onFavorite: (canco: Song) => void;
  onPlay: (canco: Song) => void;
  onAdd: (canco: Song) => void;
}

export const CansoCard: React.FC<CansoCardProps> = ({
  canco,
  isFavorite,
  isPlaying,
  onFavorite,
  onPlay,
  onAdd,
}) => (
  <div className="music-card song-card">
    <div className="song-cover-container">
      <img className="card-cover" src={canco.album.cover_medium} alt={canco.title} />

      <button
        className={`card-favorite ${isFavorite ? 'is-favorite' : ''}`}
        aria-label="Preferit"
        onClick={() => onFavorite(canco)}
      >
        {isFavorite ? '♥' : '♡'}
      </button>

      <button className="card-play" aria-label="Reprodueix" onClick={() => onPlay(canco)}>
        <IonIcon icon={isPlaying ? pause : play} />
      </button>

      <button className="card-add" aria-label="Afegeix a playlist" onClick={() => onAdd(canco)}>
        +
      </button>
    </div>

    <p className="card-title">{canco.title}</p>
    <p className="card-subtitle">{canco.artist.name}</p>
    <p className="card-duration">{formatDuration(canco.duration)}</p>
  </div>
);
