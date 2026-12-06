import type { Metadata } from "next";
import { BookOpen, CheckCircle2, GraduationCap, Monitor } from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";
import { AdmissionCTA } from "@/components/sections/AdmissionCTA";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore Kindergarten (LKG and UKG) and Primary Education (1st Standard to 7th Standard) at Vision Tree Residential School & College, Shikaripura.",
};

export default async function AcademicsPage() {
  const { academicsMeta, classes: classList, pagePhotos } =
    await getSiteContent();
  const kindergartenClasses = classList.filter((c) => c.stage === "Kindergarten");

  return (
    <>
      <PageBanner
        eyebrow="Academic Structure"
        title="Academics (LKG to 7th Standard)"
        description="Building strong foundational literacy, numeracy, discipline, and curiosity across Kindergarten and Primary classes."
        breadcrumbLabel="Academics"
      />

      {/* 1. Academic Introduction */}
      <section className="border-b border-warm-ivory-deep bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Academic Introduction"
                title="Structured Learning from Early Years to Upper Primary"
              />
              <p className="mt-5 text-base leading-relaxed text-ink">
                {academicsMeta.introduction}
              </p>
              <div className="mt-6 rounded-lg border border-academic-gold/40 bg-warm-ivory-soft p-4 text-sm text-tree-bark">
                <span className="font-bold">Board &amp; Curriculum Note: </span>
                <span>{academicsMeta.affiliationNote}</span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <ImagePlaceholder
                src={pagePhotos.academicsIntro || undefined}
                alt="Students learning in a classroom at Vision Tree Residential School & College"
                label="Classroom Learning at Vision Tree"
                aspectRatio="4/3"
                variant="campus"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Kindergarten & Primary Education */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <article
              id="kindergarten"
              className="rounded-xl border border-academic-gold/35 bg-white p-8 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-leaf-green/15 text-leaf-green-dark">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-leaf-green-dark uppercase">
                    Early Childhood
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-forest-teal">
                    Kindergarten Education (LKG &amp; UKG)
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {academicsMeta.kindergartenOverview}
              </p>
              <div className="mt-6 space-y-4">
                {kindergartenClasses.map((cls) => (
                  <div
                    key={cls.id}
                    className="rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-4"
                  >
                    <h3 className="font-heading text-lg font-bold text-forest-teal">
                      {cls.grade}
                    </h3>
                    <p className="mt-1 text-sm text-ink">{cls.learningGoals}</p>
                    <p className="mt-2 text-xs text-ink-muted">
                      <span className="font-semibold text-tree-bark">Subjects &amp; Focus: </span>
                      {cls.subjectsPlaceholder}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <article
              id="primary"
              className="rounded-xl border border-academic-gold/35 bg-white p-8 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-forest-teal/10 text-forest-teal">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-leaf-green-dark uppercase">
                    Classes 1 to 7
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-forest-teal">
                    Primary Education (1st to 7th Standard)
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {academicsMeta.primaryOverview}
              </p>
              <div className="mt-6 rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-5">
                <h3 className="font-heading text-base font-bold text-forest-teal">
                  Primary Stage Progression
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                    <span>
                      <strong className="text-forest-teal">1st to 4th Standard:</strong>{" "}
                      Foundational reading, writing, core mathematics, environmental studies, and computer awareness.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                    <span>
                      <strong className="text-forest-teal">5th to 7th Standard:</strong>{" "}
                      Structured subject mastery, analytical skills, disciplined revision, and practical computer lab exposure.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <ImagePlaceholder
                  src={pagePhotos.academicsPrimary || undefined}
                  alt="Primary classroom at Vision Tree Residential School & College"
                  label="Primary Classroom Space Placeholder"
                  aspectRatio="16/10"
                  variant="campus"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Class-wise Overview */}
      <section className="border-y border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Grade Directory"
            title="Class-Wise Overview (LKG to 7th Standard)"
            subtitle="Subject lists and age guidelines remain editable to match verified institutional circulars."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {classList.map((cls) => (
              <article
                key={cls.id}
                className="flex flex-col rounded-xl border border-academic-gold/30 bg-warm-ivory-soft p-6"
              >
                <span
                  className={`inline-block self-start rounded px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase ${
                    cls.stage === "Kindergarten"
                      ? "bg-leaf-green text-white"
                      : "bg-forest-teal text-white"
                  }`}
                >
                  {cls.stage}
                </span>
                <h3 className="font-heading mt-3 text-xl font-bold text-forest-teal">
                  {cls.grade}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {cls.learningGoals}
                </p>
                <div className="mt-4 space-y-2 border-t border-warm-ivory-deep pt-3 text-xs text-ink-muted">
                  <p>
                    <strong className="text-tree-bark">Subjects: </strong>
                    {cls.subjectsPlaceholder}
                  </p>
                  <p>
                    <strong className="text-tree-bark">Note: </strong>
                    {cls.ageOrFocusPlaceholder}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5, 6 & 7. Teaching Methodology, Learning Environment & Academic Activities */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pedagogy & Environment"
            title="Teaching & Learning Approach"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {academicsMeta.teachingMethodology.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-academic-gold/30 bg-white p-6"
              >
                <h3 className="font-heading text-lg font-bold text-forest-teal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-academic-gold/30 bg-white p-8">
              <h3 className="font-heading text-2xl font-bold text-forest-teal">
                Learning Environment
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {academicsMeta.learningEnvironment}
              </p>
              <div className="mt-6">
                <ImagePlaceholder
                  src={pagePhotos.academicsComputerLab || undefined}
                  alt="Computer laboratory and study environment at Vision Tree"
                  label="Computer Laboratory & Study Environment Placeholder"
                  aspectRatio="16/10"
                  variant="facility"
                />
              </div>
            </div>

            <div className="rounded-xl border border-academic-gold/30 bg-white p-8">
              <div className="flex items-center gap-3">
                <Monitor className="h-6 w-6 text-leaf-green-dark" aria-hidden="true" />
                <h3 className="font-heading text-2xl font-bold text-forest-teal">
                  Academic Activities
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Classroom teaching is reinforced through structured academic exercises
                and practical sessions:
              </p>
              <ul className="mt-5 space-y-3">
                {academicsMeta.academicActivities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-2.5 rounded-lg bg-warm-ivory-soft p-3 text-sm text-ink"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                      aria-hidden="true"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
