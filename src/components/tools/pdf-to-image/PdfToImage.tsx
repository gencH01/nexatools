"use client";

import { useState } from "react";
import { FileDropzone } from "@/components/ui/FileDropzone";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export default function PdfToImage() {
  const [file, setFile] = useState<File | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function convertPdf() {
    if (!file) return;

    setLoading(true);

    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: buffer,
    }).promise;

    const output: string[] = [];

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);

      const viewport = page.getViewport({
        scale: 2,
      });

      const canvas = document.createElement("canvas");

      const context = canvas.getContext("2d");

      if (!context) continue;

      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({
        canvasContext: context,
        viewport,
      }).promise;

      output.push(canvas.toDataURL("image/png"));
    }

    setImages(output);
    setLoading(false);
  }

  return (
    <div className="space-y-6">

      <FileDropzone
        accept="application/pdf"
        onFile={(selectedFile) => {
          setFile(selectedFile);
          setImages([]);
        }}
      />

      {file && (
        <div className="rounded-2xl border p-6">

          <h2 className="text-xl font-bold">
            {file.name}
          </h2>

          <button
            onClick={convertPdf}
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-brand-600 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
          >
            {loading ? "Converting..." : "Convert PDF"}
          </button>

        </div>
      )}

      {images.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">

          {images.map((image, index) => (
            <div
              key={index}
              className="rounded-2xl border p-4"
            >

              <img
                src={image}
                alt={`Page ${index + 1}`}
                className="rounded-xl"
              />

              <a
                href={image}
                download={`page-${index + 1}.png`}
                className="mt-4 block rounded-xl bg-brand-600 py-3 text-center font-semibold text-white transition hover:bg-brand-700"
              >
                Download Page {index + 1}
              </a>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}