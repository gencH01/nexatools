import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import ImageToPdf from "@/components/tools/image-to-pdf/ImageToPdf";

export default function Page() {
  return (
    <ToolPageLayout
      title="Image to PDF"
      description="Convert JPG, PNG and WEBP images into a PDF directly in your browser."
    >
      <ImageToPdf />
    </ToolPageLayout>
  );
}