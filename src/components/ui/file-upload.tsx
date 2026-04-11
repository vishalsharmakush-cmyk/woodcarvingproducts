"use client";

import { cn, compressImage } from "@/lib/utils";
import { Upload, X } from "lucide-react";
import { useCallback, useState } from "react";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  accept?: string;
  maxSizeMB?: number;
  label?: string;
}

export function FileUpload({
  onFileSelect,
  accept = "image/*",
  maxSizeMB = 10,
  label = "Upload an image",
}: FileUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      try {
        const compressed = await compressImage(file);
        const url = URL.createObjectURL(compressed);
        setPreview(url);
        onFileSelect(compressed);
      } catch {
        setError("Could not process image. Please try a different file.");
      }
    },
    [onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const clear = useCallback(() => {
    setPreview(null);
    setError(null);
    onFileSelect(null);
  }, [onFileSelect]);

  return (
    <div className="space-y-2">
      <label className="block text-sm tracking-wide uppercase text-ash">{label}</label>

      {preview ? (
        <div className="relative group">
          <img
            src={preview}
            alt="Upload preview"
            className="w-full h-48 object-cover rounded-lg"
          />
          <button
            type="button"
            onClick={clear}
            className="absolute top-2 right-2 bg-obsidian/70 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={cn(
            "relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors duration-300",
            dragActive ? "border-gold bg-gold/5" : "border-silver/30 hover:border-gold/50"
          )}
        >
          <input
            type="file"
            accept={accept}
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            style={{ position: "absolute" }}
          />
          <div className="relative pointer-events-none">
            <Upload className="w-8 h-8 mx-auto mb-3 text-silver" />
            <p className="text-sm text-ash">
              Drag & drop or <span className="text-gold">browse</span>
            </p>
            <p className="text-xs text-silver mt-1">PNG, JPG up to {maxSizeMB}MB</p>
          </div>
        </div>
      )}

      {error && <p className="text-sm text-rosewood">{error}</p>}
    </div>
  );
}
