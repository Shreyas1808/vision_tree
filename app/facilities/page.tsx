import type { Metadata } from "next";
import { Clock, Home, ShieldCheck } from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";
import { FacilityCard } from "@/components/cards/FacilityCard";
import { AdmissionCTA } from "@/components/sections/AdmissionCTA";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore Boys' Hostel, Girls' Hostel, Computer Laboratory, Dining Hall, Transportation, and Playground at Vision Tree Residential School & College.",
};

export default async function FacilitiesPage() {
  const { facilities: campusFacilities, hostels: hostelFacilities } =
    await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow="Residential & Campus Infrastructure"
        title="Residential & Campus Facilities"
        description="Safe, disciplined, and supportive residential hostels and essential campus facilities designed for student well-being."
        breadcrumbLabel="Facilities"
      />

      {/* A. Dedicated Residential Life Section */}
      <section
        id="hostels"
        className="border-b border-warm-ivory-deep bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Residential Life"
            title="Boys' & Girls' Hostel Facilities"
            subtitle="Vision Tree Residential School & College offers separate residential wings for boys and girls, focusing on disciplined routines, hygienic dining, and attentive supervision."
          />

          <div className="mt-12 space-y-12">
            {hostelFacilities.map((hostel, index) => (
              <article
                key={hostel.id}
                id={hostel.id}
                className="overflow-hidden rounded-xl border border-academic-gold/40 bg-warm-ivory-soft p-6 shadow-xs sm:p-8 lg:p-10"
              >
                <div
                  className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="lg:col-span-5">
                    <ImagePlaceholder
                      src={hostel.photoSrc || undefined}
                      alt={hostel.title}
                      label={hostel.photoLabel}
                      aspectRatio="4/3"
                      variant="facility"
                      note={`Reserved space for ${hostel.title} photograph`}
                    />
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-xs font-bold tracking-[0.16em] text-leaf-green-dark uppercase">
                      {hostel.subtitle}
                    </p>
                    <h3 className="font-heading mt-1 text-2xl font-bold text-forest-teal sm:text-3xl">
                      {hostel.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                      {hostel.introduction}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4">
                      <div className="rounded-lg border border-warm-ivory-deep bg-white p-4">
                        <div className="flex items-center gap-2 text-forest-teal">
                          <Home className="h-4 w-4 text-academic-gold" aria-hidden="true" />
                          <h4 className="font-heading text-base font-bold">
                            Accommodation Information
                          </h4>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {hostel.accommodationPlaceholder}
                        </p>
                      </div>

                      <div className="rounded-lg border border-warm-ivory-deep bg-white p-4">
                        <div className="flex items-center gap-2 text-forest-teal">
                          <Clock className="h-4 w-4 text-academic-gold" aria-hidden="true" />
                          <h4 className="font-heading text-base font-bold">
                            Daily Routine
                          </h4>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {hostel.dailyRoutinePlaceholder}
                        </p>
                      </div>

                      <div className="rounded-lg border border-warm-ivory-deep bg-white p-4">
                        <div className="flex items-center gap-2 text-forest-teal">
                          <ShieldCheck className="h-4 w-4 text-academic-gold" aria-hidden="true" />
                          <h4 className="font-heading text-base font-bold">
                            Student Supervision
                          </h4>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {hostel.supervisionPlaceholder}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* B. Confirmed Campus Facilities */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Campus Amenities"
            title="Confirmed Campus Facilities"
            subtitle="Every facility presented here reflects verified infrastructure supporting daily student life and safety."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {campusFacilities.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
