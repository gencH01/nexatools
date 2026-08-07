"use client";

import { useState } from "react";
import heic2any from "heic2any";
import { FileDropzone } from "@/components/ui/FileDropzone";

export default function HeicToJpg() {
  const [file, setFile] = useState<File | null>(null);

  const [preview, setPreview] = useState("");

  const [blob, setBlob] = useState<Blob | null>(null);

  const [loading, setLoading] = useState(false);

  async function convert() {
    if (!file) return;

    setLoading(true);

    const result = await heic2any({
      blob: file,
      toType: "image/jpeg",
      quality: 0.95,
    });

    const jpgBlob = Array.isArray(result) ? result[0] : result;

    setBlob(jpgBlob);

    setPreview(URL.createObjectURL(jpgBlob));

    setLoading(false);
  }

  return (
    <div className="space-y-6">

      <FileDropzone
        accept=".heic,.HEIC,image/heic"
        onFile={(selectedFile) => {
          setFile(selectedFile);
          setPreview("");
          setBlob(null);
        }}
      />

      {file && (

        <div className="rounded-2xl border p-6">

          <h2 className="text-xl font-bold">

            {file.name}

          </h2>

          <button
            onClick={convert}
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          >

            {loading ? "Converting..." : "Convert to JPG"}

          </button>

        </div>

      )}

      {preview && (

        <div className="rounded-2xl border p-6">

          <img
            src={preview}
            alt="Preview"
            className="mx-auto rounded-xl"
          />

          <a
            href={preview}
            download="converted.jpg"
            className="mt-6 block w-full rounded-xl bg-brand-600 py-3 text-center font-semibold text-white hover:bg-brand-700"
          >

            Download JPG

          </a>

        </div>

      )}

    </div>
  );
}