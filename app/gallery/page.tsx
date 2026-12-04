import type { Metadata } from "next";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { AdmissionCTA } from "@/components/sections/AdmissionCTA";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse reserved campus gallery spaces for Campus, Classrooms, Hostel, Computer Laboratory, Playground, School Events, Student Activities, and Dining Hall.",
};

export default function GalleryPage() {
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
            eyebrow="Browse by Category"
            title="Campus & Student Life Gallery"
            subtitle="Filter by campus area below or select Preview on any frame to view the full-size lightbox presentation."
          />

          <div className="mt-10">
            <GalleryGrid />
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
