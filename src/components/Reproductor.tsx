import type { RefObject } from 'react';

import './Reproductor.css';

export interface Props {
  audioRef: RefObject<HTMLAudioElement | null>;
  setProgress: (seconds: number) => void;
  setDuration: (seconds: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setPlayingId: (id: number | null) => void;
}

export function Reproductor({
  audioRef,
  setProgress,
  setDuration,
  setIsPlaying,
  setPlayingId,
}: Props): React.JSX.Element {
  return (
    <audio
      ref={audioRef}
      onTimeUpdate={() => setProgress(audioRef.current?.currentTime ?? 0)}
      onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
      onPlay={() => setIsPlaying(true)}
      onPause={() => setIsPlaying(false)}
      onEnded={() => {
        setIsPlaying(false);
        setProgress(0);
        setPlayingId(null);
      }}
    />
  );
}
