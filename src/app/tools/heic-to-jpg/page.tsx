import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import HeicToJpg from "@/components/tools/heic-to-jpg/HeicToJpg";

export default function Page() {
  return (
    <ToolPageLayout
      title="HEIC to JPG"
      description="Convert HEIC images into high quality JPG images."
    >
      <HeicToJpg />
    </ToolPageLayout>
  );
}