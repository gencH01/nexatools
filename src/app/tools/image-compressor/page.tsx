import type { Metadata } from "next";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { ImageCompressor } from "@/components/tools/image-compressor/ImageCompressor";

export const metadata: Metadata = {
  title: "Image Compressor",
  description:
    "Compress JPG, PNG, and WEBP images in your browser. Adjust quality, compare sizes, and download — private and free.",
};

export default function ImageCompressorPage() {
  return (
    <ToolPageLayout
      title="Image Compressor"
      description="Shrink image file sizes without leaving your browser. Drag and drop, tune quality with a live preview, and download when you're happy."
    >
      <ImageCompressor />
    </ToolPageLayout>
  );
}
