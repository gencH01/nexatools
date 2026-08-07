    "use client";

 import { useState } from "react";
 import { FileDropzone } from "@/components/ui/FileDropzone";

 export default function ImageWatermark() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [watermarkText, setWatermarkText] = useState("NexaTools");
  const [fontSize, setFontSize] = useState(48);
  const [textColor, setTextColor] = useState("#ffffff");
  const [opacity, setOpacity] = useState(60);
  const [position, setPosition] = useState("bottom-right");
  const positionClasses = {
    "top-left": "top-6 left-6",
    "top-center": "top-6 left-1/2 -translate-x-1/2",
    "top-right": "top-6 right-6",
  
    "center-left": "top-1/2 left-6 -translate-y-1/2",
    "center": "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    "center-right": "top-1/2 right-6 -translate-y-1/2",
  
    "bottom-left": "bottom-6 left-6",
    "bottom-center": "bottom-6 left-1/2 -translate-x-1/2",
    "bottom-right": "bottom-6 right-6",
  } as const;
  const downloadImage = async () => {
    if (!previewUrl) return;
  
    const image = new Image();
    image.src = previewUrl;
  
    await new Promise((resolve) => {
      image.onload = resolve;
    });
  
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
  
    const ctx = canvas.getContext("2d");
  
    if (!ctx) return;
  
    ctx.drawImage(image, 0, 0);
  
    ctx.font = `${fontSize}px Arial`;
    ctx.fillStyle = textColor;
    ctx.globalAlpha = opacity / 100;
  
    let x = 30;
    let y = 50;
  
    switch (position) {
      case "top-left":
        x = 30;
        y = 50;
        break;
  
      case "top-center":
        x = image.width / 2;
        y = 50;
        ctx.textAlign = "center";
        break;
  
      case "top-right":
        x = image.width - 30;
        y = 50;
        ctx.textAlign = "right";
        break;
  
      case "center-left":
        x = 30;
        y = image.height / 2;
        break;
  
      case "center":
        x = image.width / 2;
        y = image.height / 2;
        ctx.textAlign = "center";
        break;
  
      case "center-right":
        x = image.width - 30;
        y = image.height / 2;
        ctx.textAlign = "right";
        break;
  
      case "bottom-left":
        x = 30;
        y = image.height - 30;
        break;
  
      case "bottom-center":
        x = image.width / 2;
        y = image.height - 30;
        ctx.textAlign = "center";
        break;
  
      case "bottom-right":
        x = image.width - 30;
        y = image.height - 30;
        ctx.textAlign = "right";
        break;
    }
  
    ctx.fillText(watermarkText, x, y);
  
    const link = document.createElement("a");
    link.download = "watermarked-image.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp"
        onFile={(selectedFile) => {
          setFile(selectedFile);
          setPreviewUrl(URL.createObjectURL(selectedFile));
        }}
      />

      <input
        type="text"
        value={watermarkText}
        onChange={(e) => setWatermarkText(e.target.value)}
        placeholder="Watermark text..."
        className="w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-4 py-3 outline-none"
      />
      <div className="space-y-2">
  <label className="text-sm font-medium">
    Font Size
  </label>

  <input
    type="range"
    min={16}
    max={120}
    value={fontSize}
    onChange={(e) => setFontSize(Number(e.target.value))}
    className="w-full"
   />
  </div>

     <div className="space-y-2">
     <label className="text-sm font-medium">
     Text Color
     </label>

     <input
       type="color"
       value={textColor}
       onChange={(e) => setTextColor(e.target.value)}
       className="h-12 w-full cursor-pointer rounded-lg"
   />
    </div>
    <div className="space-y-2">
  <label className="text-sm font-medium">
    Opacity ({opacity}%)
  </label>

  <input
    type="range"
    min={0}
    max={100}
    value={opacity}
    onChange={(e) => setOpacity(Number(e.target.value))}
    className="w-full"
  />
 </div>

 <div className="space-y-2">
  <label className="text-sm font-medium">
    Position
  </label>

  <select
    value={position}
    onChange={(e) => setPosition(e.target.value)}
    className="w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-4 py-3"
  >
    <option value="top-left">Top Left</option>
    <option value="top-center">Top Center</option>
    <option value="top-right">Top Right</option>

    <option value="center-left">Center Left</option>
    <option value="center">Center</option>
    <option value="center-right">Center Right</option>

    <option value="bottom-left">Bottom Left</option>
    <option value="bottom-center">Bottom Center</option>
    <option value="bottom-right">Bottom Right</option>
  </select>
 </div>

      {previewUrl && (
        <div className="relative overflow-hidden rounded-2xl border">
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full"
          />

        <div
           className={`pointer-events-none absolute font-bold ${positionClasses[position as keyof typeof positionClasses]}`}
           style={{
           fontSize: `${fontSize}px`,
           color: textColor,
          opacity: opacity / 100,
         }}
        >
            {watermarkText}
          </div>
          <button
  onClick={downloadImage}
  className="w-full rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700"
>
  Download Watermarked Image
</button>
        </div>
      )}
    </div>
  );
}