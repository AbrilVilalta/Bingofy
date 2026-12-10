import { Capacitor, CapacitorHttp } from '@capacitor/core';

import type { Song } from '../types/music';

const DEEZER_URL = 'https://api.deezer.com';

interface DeezerList<T> {
  data: T[];
}

interface DeezerChart {
  tracks: DeezerList<Song>;
}

async function getJson<T>(url: string): Promise<T> {
  if (Capacitor.isNativePlatform()) {
    const response = await CapacitorHttp.get({ url });

    if (response.status < 200 || response.status >= 300) {
      throw new Error(`HTTP ${response.status}`);
    }

    return response.data as T;
  }

  const browserUrl = import.meta.env.DEV ? url.replace(DEEZER_URL, '/deezer-api') : url;
  const response = await fetch(browserUrl);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return (await response.json()) as T;
}

// Buscar cançons
export async function searchSongs(query: string): Promise<Song[]> {
  const result = await getJson<DeezerList<Song>>(
    `${DEEZER_URL}/search?q=${encodeURIComponent(query)}`,
  );
  return result.data;
}

// Obtenir cançons populars
export async function getPopularSongs(): Promise<Song[]> {
  const result = await getJson<DeezerChart>(`${DEEZER_URL}/chart`);
  return result.tracks.data;
}

// Obtenir la preview
export async function getTrackPreview(id: number): Promise<string | null> {
  try {
    const song = await getJson<Song>(`${DEEZER_URL}/track/${id}`);
    return song.preview || null;
  } catch {
    return null;
  }
}
