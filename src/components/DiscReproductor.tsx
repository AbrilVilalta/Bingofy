import { IonButton, IonIcon, IonImg } from '@ionic/react';
import { pause, play } from 'ionicons/icons';

import defaultCover from '../assets/default.png';
import disc from '../assets/disc.png';
import type { Song } from '../types/music';

import { BarraReproduccio } from './BarraReproductor';

interface DiscReproductorProps {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  onTogglePlay: () => void;
  onSeek: (seconds: number) => void;
}

/**
 * Disc de vinil amb la portada, el botó de play/pause i la barra de progrés.
 * Retorna un fragment: els elements han de quedar com a germans dins l'IonContent
 * perquè el `position: sticky` del CSS funcioni.
 */
export const DiscReproductor: React.FC<DiscReproductorProps> = ({
  currentSong,
  isPlaying,
  progress,
  duration,
  onTogglePlay,
  onSeek,
}) => {
  const cover = currentSong?.album.cover_medium ?? defaultCover;

  return (
    <>
      <div className="disc-controls">
        <IonButton
          className="btn-play"
          fill="clear"
          aria-label={isPlaying ? 'Pausa' : 'Reprodueix'}
          onClick={onTogglePlay}
          disabled={!currentSong}
        >
          <IonIcon slot="icon-only" icon={isPlaying ? pause : play} />
        </IonButton>
      </div>

      <div className="disc-wrapper">
        <div className={`disc-container ${isPlaying ? 'sonant' : ''}`}>
          <IonImg className="disc-giratori-home" src={disc} alt="disc giratori" />
          <IonImg
            key={cover}
            className={`cover-disc ${isPlaying ? 'play' : ''}`}
            src={cover}
            alt="portada canço"
          />
        </div>
      </div>

      <BarraReproduccio progress={progress} duration={duration} onSeek={onSeek} />

      <div className="disc-fade"></div>
    </>
  );
};
