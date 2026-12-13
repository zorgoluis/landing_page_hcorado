export const MAX_COMPROBANTE = 5 * 1024 * 1024;

// Normalizar la orientación y el formato antes de subir, sin conservar EXIF.
export async function prepararComprobante(file) {
  if (!file?.size || !/^image\/(jpeg|png|webp|heic|heif|avif)$/i.test(file.type)) {
    throw new Error('Selecciona una foto JPG, PNG, WebP, HEIC, HEIF o AVIF.');
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error('La foto no debe superar los 20 MB.');
  }

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 2400 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.9, 0.75]) {
      const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
      if (jpeg?.size && jpeg.size <= MAX_COMPROBANTE) return jpeg;
    }
    throw new Error();
  } catch {
    throw new Error('No se pudo procesar la foto. Prueba con una captura de pantalla o una imagen JPG.');
  } finally {
    URL.revokeObjectURL(url);
  }
}
