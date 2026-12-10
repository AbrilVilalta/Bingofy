import { useIonViewWillEnter } from '@ionic/react';
import { useState } from 'react';

import {
  addSongToPlaylist,
  getFavorites,
  getPlaylists,
  toggleFavorite as toggleFavoriteInStorage,
} from '../services/musicStorage';
import type { PlayList, Song } from '../types/music';
import { hapticError, hapticExit, hapticToc } from '../utils/haptics';

/*
 Playlists i preferits de l'usuari, amb les accions per modificar-los.
 Els errors es comuniquen a través de `onError`.
*/

export function useBiblioteca(onError: (msg: string) => void) {
  const [playlists, setPlaylists] = useState<PlayList[]>(() => getPlaylists());
  const [favorites, setFavorites] = useState<Song[]>(() => getFavorites());
  const [songToAdd, setSongToAdd] = useState<Song | null>(null);

  // Cada cop que es torna a aquesta pantalla, es recarreguen les dades
  useIonViewWillEnter(() => {
    setPlaylists(getPlaylists());
    setFavorites(getFavorites());
  });

  const fail = (msg: string, err?: unknown) => {
    if (err) console.error(err);
    hapticError();
    onError(msg);
  };

  const toggleFavorite = (song: Song) => {
    try {
      setFavorites(toggleFavoriteInStorage(song));
      hapticToc();
    } catch (err) {
      fail("No s'ha pogut actualitzar els preferits.", err);
    }
  };

  const startAddToPlaylist = (song: Song) => {
    if (playlists.length === 0) {
      fail("Encara no tens cap playlist. Crea'n una primer.");
      return;
    }
    setSongToAdd(song);
  };

  const addToPlaylist = (playlist: PlayList) => {
    if (!songToAdd) return;

    if (playlist.songs.some((song) => song.id === songToAdd.id)) {
      fail(`Aquesta cançó ja és a "${playlist.name}".`);
      return;
    }

    try {
      setPlaylists(addSongToPlaylist(playlist.id, songToAdd));
      hapticExit();
    } catch (err) {
      fail("No s'ha pogut desar la cançó a la playlist.", err);
    }
  };

  const cancelAdd = () => setSongToAdd(null);

  return {
    playlists,
    favorites,
    songToAdd,
    toggleFavorite,
    startAddToPlaylist,
    addToPlaylist,
    cancelAdd,
  };
}
