import Image from "next/image";
import { ImageIcon, UserRound } from "lucide-react";

export interface ImagePlaceholderProps {
  label: string;
  aspectRatio?: "hero" | "16/10" | "16/9" | "4/3" | "3/4" | "1/1";
  variant?: "campus" | "portrait" | "facility" | "gallery";
  note?: string;
  src?: string;
  alt?: string;
  className?: string;
}

const aspectClasses: Record<NonNullable<ImagePlaceholderProps["aspectRatio"]>, string> = {
  hero: "aspect-[16/10] sm:aspect-[16/9] lg:aspect-[5/4]",
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-square",
};

export function ImagePlaceholder({
  label,
  aspectRatio = "4/3",
  variant = "campus",
  note = "Reserved photograph space",
  src,
  alt,
  className = "",
}: ImagePlaceholderProps) {
  const ratioClass = aspectClasses[aspectRatio];

  if (src) {
    return (
      <div
        className={`relative overflow-hidden rounded-lg border border-academic-gold/30 bg-warm-ivory-soft ${ratioClass} ${className}`}
      >
        <Image
          src={src}
          alt={alt || label}
          fill
          unoptimized={src.startsWith("/api/")}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={
            variant === "portrait"
              ? "object-cover object-top"
              : "object-cover"
          }
        />
      </div>
    );
  }

  const Icon = variant === "portrait" ? UserRound : ImageIcon;

  return (
    <div
      role="img"
      aria-label={alt || label}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-academic-gold/55 bg-warm-ivory-deep/55 p-6 text-center transition-colors ${ratioClass} ${className}`}
    >
      <div className="pointer-events-none absolute inset-2 rounded border border-forest-teal/10" />
      <div className="relative z-10 flex max-w-xs flex-col items-center gap-2.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-forest-teal/15 bg-white/85 text-forest-teal/70">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-heading text-sm font-semibold text-forest-teal sm:text-base">
          {label}
        </p>
        <p className="text-xs tracking-wide text-ink-muted">
          {note}
        </p>
      </div>
    </div>
  );
}
