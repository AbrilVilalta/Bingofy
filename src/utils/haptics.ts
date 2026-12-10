import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

// Només vibra en dispositiu natiu; al navegador no fa res.
const run = (fn: () => Promise<void>): void => {
  if (Capacitor.isNativePlatform()) fn().catch(() => {});
};

/* Toc suau: favorit, afegir/treure cançons, següent cançó... */
export const hapticToc = (): void =>
  run(() => Haptics.impact({ style: ImpactStyle.Light }));

/* Acció completada: playlist creada, final del bingo... */
export const hapticExit = (): void =>
  run(() => Haptics.notification({ type: NotificationType.Success }));

/* Error o acció no permesa. */
export const hapticError = (): void =>
  run(() => Haptics.notification({ type: NotificationType.Error }));