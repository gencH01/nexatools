import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import ImageResizer from "@/components/tools/image-resizer/ImageResizer";

export default function Page() {
  return (
    <ToolPageLayout
      title="Image Resizer"
      description="Resize JPG, PNG and WEBP images directly in your browser."
    >
      <ImageResizer />
    </ToolPageLayout>
  );
}