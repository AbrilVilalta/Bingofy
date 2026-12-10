import { Camera } from '@capacitor/camera';

/* Error pensat per mostrar-se directament a l'usuari. */
export class CameraError extends Error {}

/* L'usuari ha tancat la càmera sense fer cap foto (no és un error real). */
export class PhotoCancelled extends Error {}

const MSG_PERMIS_DENEGAT =
  "No tens permís per usar la càmera. Activa'l a Ajustos > Aplicacions > Bingify > Permisos.";

/*
 Comprova el permís de càmera i el demana si cal.
 Llança CameraError si l'usuari el denega.
*/
async function ensureCameraPermission(): Promise<void> {
  let state: string;

  try {
    state = (await Camera.checkPermissions()).camera;
    if (state === 'prompt' || state === 'prompt-with-rationale') {
      state = (await Camera.requestPermissions({ permissions: ['camera'] })).camera;
    }
  } catch {
    // Alguns navegadors no saben consultar el permís: deixem que ho resolgui takePhoto().
    return;
  }

  if (state === 'denied') throw new CameraError(MSG_PERMIS_DENEGAT);
}

/*
 Fa una foto i en retorna la URL.
 - CameraError: permís denegat o càmera no disponible (missatge llegible).
 - PhotoCancelled: l'usuari ha cancel·lat.
*/
export async function takePhotoUrl(): Promise<string> {
  await ensureCameraPermission();

  try {
    const result = await Camera.takePhoto({ quality: 50 });
    const url = result.webPath ?? result.uri;
    if (!url) throw new CameraError("No s'ha pogut obtenir la foto.");
    return url;
  } catch (err) {
    if (err instanceof CameraError) throw err;

    const message = err instanceof Error ? err.message.toLowerCase() : '';
    if (message.includes('cancel')) throw new PhotoCancelled();
    if (message.includes('denied') || message.includes('permission')) {
      throw new CameraError(MSG_PERMIS_DENEGAT);
    }
    throw new CameraError("No s'ha pogut obrir la càmera en aquest dispositiu.");
  }
}
