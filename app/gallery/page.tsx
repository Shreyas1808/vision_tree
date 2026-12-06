import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { AdmissionCTA } from "@/components/sections/AdmissionCTA";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse campus gallery photographs for Campus, Classrooms, Smart Class, Computer Laboratory, Playground, School Events, Student Activities, Dining Hall, and Drinking Water.",
};

export default async function GalleryPage() {
  const { gallery } = await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow="Campus Visual Archive"
        title="School Gallery"
        description="Structured photograph spaces across our campus, classrooms, hostels, and student life — ready for official school photography."
        breadcrumbLabel="Gallery"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Campus Moments"
            title="Campus & Student Life Gallery"
            subtitle="Select Preview on any frame to view the full-size lightbox presentation."
          />

          <div className="mt-10">
            <GalleryGrid items={gallery} />
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
