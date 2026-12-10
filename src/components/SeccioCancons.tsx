import type { Song } from '../types/music';

import { CansoCard } from './CansoCard';

interface SeccioCansonsProps {
  titol: string;
  subtitol: string;
  cancons: Song[];
  buitMissatge?: string;
  favorites: Song[];
  playingId: number | null;
  isPlaying: boolean;
  onFavorite: (canco: Song) => void;
  onPlay: (canco: Song) => void;
  onAdd: (canco: Song) => void;
}

export const SeccioCancons: React.FC<SeccioCansonsProps> = ({
  titol,
  subtitol,
  cancons,
  buitMissatge,
  favorites,
  playingId,
  isPlaying,
  onFavorite,
  onPlay,
  onAdd,
}) => (
  <section className="music-section">
    <div className="section-title">
      <h2>{titol}</h2>
      <span>/ {subtitol}</span>
    </div>

    {cancons.length === 0 && buitMissatge && <p className="empty-message">{buitMissatge}</p>}

    {cancons.length > 0 && (
      <div className="horizontal-list">
        {cancons.map((canco) => (
          <CansoCard
            key={canco.id}
            canco={canco}
            isFavorite={favorites.some((f) => f.id === canco.id)}
            isPlaying={playingId === canco.id && isPlaying}
            onFavorite={onFavorite}
            onPlay={onPlay}
            onAdd={onAdd}
          />
        ))}
      </div>
    )}
  </section>
);
