import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";

interface AdmissionCTAProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function AdmissionCTA({
  title = "Admissions Enquiry for LKG to 7th Standard",
  description = "Explore day scholar and residential hostel options for boys and girls at Vision Tree Residential School & College, Shikaripura.",
  primaryLabel = "Enquire for Admission",
  primaryHref = "/admissions#enquiry-form",
  secondaryLabel = "Contact School Office",
  secondaryHref = "/contact",
}: AdmissionCTAProps) {
  return (
    <section className="border-t border-academic-gold/25 bg-forest-teal py-14 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-academic-gold/35 bg-forest-teal-dark/55 p-8 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-academic-gold-light uppercase">
              Begin Your Child&apos;s Journey
            </p>
            <h2 className="font-heading mt-2 text-2xl font-bold text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-warm-ivory/90">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-academic-gold px-6 py-3 text-sm font-bold text-forest-teal-dark transition-colors hover:bg-academic-gold-light"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-warm-ivory/40 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-academic-gold hover:bg-white/10"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
