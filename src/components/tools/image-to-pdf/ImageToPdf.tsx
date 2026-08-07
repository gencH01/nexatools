  "use client";

  import { useState } from "react";
  import { jsPDF } from "jspdf";
  import { MultiFileDropzone } from "@/components/ui/MultiFileDropzone";

  export default function ImageToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [pdfName, setPdfName] = useState("images");
  const [orientation, setOrientation] = 
  useState<"portrait" | "landscape">("portrait");

  const [pageFormat, setPageFormat] =
  useState<"a4" | "letter">("a4");

  const moveUp = (index: number) => {
    if (index === 0) return;
  
    setFiles((prev) => {
      const arr = [...prev];
      [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
      return arr;
    });
  };
  
  const moveDown = (index: number) => {
    setFiles((prev) => {
      if (index === prev.length - 1) return prev;
  
      const arr = [...prev];
      [arr[index], arr[index + 1]] = [arr[index + 1], arr[index]];
      return arr;
    });
  };

  const handleCreatePdf = async () => {
    if (files.length === 0) return;
  
    const pdf = new jsPDF({
        orientation,
        unit: "mm",
        format: pageFormat,
      });
  
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
  
      const imageUrl = URL.createObjectURL(file);
  
      const image = new Image();
  
      await new Promise<void>((resolve) => {
        image.onload = () => resolve();
        image.src = imageUrl;
      });
  
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
  
      if (!ctx) continue;
  
      canvas.width = image.width;
      canvas.height = image.height;
  
      ctx.drawImage(image, 0, 0);
  
      const dataUrl = canvas.toDataURL("image/jpeg", 1);
  
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
  
      const ratio = Math.min(
        pageWidth / image.width,
        pageHeight / image.height
      );
  
      const imgWidth = image.width * ratio;
      const imgHeight = image.height * ratio;
  
      const x = (pageWidth - imgWidth) / 2;
      const y = (pageHeight - imgHeight) / 2;
  
      if (i > 0) {
        pdf.addPage();
      }
  
      pdf.addImage(
        dataUrl,
        "JPEG",
        x,
        y,
        imgWidth,
        imgHeight
      );
  
      URL.revokeObjectURL(imageUrl);
    }
  
    pdf.save(`${pdfName || "images"}.pdf`);
  };

  return (
    <div className="space-y-6">

  <MultiFileDropzone
  accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
  onFiles={(newFiles) =>
    setFiles((prev) => [...prev, ...newFiles])
  }
  />
    <div>
  <label className="mb-2 block text-sm font-medium">
    PDF File Name
  </label>

  <input
    type="text"
    value={pdfName}
    onChange={(e) => setPdfName(e.target.value)}
    placeholder="images"
    className="w-full rounded-xl border p-3"
  />
 </div>

 <div>
  <label className="mb-2 block text-sm font-medium">
    Page Orientation
  </label>

  <select
    value={orientation}
    onChange={(e) =>
      setOrientation(e.target.value as "portrait" | "landscape")
    }
    className="w-full rounded-xl border p-3"
  >
    <option value="portrait">Portrait</option>
    <option value="landscape">Landscape</option>
  </select>
 </div>
 <div>
  <label className="mb-2 block text-sm font-medium">
    Page Size
  </label>

  <select
    value={pageFormat}
    onChange={(e) =>
      setPageFormat(e.target.value as "a4" | "letter")
    }
    className="w-full rounded-xl border p-3"
  >
    <option value="a4">A4</option>
    <option value="letter">Letter</option>
  </select>
 </div>
    {files.length > 0 && (
  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
    {files.map((file, index) => (
      <div
        key={index}
        className="rounded-xl border p-3"
      >
      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
  {index + 1}
  </div>
        <img
          src={URL.createObjectURL(file)}
          alt={file.name}
          className="h-32 w-full rounded-lg object-cover"
        />

        <p className="mt-2 truncate text-sm font-medium">
          {file.name}
        </p>

        <p className="text-xs text-[hsl(var(--muted-foreground))]">
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
        <div className="mt-3 flex gap-2">

  <button
    onClick={() => moveUp(index)}
    className="flex-1 rounded-lg border p-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
  >
    ↑
  </button>

  <button
    onClick={() => moveDown(index)}
    className="flex-1 rounded-lg border p-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
  >
    ↓
  </button>

 </div>
        <button
  onClick={() =>
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }
  className="mt-3 w-full rounded-lg border border-red-500 px-3 py-2 text-sm text-red-500 transition hover:bg-red-500 hover:text-white"
  >
 
  Remove
 </button>
      </div>
    ))}
    <button
  onClick={handleCreatePdf}
  className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white transition hover:bg-brand-700"
 >
  Convert to PDF
 </button>
  </div>
 )}
  
  </div>

   
  );
}