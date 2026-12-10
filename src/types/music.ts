export interface Song {
  id: number;
  title: string;
  artist: {
    id: number;
    name: string;
  };
  album: {
    id: number;
    title: string;
    cover_medium: string;
  };
  duration: number;
  preview: string;
}

export interface PlayList {
  id: string;
  name: string;
  songs: Song[];
  createdAt: string;
  cover: string;
}
