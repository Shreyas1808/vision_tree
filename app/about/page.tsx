import type { Metadata } from "next";
import { BookHeart, Compass, Shield, Sparkles } from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";
import { FounderProfileCard } from "@/components/cards/FounderProfileCard";
import { AdmissionCTA } from "@/components/sections/AdmissionCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vision Tree Residential School & College, part of Sangameshwara Group of Educational Institutions in Shikaripura, Karnataka — our story, founders, vision, mission, and core values.",
};

export default async function AboutPage() {
  const {
    school: schoolInfo,
    visionMissionValues,
    founders: foundersData,
    pagePhotos,
  } = await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow={schoolInfo.groupName}
        title="About Vision Tree Residential School & College"
        description="Rooted in discipline, warmth, and foundational academic excellence in Shikaripura, Karnataka."
        breadcrumbLabel="About Us"
      />

      {/* About Vision Tree & Our Story */}
      <section className="border-b border-warm-ivory-deep bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Institutional Overview"
              title="About Vision Tree"
            />
            <p className="mt-5 text-base leading-relaxed text-ink">
              {visionMissionValues.storySections.aboutInstitution}
            </p>

            <div className="mt-8 space-y-6">
              <div className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-6">
                <h3 className="font-heading text-xl font-bold text-forest-teal">
                  Our Story
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {visionMissionValues.storySections.ourStory}
                </p>
              </div>

              <div className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-xl font-bold text-forest-teal">
                    History of the Institution
                  </h3>
                  <span className="rounded bg-white px-3 py-1 text-xs font-semibold text-tree-bark ring-1 ring-academic-gold/40">
                    Established: {schoolInfo.establishedYear}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {visionMissionValues.storySections.history}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImagePlaceholder
              src={pagePhotos.aboutCampus || undefined}
              alt="Vision Tree Residential School & College campus in Shikaripura"
              label="Vision Tree Residential School & College Campus"
              aspectRatio="4/3"
              variant="campus"
            />
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Founders & Visionaries"
            title="Our Founders"
            subtitle="Guidance and stewardship under the Sangameshwara Group of Educational Institutions. All founder details below are clearly marked for official institutional input."
          />

          <div className="mt-12 space-y-10">
            {foundersData.map((founder, index) => (
              <FounderProfileCard
                key={founder.id}
                founder={founder}
                reverse={index % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="border-t border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Vision, Mission & Core Values"
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-academic-gold/40 bg-forest-teal p-8 text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-academic-gold-light">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading mt-4 text-2xl font-bold text-white">
                Our Vision
              </h3>
              <div className="mt-2 h-0.5 w-12 bg-academic-gold" />
              <p className="mt-4 text-sm leading-relaxed text-warm-ivory/90 sm:text-base">
                {visionMissionValues.vision}
              </p>
            </div>

            <div className="rounded-xl border border-academic-gold/40 bg-warm-ivory-soft p-8 text-ink">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-leaf-green/15 text-leaf-green-dark">
                <BookHeart className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading mt-4 text-2xl font-bold text-forest-teal">
                Our Mission
              </h3>
              <div className="mt-2 h-0.5 w-12 bg-academic-gold" />
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {visionMissionValues.mission}
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="font-heading text-center text-2xl font-bold text-forest-teal">
              Core Values
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {visionMissionValues.coreValues.map((value, idx) => {
                const Icon = idx % 2 === 0 ? Shield : Sparkles;
                return (
                  <div
                    key={value.title}
                    className="rounded-xl border border-academic-gold/30 bg-warm-ivory-soft p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest-teal text-academic-gold-light">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h4 className="font-heading mt-4 text-lg font-bold text-forest-teal">
                      {value.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
