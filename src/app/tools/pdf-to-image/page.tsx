import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import PdfToImage from "@/components/tools/pdf-to-image/PdfToImage";

export default function Page() {
  return (
    <ToolPageLayout
      title="PDF to Image"
      description="Convert every page of a PDF into high-quality PNG images."
    >
      <PdfToImage />
    </ToolPageLayout>
  );
}