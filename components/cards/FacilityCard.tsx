import Link from "next/link";
import { ArrowRight, Bus, Camera, Monitor, Sun, Utensils } from "lucide-react";
import { CampusFacility } from "@/data/facilities";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";

const iconMap = {
  Monitor,
  Sun,
  Bus,
  Camera,
  Utensils,
};

interface FacilityCardProps {
  facility: CampusFacility;
  showLearnMore?: boolean;
}

export function FacilityCard({
  facility,
  showLearnMore = false,
}: FacilityCardProps) {
  const Icon = iconMap[facility.iconName];

  return (
    <article
      id={facility.id}
      className="flex flex-col overflow-hidden rounded-xl border border-academic-gold/30 bg-white shadow-xs transition-shadow hover:shadow-md"
    >
      <div className="p-4 pb-0">
        <ImagePlaceholder
          src={facility.photoSrc}
          alt={`${facility.title} at Vision Tree Residential School & College`}
          label={facility.photoLabel}
          aspectRatio="4/3"
          variant="facility"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-leaf-green/12 text-leaf-green-dark">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="font-heading text-xl font-bold text-forest-teal">
            {facility.title}
          </h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {facility.shortDescription}
        </p>
        <ul className="mt-4 space-y-1.5 border-t border-warm-ivory-deep pt-4 text-xs text-tree-bark">
          {facility.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-academic-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {facility.detailedDescription && (
          <p className="mt-4 rounded-md bg-warm-ivory-soft p-3 text-xs leading-relaxed text-ink-muted">
            {facility.detailedDescription}
          </p>
        )}
        {showLearnMore && (
          <div className="mt-5 pt-2">
            <Link
              href={`/facilities#${facility.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-leaf-green-dark transition-colors hover:text-forest-teal"
            >
              Learn More
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
