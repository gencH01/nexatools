export async function resizeImageFile(
    file: File,
    width: number,
    height: number
  ): Promise<Blob> {
    const bitmap = await createImageBitmap(file);
  
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
  
    const ctx = canvas.getContext("2d");
  
    if (!ctx) {
      bitmap.close();
      throw new Error("Canvas could not be created.");
    }
  
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
  
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("Resize failed."));
            return;
          }
  
          resolve(blob);
        },
        file.type
      );
    });
  }