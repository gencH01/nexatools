"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import {
  convertImageFile,
  downloadFileName,
  formatBytes,
  isAcceptedImageType,
  triggerDownload,
} from "@/lib/image-convert";
import type { ImageOutputFormat } from "@/types/tool";

const FORMAT_OPTIONS: { value: ImageOutputFormat; label: string }[] = [
  { value: "jpeg", label: "JPG" },
  { value: "png", label: "PNG" },
  { value: "webp", label: "WEBP" },
];

const MAX_FILE_BYTES = 25 * 1024 * 1024;

export function ImageConverter() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputFormat, setOutputFormat] = useState<ImageOutputFormat>("webp");
  const [quality, setQuality] = useState(92);
  const [convertedBlob, setConvertedBlob] = useState<Blob | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const resetOutput = useCallback(() => {
    setConvertedBlob(null);
    setError(null);
  }, []);

  const loadFile = useCallback(
    (file: File) => {
      setError(null);
      resetOutput();

      if (!isAcceptedImageType(file.type)) {
        setError("Please choose a JPG, PNG, or WEBP image.");
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        setError("Image must be 25 MB or smaller.");
        return;
      }

      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setSourceFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    },
    [previewUrl, resetOutput],
  );

  const clearSource = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSourceFile(null);
    setPreviewUrl(null);
    resetOutput();
  }, [previewUrl, resetOutput]);

  const showQuality = outputFormat !== "png";

  const qualityValue = useMemo(() => quality / 100, [quality]);

  const handleConvert = async () => {
    if (!sourceFile) return;
    setIsConverting(true);
    setError(null);
    resetOutput();

    try {
      const blob = await convertImageFile(
        sourceFile,
        outputFormat,
        showQuality ? qualityValue : undefined,
      );
      setConvertedBlob(blob);
    } catch {
      setError("Conversion failed. Try another image or format.");
    } finally {
      setIsConverting(false);
    }
  };

  const handleDownload = () => {
    if (!convertedBlob || !sourceFile) return;
    triggerDownload(convertedBlob, downloadFileName(sourceFile.name, outputFormat));
  };

  useEffect(() => {
    resetOutput();
  }, [outputFormat, quality, resetOutput]);

  return (
    <div className="space-y-6">
      {!sourceFile ? (
        <FileDropzone
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          onFile={loadFile}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr,minmax(0,280px)]">
          <div className="overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-[hsl(var(--border))] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{sourceFile.name}</p>
                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                  {formatBytes(sourceFile.size)}
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={clearSource}>
                Remove
              </Button>
            </div>
            <div className="relative flex max-h-[min(60vh,480px)] min-h-[200px] items-center justify-center bg-[hsl(var(--muted))]/30 p-4">
              {previewUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- blob preview from user file
                <img
                  src={previewUrl}
                  alt="Preview of uploaded image"
                  className="max-h-[min(56vh,440px)] w-auto max-w-full rounded-lg object-contain shadow-sm"
                />
              )}
            </div>
          </div>

          <aside className="flex flex-col gap-5 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm">
            <div>
              <p className="mb-2 text-sm font-medium">Output format</p>
              <SegmentedControl
                name="output-format"
                options={FORMAT_OPTIONS}
                value={outputFormat}
                onChange={setOutputFormat}
                aria-label="Output format"
              />
            </div>

            {showQuality && (
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">Quality</span>
                  <span className="font-mono text-[hsl(var(--muted-foreground))]">{quality}%</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  step={1}
                  value={quality}
                  onChange={(event) => setQuality(Number(event.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[hsl(var(--muted))] accent-brand-600"
                  aria-label="Output quality"
                />
              </div>
            )}

            <Button
              className="w-full"
              onClick={handleConvert}
              disabled={isConverting}
            >
              {isConverting ? "Converting…" : "Convert"}
            </Button>

            {convertedBlob && (
              <div className="rounded-xl border border-brand-500/25 bg-brand-500/5 p-4">
                <p className="text-sm font-medium text-brand-800 dark:text-brand-200">
                  Ready to download
                </p>
                <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                  {formatBytes(convertedBlob.size)} · {outputFormat.toUpperCase()}
                </p>
                <Button className="mt-3 w-full" size="sm" onClick={handleDownload}>
                  Download
                </Button>
              </div>
            )}

            <p className="text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
              Processing happens entirely in your browser. Your image never leaves this device.
            </p>
          </aside>
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          {error}
        </p>
      )}
    </div>
  );
}
