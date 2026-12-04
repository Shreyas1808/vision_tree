import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageBannerProps) {
  return (
    <section className="relative border-b border-academic-gold/30 bg-forest-teal text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-warm-ivory/80 sm:text-sm">
          <Link href="/" className="transition-colors hover:text-academic-gold-light">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-academic-gold" aria-hidden="true" />
          <span className="font-semibold text-warm-ivory">{breadcrumbLabel}</span>
        </nav>

        {eyebrow && (
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-academic-gold-light uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>
        <div className="mt-4 h-0.5 w-16 bg-academic-gold" />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-warm-ivory/90 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
