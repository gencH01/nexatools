import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import ImageCropper from "@/components/tools/image-cropper/ImageCropper";

export default function Page() {
  return (
    <ToolPageLayout
      title="Image Cropper"
      description="Crop JPG, PNG and WEBP images directly in your browser."
    >
      <ImageCropper />
    </ToolPageLayout>
  );
}