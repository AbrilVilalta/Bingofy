/* Converteix segons a "m:ss" (ex. 205 -> "3:25"). */
export const formatDuration = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
