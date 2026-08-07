"use client";

import { useCallback, useEffect, useState } from "react";
import Cropper from "react-easy-crop";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { Button } from "@/components/ui/Button";
import { triggerDownload } from "@/lib/image-convert";
import { getCroppedImage } from "@/lib/image-crop";
import {
  formatBytes,
  isAcceptedImageType,
} from "@/lib/image-convert";

const MAX_FILE_BYTES = 25 * 1024 * 1024;

export default function ImageCropper() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [isCropping, setIsCropping] = useState(false);
  const [croppedBlob, setCroppedBlob] = useState<Blob | null>(null);
  const [croppedUrl, setCroppedUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const loadFile = useCallback(
    (file: File) => {
      setError(null);

      if (!isAcceptedImageType(file.type)) {
        setError("Please choose a JPG, PNG or WEBP image.");
        return;
      }

      if (file.size > MAX_FILE_BYTES) {
        setError("Image must be 25 MB or smaller.");
        return;
      }

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      setSourceFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    },
    [previewUrl]
  );
  const onCropComplete = useCallback(
    (_: any, croppedAreaPixels: any) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    []
  );
  const handleCrop = async () => {
    if (!previewUrl || !croppedAreaPixels) return;
  
    setIsCropping(true);
  
    try {
      const blob = await getCroppedImage(
        previewUrl,
        croppedAreaPixels,
        rotation
      );
      
      setCroppedBlob(blob);
      
      if (croppedUrl) {
        URL.revokeObjectURL(croppedUrl);
      }
      
      setCroppedUrl(URL.createObjectURL(blob));
    } finally {
      setIsCropping(false);
    }
  };
  const handleReset = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setAspect(1);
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

   <div className="relative h-[500px] w-full overflow-hidden rounded-xl border">
   <Cropper
    image={previewUrl!}
    crop={crop}
    zoom={zoom}
    aspect={aspect}
    rotation={rotation}
    onCropChange={setCrop}
    onZoomChange={setZoom}
    onCropComplete={onCropComplete}
  />
     </div>
     <div>
  <label className="mb-2 block text-sm font-medium">
    Aspect Ratio
  </label>

  <select
    value={aspect}
    onChange={(e) => setAspect(Number(e.target.value))}
    className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-2"
  >
    <option value={1}>1 : 1 (Square)</option>
    <option value={4 / 3}>4 : 3</option>
    <option value={16 / 9}>16 : 9</option>
    <option value={3 / 2}>3 : 2</option>
  </select>
 </div>
 <div>
  <div className="mb-2 flex items-center justify-between">
    <label className="text-sm font-medium">
      Rotation
    </label>

    <span className="text-sm text-[hsl(var(--muted-foreground))]">
      {rotation}°
    </span>
  </div>

  <input
    type="range"
    min={0}
    max={360}
    step={1}
    value={rotation}
    onChange={(e) => setRotation(Number(e.target.value))}
    className="w-full"
  />
 </div>
 <div>
  <div className="mb-2 flex items-center justify-between">
    <label className="text-sm font-medium">
      Zoom
    </label>

    <span className="text-sm text-[hsl(var(--muted-foreground))]">
      {zoom.toFixed(1)}x
    </span>
  </div>

  <input
    type="range"
    min={1}
    max={3}
    step={0.1}
    value={zoom}
    onChange={(e) => setZoom(Number(e.target.value))}
    className="w-full"
  />
 </div>
    <Button
   onClick={handleCrop}
   disabled={isCropping}
   className="w-full"
 >
   {isCropping ? "Cropping..." : "Crop Image"}
 </Button>
 <Button
  variant="ghost"
  onClick={handleReset}
  className="w-full"
 >
  Reset
 </Button>
 {croppedBlob && croppedUrl && (
  <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4 space-y-4">

    <h3 className="font-semibold">
      Cropped Preview
    </h3>

    <img
      src={croppedUrl}
      alt="Cropped Preview"
      className="max-h-72 rounded-lg border"
    />

    <p className="text-sm text-[hsl(var(--muted-foreground))]">
      {formatBytes(croppedBlob.size)}
    </p>

    <Button
      className="w-full"
      onClick={() =>
        triggerDownload(
          croppedBlob,
          "cropped-image.png"
        )
      }
    >
      Download
    </Button>

  </div>
 )}

          <div className="rounded-xl border p-4">
            <p className="font-medium">{sourceFile.name}</p>

            <p className="text-sm text-gray-500">
              {formatBytes(sourceFile.size)}
            </p>
          </div>

        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-500 p-3 text-red-500">
          {error}
        </div>
      )}

    </div>
  );
}