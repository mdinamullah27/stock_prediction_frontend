"use client";

import { useCallback, useRef, useState } from "react";
import { IconUpload } from "./Icons";

interface DropzoneProps {
  file: File | null;
  previewUrl: string | null;
  disabled?: boolean;
  accept: string;
  onFile: (file: File) => void;
  onClear: () => void;
}

export function Dropzone({
  file,
  previewUrl,
  disabled,
  accept,
  onFile,
  onClear,
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setDragging(false);
      if (disabled) return;
      const dropped = event.dataTransfer.files?.[0];
      if (dropped) onFile(dropped);
    },
    [disabled, onFile],
  );

  return (
    <>
      <div
        className={`dropzone ${dragging ? "dragging" : ""} ${file && previewUrl ? "has-image" : ""}`}
        role="button"
        tabIndex={0}
        aria-label="Upload a CT or MRI image"
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {file && previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt={`Preview of ${file.name}`} />
        ) : (
          <div className="placeholder">
            <span className="icon">
              <IconUpload width={30} height={30} />
            </span>
            <strong>Drag &amp; drop an image here</strong>
            or click to browse
            <div style={{ fontSize: 12, marginTop: 8 }}>
              {accept.replaceAll(".", "").toUpperCase()} · max 20 MB
            </div>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (picked) onFile(picked);
          e.target.value = "";
        }}
      />

      {file && (
        <div className="file-meta">
          <span>
            {file.name} · {(file.size / 1024 / 1024).toFixed(2)} MB
          </span>
          <button
            type="button"
            className="link-btn"
            onClick={onClear}
            disabled={disabled}
          >
            Remove
          </button>
        </div>
      )}
    </>
  );
}
