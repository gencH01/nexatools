"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FileDropzone } from "@/components/ui/FileDropzone";
import {
  compressImageFile,
  compressedDownloadFileName,
  formatFromFile,
  isAcceptedImageType,
  reductionPercent,
  formatReductionPercent,
} from "@/lib/image-compress";
import { formatBytes, triggerDownload } from "@/lib/image-convert";
import type { ImageOutputFormat } from "@/types/tool";

const MAX_FILE_BYTES = 25 * 1024 * 1024;
const COMPRESS_DEBOUNCE_MS = 280;

function PreviewPanel({
  label,
  sublabel,
  url,
  emptyMessage,
}: {
  label: string;
  sublabel?: string;
  url: string | null;
  emptyMessage?: string;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm">
      <div className="border-b border-[hsl(var(--border))] px-4 py-3">
        <p className="text-sm font-medium">{label}</p>
        {sublabel && (
          <p className="text-xs text-[hsl(var(--muted-foreground))]">{sublabel}</p>
        )}
      </div>
      <div className="relative flex min-h-[200px] flex-1 items-center justify-center bg-[hsl(var(--muted))]/30 p-4">
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element -- blob preview from user file
          <img
            src={url}
            alt={`${label} preview`}
            className="max-h-[min(40vh,360px)] w-auto max-w-full rounded-lg object-contain shadow-sm"
          />
        ) : (
          <p className="text-sm text-[hsl(var(--muted-foreground))]">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
}

export function ImageCompressor() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceFormat, setSourceFormat] = useState<ImageOutputFormat | null>(null);
  const [originalPreviewUrl, setOriginalPreviewUrl] = useState<string | null>(null);
  const [compressedPreviewUrl, setCompressedPreviewUrl] = useState<string | null>(null);
  const [quality, setQuality] = useState(80);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const compressRequestId = useRef(0);

  const revokeCompressedPreview = useCallback(() => {
    setCompressedPreviewUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (originalPreviewUrl) URL.revokeObjectURL(originalPreviewUrl);
      if (compressedPreviewUrl) URL.revokeObjectURL(compressedPreviewUrl);
    };
  }, [originalPreviewUrl, compressedPreviewUrl]);

  const loadFile = useCallback(
    (file: File) => {
      setError(null);
      revokeCompressedPreview();
      setCompressedBlob(null);

      if (!isAcceptedImageType(file.type)) {
        setError("Please choose a JPG, PNG, or WEBP image.");
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        setError("Image must be 25 MB or smaller.");
        return;
      }

      const format = formatFromFile(file);
      if (!format) {
        setError("Unsupported image format.");
        return;
      }

      if (originalPreviewUrl) URL.revokeObjectURL(originalPreviewUrl);
      setSourceFile(file);
      setSourceFormat(format);
      setOriginalPreviewUrl(URL.createObjectURL(file));
    },
    [originalPreviewUrl, revokeCompressedPreview],
  );

  const clearSource = useCallback(() => {
    if (originalPreviewUrl) URL.revokeObjectURL(originalPreviewUrl);
    revokeCompressedPreview();
    setSourceFile(null);
    setSourceFormat(null);
    setOriginalPreviewUrl(null);
    setCompressedBlob(null);
    setError(null);
  }, [originalPreviewUrl, revokeCompressedPreview]);

  useEffect(() => {
    if (!sourceFile) return;

    const requestId = ++compressRequestId.current;
    const timer = window.setTimeout(async () => {
      setIsCompressing(true);
      setError(null);

      try {
        const blob = await compressImageFile(sourceFile, quality);
        if (compressRequestId.current !== requestId) return;

        revokeCompressedPreview();
        setCompressedBlob(blob);
        setCompressedPreviewUrl(URL.createObjectURL(blob));
      } catch {
        if (compressRequestId.current !== requestId) return;
        setCompressedBlob(null);
        revokeCompressedPreview();
        setError("Compression failed. Try another image or quality setting.");
      } finally {
        if (compressRequestId.current === requestId) {
          setIsCompressing(false);
        }
      }
    }, COMPRESS_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [sourceFile, quality, revokeCompressedPreview]);

  const handleDownload = () => {
    if (!compressedBlob || !sourceFile || !sourceFormat) return;
    triggerDownload(
      compressedBlob,
      compressedDownloadFileName(sourceFile.name, sourceFormat),
    );
  };

  const showQualityHint = sourceFormat === "png";
  const savedPercent =
    sourceFile && compressedBlob
      ? reductionPercent(sourceFile.size, compressedBlob.size)
      : null;

  return (
    <div className="space-y-6">
      {!sourceFile ? (
        <FileDropzone
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          onFile={loadFile}
          hint="JPG, PNG, or WEBP · up to 25 MB · compressed locally"
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 shadow-sm">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{sourceFile.name}</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                {sourceFormat?.toUpperCase()} · {formatBytes(sourceFile.size)}
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={clearSource}>
              Remove
            </Button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <PreviewPanel
              label="Original"
              sublabel={formatBytes(sourceFile.size)}
              url={originalPreviewUrl}
            />
            <PreviewPanel
              label="Compressed preview"
              sublabel={
                compressedBlob
                  ? formatBytes(compressedBlob.size)
                  : isCompressing
                    ? "Updating…"
                    : undefined
              }
              url={compressedPreviewUrl}
              emptyMessage={isCompressing ? "Compressing…" : "Adjust quality to preview"}
            />
          </div>

          <aside className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">Quality</span>
                <span className="font-mono text-[hsl(var(--muted-foreground))]">{quality}%</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                step={1}
                value={quality}
                onChange={(event) => setQuality(Number(event.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[hsl(var(--muted))] accent-brand-600"
                aria-label="Compression quality"
              />
              {showQualityHint && (
                <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
                  PNG stays lossless in the browser; size may change slightly after re-encoding.
                </p>
              )}
            </div>

            {compressedBlob && (
              <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-[hsl(var(--muted))]/40 px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-[hsl(var(--muted-foreground))]">
                    Original
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold">
                    {formatBytes(sourceFile.size)}
                  </dd>
                </div>
                <div className="rounded-xl bg-[hsl(var(--muted))]/40 px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-[hsl(var(--muted-foreground))]">
                    Compressed
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold">
                    {formatBytes(compressedBlob.size)}
                  </dd>
                </div>
                <div className="rounded-xl border border-brand-500/25 bg-brand-500/5 px-4 py-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-brand-800/80 dark:text-brand-200/80">
                    Reduction
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-brand-800 dark:text-brand-200">
                    {savedPercent !== null && savedPercent >= 0
                      ? `${formatReductionPercent(savedPercent)} smaller`
                      : savedPercent !== null
                        ? `${formatReductionPercent(savedPercent)} larger`
                        : "—"}
                  </dd>
                </div>
              </dl>
            )}

            <Button
              className="mt-5 w-full"
              onClick={handleDownload}
              disabled={!compressedBlob || isCompressing}
            >
              Download compressed image
            </Button>

            <p className="mt-4 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
              Live preview updates as you move the slider. Processing stays on your device — nothing
              is uploaded.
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
