"use client";

import { useRef, useState } from "react";
import { ImageIcon, Loader2, Trash2, Upload, FolderOpen, X } from "lucide-react";
import type { MediaAsset } from "@/lib/cms";

interface PhotoFieldProps {
  label: string;
  description?: string;
  value?: string;
  onChange: (nextUrl: string) => void;
  mediaLibrary: MediaAsset[];
  onMediaUploaded: (updatedLibrary: MediaAsset[]) => void;
}

export function PhotoField({
  label,
  description,
  value = "",
  onChange,
  mediaLibrary,
  onMediaUploaded,
}: PhotoFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        ok?: boolean;
        url?: string;
        media?: MediaAsset[];
        message?: string;
      };

      if (!res.ok || !data.ok || !data.url) {
        setError(data.message || "Failed to upload photo.");
        return;
      }

      if (Array.isArray(data.media)) {
        onMediaUploaded(data.media);
      }
      onChange(data.url);
    } catch {
      setError("Network error while uploading photo.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {/* Thumbnail */}
        <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-md border border-academic-gold/35 bg-white sm:w-40">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-ink-muted">
              <ImageIcon className="h-6 w-6 text-forest-teal/40" />
              <span className="text-[11px]">No photo set</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex-1 min-w-0">
          <p className="font-heading text-sm font-bold text-forest-teal">
            {label}
          </p>
          {description && (
            <p className="mt-0.5 text-xs text-ink-muted">{description}</p>
          )}
          {value && (
            <p className="mt-1 truncate text-[11px] font-mono text-ink-muted">
              {value}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md bg-forest-teal px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-forest-teal-light disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              {uploading ? "Uploading..." : value ? "Replace Photo" : "Upload Photo"}
            </button>

            <button
              type="button"
              onClick={() => setLibraryOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-academic-gold/50 bg-white px-3 py-1.5 text-xs font-semibold text-forest-teal transition-colors hover:bg-warm-ivory"
            >
              <FolderOpen className="h-3.5 w-3.5" />
              Choose Existing
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>

          {error && (
            <p className="mt-2 text-xs font-medium text-red-700">{error}</p>
          )}
        </div>
      </div>

      {/* Existing Media Picker Modal */}
      {libraryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Choose photo for ${label}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-teal-dark/75 p-4"
          onClick={() => setLibraryOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-xl border border-academic-gold/50 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-warm-ivory-deep px-5 py-4">
              <div>
                <h3 className="font-heading text-lg font-bold text-forest-teal">
                  Choose Campus Photo
                </h3>
                <p className="text-xs text-ink-muted">
                  Select an existing school or uploaded photograph for {label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                aria-label="Close photo library"
                className="rounded-md p-1.5 text-ink-muted hover:bg-warm-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-5">
              {mediaLibrary.length === 0 ? (
                <p className="py-10 text-center text-sm text-ink-muted">
                  No photos available yet. Upload a photo first.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {mediaLibrary.map((asset) => {
                    const isCurrent = asset.url === value;
                    return (
                      <button
                        key={asset.url}
                        type="button"
                        onClick={() => {
                          onChange(asset.url);
                          setLibraryOpen(false);
                        }}
                        className={`group overflow-hidden rounded-lg border text-left transition-all ${
                          isCurrent
                            ? "border-academic-gold ring-2 ring-academic-gold"
                            : "border-warm-ivory-deep hover:border-forest-teal"
                        }`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-warm-ivory-soft">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={asset.url}
                            alt={asset.name}
                            className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          />
                        </div>
                        <div className="p-2">
                          <p className="truncate text-xs font-semibold text-forest-teal">
                            {asset.name}
                          </p>
                          <p className="text-[10px] text-ink-muted uppercase">
                            {asset.source === "uploaded"
                              ? "Uploaded"
                              : "Campus Asset"}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
