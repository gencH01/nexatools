"use client";

import { useEffect, useState } from "react";
import { FileDropzone } from "@/components/ui/FileDropzone";

export default function ImageRotate() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const [rotation, setRotation] = useState(0);

  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);

  useEffect(() => {
    if (!file) return;

    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function downloadImage() {
    if (!preview) return;

    const image = new Image();

    image.src = preview;

    await new Promise((resolve) => {
      image.onload = resolve;
    });

    const canvas = document.createElement("canvas");

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const radians = (rotation * Math.PI) / 180;

    const swap = rotation % 180 !== 0;

    canvas.width = swap ? image.height : image.width;
    canvas.height = swap ? image.width : image.height;

    ctx.translate(canvas.width / 2, canvas.height / 2);

    ctx.rotate(radians);

    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

    ctx.drawImage(
      image,
      -image.width / 2,
      -image.height / 2
    );

    const link = document.createElement("a");

    link.download = "rotated-image.png";

    link.href = canvas.toDataURL("image/png");

    link.click();
  }

  return (
    <div className="space-y-6">

      <FileDropzone
        accept="image/jpeg,image/png,image/webp"
        onFile={(selectedFile) => {
          setFile(selectedFile);
        }}
      />

      {preview && (
        <>
          <div className="flex flex-wrap gap-3">

            <button
              onClick={() => setRotation((r) => r - 90)}
              className="rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white"
            >
              ↺ Rotate Left
            </button>

            <button
              onClick={() => setRotation((r) => r + 90)}
              className="rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white"
            >
              ↻ Rotate Right
            </button>

            <button
              onClick={() => setFlipX((v) => !v)}
              className="rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white"
            >
              ↔ Flip Horizontal
            </button>

            <button
              onClick={() => setFlipY((v) => !v)}
              className="rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white"
            >
              ↕ Flip Vertical
            </button>

          </div>

          <div className="overflow-hidden rounded-2xl border p-6">

            <img
              src={preview}
              alt="Preview"
              style={{
                transform: `
                  rotate(${rotation}deg)
                  scaleX(${flipX ? -1 : 1})
                  scaleY(${flipY ? -1 : 1})
                `,
                transition: "0.2s",
              }}
              className="mx-auto max-h-[600px]"
            />

          </div>

          <button
            onClick={downloadImage}
            className="w-full rounded-xl bg-brand-600 py-4 font-semibold text-white"
          >
            Download Image
          </button>

        </>
      )}

    </div>
  );
}