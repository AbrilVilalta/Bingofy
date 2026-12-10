import { useRef, useState } from 'react';

import type { Song } from '../types/music';

export function useReproductor(onError: (msg: string) => void) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const onPlayError = (err: unknown) => {
    console.error(err);
    onError("No s'ha pogut reproduir la cançó.");
  };

  const handleSelect = (song: Song) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playingId === song.id) {
      if (audio.paused) audio.play().catch(onPlayError);
      else audio.pause();
      return;
    }

    setCurrentSong(song);
    setPlayingId(song.id);
    setProgress(0);
    audio.src = song.preview;
    audio.play().catch(onPlayError);
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !audio.src) return;
    if (audio.paused) audio.play().catch(onPlayError);
    else audio.pause();
  };

  /** Salta a un instant de la cançó (segons). */
  const seek = (time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setProgress(time);
  };

  return {
    audioRef,
    currentSong,
    playingId,
    setPlayingId,
    isPlaying,
    setIsPlaying,
    progress,
    setProgress,
    duration,
    setDuration,
    handleSelect,
    togglePlay,
    seek,
  };
}
