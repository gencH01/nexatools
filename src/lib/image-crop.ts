 const createImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();

    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (error) => reject(error));

    image.setAttribute("crossOrigin", "anonymous");
    image.src = url;
  });

function getRadianAngle(degreeValue: number) {
  return (degreeValue * Math.PI) / 180;
}
export async function getCroppedImage(
  imageSrc: string,
  crop: {
    x: number;
    y: number;
    width: number;
    height: number;
  },
  rotation = 0
): Promise<Blob> {
  const image = await createImage(imageSrc);

  const rotRad = getRadianAngle(rotation);

  const maxSize = Math.max(image.width, image.height);

  const safeArea = 2 * ((maxSize / 2) * Math.sqrt(2));

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Canvas not supported.");
  }

  canvas.width = safeArea;
  canvas.height = safeArea;

  ctx.translate(safeArea / 2, safeArea / 2);
  ctx.rotate(rotRad);

  ctx.drawImage(
    image,
    -image.width / 2,
    -image.height / 2
  );

  const data = ctx.getImageData(
    Math.round(crop.x + safeArea / 2 - image.width / 2),
    Math.round(crop.y + safeArea / 2 - image.height / 2),
    Math.round(crop.width),
    Math.round(crop.height)
  );

  canvas.width = crop.width;
  canvas.height = crop.height;

  ctx.putImageData(data, 0, 0);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Crop failed."));
        return;
      }

      resolve(blob);
    }, "image/png");
  });
}