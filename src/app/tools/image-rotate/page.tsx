import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import ImageRotate from "@/components/tools/image-rotate/ImageRotate";

export default function Page() {
  return (
    <ToolPageLayout
      title="Rotate & Flip Image"
      description="Rotate images and flip them horizontally or vertically."
    >
      <ImageRotate />
    </ToolPageLayout>
  );
}