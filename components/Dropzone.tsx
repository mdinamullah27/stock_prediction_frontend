"use client";

import { useCallback, useRef, useState } from "react";
import { useTranslations } from "./LocaleProvider";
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
  const t = useTranslations();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [failedPreview, setFailedPreview] = useState<string | null>(null);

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
      <button
        type="button"
        className={`dropzone ${dragging ? "dragging" : ""} ${file && previewUrl ? "has-image" : ""}`}
        disabled={disabled}
        aria-label={file ? t("Replace the selected image") : t("Browse for a CT or MRI image")}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {file && previewUrl && failedPreview !== previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt={t("Preview of {file}").replace("{file}", file.name)} onError={() => setFailedPreview(previewUrl)} />
        ) : (
          <span className="placeholder">
            <span className="icon">
              <IconUpload width={30} height={30} />
            </span>
            <strong>{file ? t("Image selected") : t("Drag & drop an image here")}</strong>
            <span>{file ? t("Browse to replace it") : t("or browse files")}</span>
            <span className="upload-formats">
              {t("PNG, JPEG, WebP, BMP or TIFF")}
            </span>
          </span>
        )}
      </button>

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
            {file.name} · {(file.size / 1024 / 1024).toFixed(2)}{" "}{t("MB")}
          </span>
          <button
            type="button"
            className="link-btn"
            onClick={onClear}
            disabled={disabled}
          >
            {t("Remove")}
          </button>
        </div>
      )}
    </>
  );
}
