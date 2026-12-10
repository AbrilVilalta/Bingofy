import type { PlayList, Song } from '../types/music';
import { randomCover } from '../utils/colors';

const FAVORITES_KEY = 'cancons_preferits';
const PLAYLISTS_KEY = 'llistes_de_reproduccio';

/* Llegeix una llista del localStorage. Si les dades estan corruptes, torna una llista buida. */
function readList<T>(key: string): T[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, list: T[]): T[] {
  localStorage.setItem(key, JSON.stringify(list));
  return list;
}

/* PREFERITS */

export function getFavorites(): Song[] {
  return readList<Song>(FAVORITES_KEY);
}

/* Afegeix la cançó als preferits o la treu si ja hi era. */
export function toggleFavorite(song: Song): Song[] {
  const favorites = getFavorites();
  const exists = favorites.some((item) => item.id === song.id);

  return writeList(
    FAVORITES_KEY,
    exists ? favorites.filter((item) => item.id !== song.id) : [...favorites, song],
  );
}

/* PLAYLISTS */

export function getPlaylists(): PlayList[] {
  return readList<PlayList>(PLAYLISTS_KEY);
}

export function createPlaylist(name: string, cover?: string): PlayList {
  const newPlaylist: PlayList = {
    // Date.now() evita ids repetits si s'esborra una playlist i se'n crea una altra
    id: Date.now().toString(),
    name,
    songs: [],
    createdAt: new Date().toISOString(),
    cover: cover ?? randomCover(),
  };

  writeList(PLAYLISTS_KEY, [...getPlaylists(), newPlaylist]);
  return newPlaylist;
}

export function addSongToPlaylist(playlistId: string, song: Song): PlayList[] {
  const updated = getPlaylists().map((playlist) => {
    if (playlist.id !== playlistId) return playlist;
    if (playlist.songs.some((existing) => existing.id === song.id)) return playlist;
    return { ...playlist, songs: [...playlist.songs, song] };
  });

  return writeList(PLAYLISTS_KEY, updated);
}

export function removeSongFromPlaylist(playlistId: string, songId: number): PlayList[] {
  const updated = getPlaylists().map((playlist) =>
    playlist.id === playlistId
      ? { ...playlist, songs: playlist.songs.filter((song) => song.id !== songId) }
      : playlist,
  );

  return writeList(PLAYLISTS_KEY, updated);
}

export function deletePlaylist(playlistId: string): PlayList[] {
  return writeList(
    PLAYLISTS_KEY,
    getPlaylists().filter((playlist) => playlist.id !== playlistId),
  );
}
