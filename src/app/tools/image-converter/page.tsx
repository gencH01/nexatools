import type { Metadata } from "next";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { ImageConverter } from "@/components/tools/image-converter/ImageConverter";

export const metadata: Metadata = {
  title: "Image Converter",
  description:
    "Convert JPG, PNG, and WEBP images in your browser. Fast, private, and free — no upload required.",
};

export default function ImageConverterPage() {
  return (
    <ToolPageLayout
      title="Image Converter"
      description="Convert between JPG, PNG, and WEBP locally. Drag and drop, pick your format, and download — nothing is sent to a server."
    >
      <ImageConverter />
    </ToolPageLayout>
  );
}
