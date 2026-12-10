const MAX_SIDE = 600;

/*
 Redueix la imatge (màx. 600px) i la comprimeix en JPEG
 perquè càpiga al localStorage.
*/
export async function imageToDataUrl(url: string): Promise<string> {
  const blob = await (await fetch(url)).blob();
  const objectUrl = URL.createObjectURL(blob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = objectUrl;
    });

    const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);

    return canvas.toDataURL('image/jpeg', 0.7);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
