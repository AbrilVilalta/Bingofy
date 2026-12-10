const PALETTE = [
  '#b03030', // vermell vinil
  '#d98a2b',
  '#3d8f87',
  '#3b6fb0',
  '#7a4bb0',
  '#c2577f',
];

/* Una portada pot ser un color (#rrggbb) o una imatge (data URL). */
export const isColor = (cover: string): boolean => cover.startsWith('#');

/* Color de portada aleatori de la paleta de l'app. */
export const randomCover = (): string => PALETTE[Math.floor(Math.random() * PALETTE.length)];
