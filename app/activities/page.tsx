import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";
import { EventCard } from "@/components/cards/EventCard";
import { AdmissionCTA } from "@/components/sections/AdmissionCTA";

export const metadata: Metadata = {
  title: "Activities & Events",
  description:
    "Cultural activities, school celebrations, academic enrichment, and outdoor playground activities at Vision Tree Residential School & College, Shikaripura.",
};

export default async function ActivitiesPage() {
  const {
    activityAreas,
    events: editableEventCards,
    pagePhotos,
  } = await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow="Co-Curricular Life"
        title="Activities & Events"
        description="Supporting confident expression, teamwork, cultural appreciation, and active outdoor play alongside classroom learning."
        breadcrumbLabel="Activities & Events"
      />

      {/* 1. Introduction to Student Activities */}
      <section className="border-b border-warm-ivory-deep bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Holistic Student Growth"
                title="Balanced Co-Curricular & Campus Engagement"
              />
              <p className="mt-5 text-base leading-relaxed text-ink">
                Education at Vision Tree Residential School &amp; College extends
                beyond textbooks. Through structured cultural sessions, national
                day observances, academic activities, and daily time on the
                playground, students build confidence, discipline, and
                collaboration.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                All activity schedules and event records below are structured for
                easy updates by the school office as campus programmes take place
                during each academic year.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ImagePlaceholder
                src={pagePhotos.activitiesOverview || undefined}
                alt="Student activities at Vision Tree Residential School & College"
                label="Student Activities Overview Placeholder"
                aspectRatio="4/3"
                variant="gallery"
                note="Reserved space for student activity photograph"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2, 3, 4 & 5. Cultural, School Celebrations, Academic Activities, Sports & Outdoor */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pillars of Activity"
            title="Student Development Programmes"
          />

          <div className="mt-12 space-y-10">
            {activityAreas.map((area, index) => (
              <article
                key={area.id}
                id={area.id}
                className="overflow-hidden rounded-xl border border-academic-gold/35 bg-white p-6 shadow-xs sm:p-8"
              >
                <div
                  className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="lg:col-span-5">
                    <ImagePlaceholder
                      src={area.photoSrc || undefined}
                      alt={area.title}
                      label={area.photoLabel}
                      aspectRatio="4/3"
                      variant="gallery"
                    />
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-xs font-bold tracking-[0.16em] text-leaf-green-dark uppercase">
                      {area.subtitle}
                    </p>
                    <h3 className="font-heading mt-1 text-2xl font-bold text-forest-teal">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                      {area.description}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {area.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-ink-muted"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Events and Celebrations (Reusable Editable Cards) */}
      <section className="border-y border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Campus Calendar & Highlights"
            title="Events & Celebrations"
            subtitle="Reusable event cards prepared for verified school announcements, dates, and official event photographs."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {editableEventCards.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Event Gallery Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Event Gallery"
              title="Reserved Event Photograph Spaces"
              subtitle="Photographs from upcoming celebrations and school assemblies will be featured here."
            />
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-forest-teal hover:text-leaf-green-dark"
            >
              Visit Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ImagePlaceholder
              src={pagePhotos.activitiesEvent1 || undefined}
              alt="School event gallery 1"
              label="Event Gallery Placeholder 1"
              aspectRatio="4/3"
              variant="gallery"
            />
            <ImagePlaceholder
              src={pagePhotos.activitiesEvent2 || undefined}
              alt="School event gallery 2"
              label="Event Gallery Placeholder 2"
              aspectRatio="4/3"
              variant="gallery"
            />
            <ImagePlaceholder
              src={pagePhotos.activitiesEvent3 || undefined}
              alt="School event gallery 3"
              label="Event Gallery Placeholder 3"
              aspectRatio="4/3"
              variant="gallery"
            />
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
