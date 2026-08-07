 "use client";

import { useRef, useState } from "react";

type MultiFileDropzoneProps = {
  accept?: string;
  onFiles: (files: File[]) => void;
};

export function MultiFileDropzone({
  accept,
  onFiles,
}: MultiFileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);

          if (files.length) {
            onFiles(files);
          }
        }}
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);

          const files = Array.from(e.dataTransfer.files);

          if (files.length) {
            onFiles(files);
          }
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex h-56 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition ${
          isDragging
            ? "border-brand-500 bg-brand-500/10"
            : "border-[hsl(var(--border))] hover:border-brand-500 hover:bg-[hsl(var(--muted))/0.3]"
        }`}
      >
        <div className="text-5xl">📁</div>

        <p className="mt-4 text-lg font-semibold">
          Select Images
        </p>

        <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
          JPG, PNG and WEBP
        </p>

        <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
          You can select multiple images or drag & drop them here.
        </p>
      </div>
    </>
  );
}