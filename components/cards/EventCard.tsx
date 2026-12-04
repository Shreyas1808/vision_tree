import { Calendar } from "lucide-react";
import { SchoolEventCard } from "@/data/events";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";

interface EventCardProps {
  event: SchoolEventCard;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-academic-gold/30 bg-white shadow-xs transition-shadow hover:shadow-md">
      <div className="p-4 pb-0">
        <ImagePlaceholder
          label={event.photoLabel}
          aspectRatio="4/3"
          variant="gallery"
          src={event.photoSrc}
          alt={event.title}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded bg-leaf-green/12 px-2.5 py-1 text-xs font-bold text-leaf-green-dark">
            {event.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
            <Calendar className="h-3.5 w-3.5 text-academic-gold" aria-hidden="true" />
            {event.datePlaceholder}
          </span>
        </div>
        <h3 className="font-heading mt-3 text-xl font-bold text-forest-teal">
          {event.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
          {event.summary}
        </p>
      </div>
    </article>
  );
}
