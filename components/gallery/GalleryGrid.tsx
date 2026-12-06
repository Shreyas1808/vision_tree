"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryItems as defaultGalleryItems, type GalleryItem } from "@/data/gallery";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";

interface GalleryGridProps {
  items?: GalleryItem[];
}

export function GalleryGrid({ items = defaultGalleryItems }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, items.length]);

  return (
    <div>
      {/* Gallery Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-academic-gold/30 bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <div className="relative p-3 pb-0">
              <ImagePlaceholder
                label={item.title}
                aspectRatio={item.aspectRatio}
                variant="gallery"
                src={item.src}
                alt={item.altPlaceholder}
                note={`${item.category} — Reserved photo slot`}
              />
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open ${item.title} preview`}
                className="absolute bottom-3 right-6 inline-flex items-center gap-1.5 rounded-md border border-academic-gold/40 bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-forest-teal shadow-xs transition-colors hover:bg-forest-teal hover:text-white"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview</span>
              </button>
            </div>
            <div className="p-5">
              <span className="inline-block rounded bg-leaf-green/12 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-leaf-green-dark uppercase">
                {item.category}
              </span>
              <h3 className="font-heading mt-2 text-lg font-bold text-forest-teal">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {item.caption}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Future-Ready Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-teal-dark/85 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-academic-gold/50 bg-white p-5 shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider text-leaf-green-dark uppercase">
                  {activeItem.category}
                </span>
                <h3 className="font-heading text-xl font-bold text-forest-teal">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-warm-ivory-deep text-forest-teal hover:bg-warm-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ImagePlaceholder
              label={activeItem.title}
              aspectRatio="16/10"
              variant="gallery"
              src={activeItem.src}
              alt={activeItem.altPlaceholder}
              note={
                activeItem.src
                  ? ""
                  : "Future-ready lightbox container — Official photograph will display here once uploaded"
              }
            />

            <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-ink-muted">{activeItem.caption}</p>
              {items.length > 1 && (
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + items.length) % items.length
                      )
                    }
                    aria-label="Previous item"
                    className="inline-flex items-center gap-1 rounded-md border border-academic-gold/40 px-3 py-1.5 text-xs font-semibold text-forest-teal hover:bg-warm-ivory"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % items.length
                      )
                    }
                    aria-label="Next item"
                    className="inline-flex items-center gap-1 rounded-md border border-academic-gold/40 px-3 py-1.5 text-xs font-semibold text-forest-teal hover:bg-warm-ivory"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
