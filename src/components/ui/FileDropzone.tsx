"use client";

import { useCallback, useId, useRef, useState, type DragEvent } from "react";

type FileDropzoneProps = {
  accept?: string;
  onFile: (file: File) => void;
  disabled?: boolean;
  hint?: string;
  className?: string;
};

export function FileDropzone({
  accept = "image/*",
  onFile,
  disabled = false,
  hint = "JPG, PNG, or WEBP · up to 25 MB",
  className = "",
}: FileDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const file = files?.[0];
      if (file) onFile(file);
    },
    [onFile],
  );

  const onDragEnter = (event: DragEvent) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const onDragLeave = (event: DragEvent) => {
    event.preventDefault();
    if (event.currentTarget.contains(event.relatedTarget as Node)) return;
    setIsDragging(false);
  };

  const onDragOver = (event: DragEvent) => {
    event.preventDefault();
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    handleFiles(event.dataTransfer.files);
  };

  return (
    <div
      className={`relative rounded-2xl border-2 border-dashed transition ${
        isDragging
          ? "border-brand-500 bg-brand-500/5"
          : "border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-brand-500/40"
      } ${disabled ? "pointer-events-none opacity-60" : ""} ${className}`}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <label
        htmlFor={inputId}
        className="flex cursor-pointer flex-col items-center justify-center px-6 py-14 text-center sm:py-16"
      >
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
          <svg
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
        </span>
        <span className="text-base font-semibold text-[hsl(var(--foreground))]">
          Drop an image here, or{" "}
          <span className="text-brand-600 dark:text-brand-400">browse</span>
        </span>
        <span className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">{hint}</span>
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        multiple
        accept={accept}
        className="sr-only"
        disabled={disabled}
        onChange={(event) => handleFiles(event.target.files)}
      />
    </div>
  );
}
