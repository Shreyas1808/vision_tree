import { Quote } from "lucide-react";
import { FounderProfile } from "@/data/founders";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";

interface FounderProfileCardProps {
  founder: FounderProfile;
  reverse?: boolean;
}

export function FounderProfileCard({
  founder,
  reverse = false,
}: FounderProfileCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-academic-gold/35 bg-white shadow-xs">
      <div
        className={`grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:p-10 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="lg:col-span-5">
          <ImagePlaceholder
            label={founder.photoLabel}
            aspectRatio="3/4"
            variant="portrait"
            src={founder.photoSrc}
            alt={founder.name}
            note="Official Founder Portrait Placeholder"
          />
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-bold tracking-[0.16em] text-leaf-green-dark uppercase">
            Institutional Leadership
          </p>
          <h3 className="font-heading mt-1 text-2xl font-bold text-forest-teal sm:text-3xl">
            {founder.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-tree-bark">
            {founder.designation}
          </p>
          <p className="mt-2 inline-block self-start rounded bg-warm-ivory px-3 py-1 text-xs font-semibold text-forest-teal">
            Qualifications: {founder.qualifications}
          </p>

          <div className="mt-5 border-t border-warm-ivory-deep pt-5">
            <h4 className="font-heading text-sm font-bold tracking-wide text-forest-teal uppercase">
              Background
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
              {founder.background}
            </p>
          </div>

          <blockquote className="mt-6 rounded-lg border-l-4 border-academic-gold bg-warm-ivory-soft p-5">
            <div className="flex items-start gap-3">
              <Quote
                className="mt-0.5 h-5 w-5 shrink-0 text-academic-gold"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold tracking-wider text-tree-bark uppercase">
                  Founder&apos;s Message
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink sm:text-base">
                  {founder.message}
                </p>
              </div>
            </div>
          </blockquote>
        </div>
      </div>
    </article>
  );
}
