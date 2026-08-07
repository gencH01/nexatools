import {
  convertImageFile,
  extensionForFormat,
  isAcceptedImageType,
} from "@/lib/image-convert";
import type { ImageOutputFormat } from "@/types/tool";

const MIME_TO_FORMAT: Record<string, ImageOutputFormat> = {
  "image/jpeg": "jpeg",
  "image/png": "png",
  "image/webp": "webp",
};

export function formatFromFile(file: File): ImageOutputFormat | null {
  return MIME_TO_FORMAT[file.type] ?? null;
}

export { isAcceptedImageType };

export async function compressImageFile(
  file: File,
  qualityPercent: number,
): Promise<Blob> {
  const format = formatFromFile(file);
  if (!format) {
    throw new Error("Unsupported image type.");
  }

  const quality = Math.min(100, Math.max(1, qualityPercent)) / 100;
  return convertImageFile(file, format, format === "png" ? undefined : quality);
}

export function compressedDownloadFileName(originalName: string, format: ImageOutputFormat): string {
  const base = originalName.replace(/\.[^.]+$/, "") || "image";
  return `${base}-compressed.${extensionForFormat(format)}`;
}

export function reductionPercent(originalBytes: number, compressedBytes: number): number {
  if (originalBytes <= 0) return 0;
  return ((originalBytes - compressedBytes) / originalBytes) * 100;
}

export function formatReductionPercent(percent: number): string {
  const sign = percent >= 0 ? "" : "+";
  return `${sign}${Math.abs(percent).toFixed(1)}%`;
}
