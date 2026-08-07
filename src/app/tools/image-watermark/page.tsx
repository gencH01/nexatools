import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import ImageWatermark from "@/components/tools/image-watermark/ImageWatermark";

export default function Page() {
  return (
    <ToolPageLayout
      title="Image Watermark"
      description="Add text or image watermarks to your images directly in your browser."
    >
      <ImageWatermark />
    </ToolPageLayout>
  );
}