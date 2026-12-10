import { useEffect, useState } from 'react';

import { getPopularSongs, searchSongs } from '../services/deezerService';
import type { Song } from '../types/music';

export function useCancons(onError: (msg: string) => void) {
  const [populars, setPopulars] = useState<Song[]>([]);
  const [resultats, setResultats] = useState<Song[] | null>(null);
  const [cerca, setCerca] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    getPopularSongs()
      .then((songs) => {
        if (!cancelled) setPopulars(songs);
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) onError("No s'han pogut carregar les cançons. Revisa la connexió.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [onError]);

  useEffect(() => {
    const text = cerca.trim();
    if (!text) {
      setResultats(null);
      return;
    }

    let cancelled = false;

    searchSongs(text)
      .then((songs) => {
        if (!cancelled) setResultats(songs ?? []);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        onError("No s'ha pogut fer la cerca. Revisa la connexió.");
      });

    return () => {
      cancelled = true;
    };
  }, [cerca, onError]);

  return { populars, resultats, setCerca, loading };
}
