"use client";

import { useRef } from "react";
import { Label } from "@/components/ui/label";

interface PhotoUploadProps {
  dataUrl: string | null;
  onChange: (dataUrl: string) => void;
}

export function PhotoUpload({ dataUrl, onChange }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Please upload a JPG, PNG, or WEBP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be 5 MB or smaller.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === "string") {
        onChange(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <Label className="mb-1.5 block text-sm font-semibold">Portrait Photo</Label>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload portrait photo"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files[0]);
        }}
        className="relative border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 transition-colors min-h-[100px] flex items-center justify-center overflow-hidden"
      >
        {dataUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={dataUrl}
            alt="Portrait preview"
            className="max-h-[120px] max-w-full object-contain rounded"
          />
        ) : (
          <div className="flex flex-col items-center gap-1.5 text-gray-400 py-4 px-3 text-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span className="text-xs font-medium">Click or drag to upload</span>
            <span className="text-[10px]">JPG · PNG · WEBP · max 5 MB</span>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => handleFile(e.target.files?.[0])}
          aria-label="Upload portrait photo"
        />
      </div>
      {dataUrl && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-1.5 text-[11px] text-muted-foreground hover:text-foreground underline"
        >
          Replace photo
        </button>
      )}
    </div>
  );
}
