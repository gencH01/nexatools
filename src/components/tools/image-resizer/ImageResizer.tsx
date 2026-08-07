"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FileDropzone } from "@/components/ui/FileDropzone";
import {
  formatBytes,
  isAcceptedImageType,
  triggerDownload,
} from "@/lib/image-convert";
import { resizeImageFile } from "@/lib/image-resize";

const MAX_FILE_BYTES = 25 * 1024 * 1024;

export default function ImageResizer() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);

  const [keepAspectRatio, setKeepAspectRatio] = useState(true);
  const [originalWidth, setOriginalWidth] = useState(0);
  const [originalHeight, setOriginalHeight] = useState(0);

  const resizeByPercent = (percent: number) => {
    const newWidth = Math.round(originalWidth * (percent / 100));
    const newHeight = Math.round(originalHeight * (percent / 100));
  
    setWidth(newWidth);
    setHeight(newHeight);
  };

  const [resizedBlob, setResizedBlob] = useState<Blob | null>(null);

  const [isResizing, setIsResizing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const loadFile = useCallback(
    async (file: File) => {
      setError(null);

      if (!isAcceptedImageType(file.type)) {
        setError("Please choose a JPG, PNG or WEBP image.");
        return;
      }

      if (file.size > MAX_FILE_BYTES) {
        setError("Image must be 25 MB or smaller.");
        return;
      }

      if (previewUrl) URL.revokeObjectURL(previewUrl);

      const url = URL.createObjectURL(file);

      setSourceFile(file);
      setPreviewUrl(url);

      const bitmap = await createImageBitmap(file);

      setOriginalWidth(bitmap.width);
      setOriginalHeight(bitmap.height);
      console.log("Original:", bitmap.width, bitmap.height);

      setWidth(bitmap.width);
      setHeight(bitmap.height);

      bitmap.close();
    },
    [previewUrl]
  );

  const handleResize = async () => {
    if (!sourceFile) return;

    setIsResizing(true);
    setError(null);

    try {
      const blob = await resizeImageFile(
        sourceFile,
        width,
        height
      );

      setResizedBlob(blob);
    } catch {
      setError("Resize failed.");
    } finally {
      setIsResizing(false);
    }
  };

  return (
    <div className="space-y-6">

      {!sourceFile ? (
        <FileDropzone
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          onFile={loadFile}
        />
      ) : (
        <div className="space-y-5">

          {previewUrl && (
            <img
              src={previewUrl}
              alt="Preview"
              className="max-h-[450px] rounded-xl border"
            />
          )}
          <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4">
  <h3 className="text-sm font-semibold">Original Image</h3>

  <div className="mt-2 space-y-1 text-sm text-[hsl(var(--muted-foreground))]">
    <p>
      Dimensions: <strong>{originalWidth} × {originalHeight}</strong>
    </p>

    <p>
      File Size: <strong>{formatBytes(sourceFile.size)}</strong>
    </p>
  </div>
</div>

          <div className="grid grid-cols-2 gap-4">

            <div>
            <label className="mb-1 block text-sm font-medium">
  Width
</label>

<input
  type="number"
  value={width}
  onChange={(e) => {
    const value = Number(e.target.value);

    setWidth(value);

    if (keepAspectRatio && originalWidth > 0) {
      setHeight(Math.round((value * originalHeight) / originalWidth));
    }
  }}
  className="w-full rounded-lg border p-2"
/>
</div>

            <div>
            <label className="mb-1 block text-sm font-medium">
  Height
</label>

<input
  type="number"
  value={height}
  onChange={(e) => {
    const value = Number(e.target.value);

    setHeight(value);

    if (keepAspectRatio && originalHeight > 0) {
      setWidth(Math.round((value * originalWidth) / originalHeight));
    }
  }}
  className="w-full rounded-lg border p-2"
/>
</div>
<div className="col-span-2 flex items-center gap-2">
  <input
    id="keep-ratio"
    type="checkbox"
    checked={keepAspectRatio}
    onChange={(e) => setKeepAspectRatio(e.target.checked)}
  />

  <label htmlFor="keep-ratio" className="text-sm">
    Keep aspect ratio
  </label>
</div>

<div className="col-span-2 flex flex-wrap gap-2">
  {[25, 50, 75, 100].map((percent) => (
    <Button
      key={percent}
      type="button"
      variant="outline"
      size="sm"
      onClick={() => resizeByPercent(percent)}
    >
      {percent}%
    </Button>
  ))}
</div>

          </div>

          <Button
            onClick={handleResize}
            disabled={isResizing}
          >
            {isResizing ? "Resizing..." : "Resize Image"}
          </Button>

          {resizedBlob && (
  <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4">

    <h3 className="text-sm font-semibold">
      Output Image
    </h3>

    <div className="mt-2 space-y-1 text-sm text-[hsl(var(--muted-foreground))]">

      <p>
        Dimensions:
        <strong> {width} × {height}</strong>
      </p>

      <p>
        File Size:
        <strong> {formatBytes(resizedBlob.size)}</strong>
      </p>

    </div>

    <Button
      className="mt-4 w-full"
      onClick={() =>
        triggerDownload(
          resizedBlob,
          `resized-${sourceFile.name}`
        )
      }
    >
      Download
    </Button>

  </div>
)}
  
  {error && (
        <div className="rounded-xl border border-red-500 p-3 text-red-500">
          {error}
        </div>
      )}

    </div>
  )}
</div>
);
}