import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";
import { TeamProfileCard } from "@/components/cards/TeamProfileCard";
import { AdmissionCTA } from "@/components/sections/AdmissionCTA";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the Principal, Teaching Faculty, and Management Team of Vision Tree Residential School & College, Shikaripura.",
};

export default async function TeamPage() {
  const {
    school: schoolInfo,
    principal: principalProfile,
    teachingFaculty,
    managementTeam,
  } = await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow={schoolInfo.groupName}
        title="Our Team & Leadership"
        description="Dedicated educators, residential mentors, and campus leaders guiding students with care and discipline."
        breadcrumbLabel="Our Team"
      />

      {/* 1, 2 & 3. Our Leadership — Principal's Profile & Message */}
      <section className="border-b border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Leadership"
            title="Principal's Desk"
            subtitle="All leadership and faculty profiles below use clearly marked placeholders ready to be populated with verified staff records."
          />

          <article className="mt-12 overflow-hidden rounded-xl border border-academic-gold/40 bg-warm-ivory-soft p-6 shadow-xs sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <ImagePlaceholder
                  label={principalProfile.photoLabel}
                  aspectRatio="3/4"
                  variant="portrait"
                  src={principalProfile.photoSrc}
                  alt={principalProfile.name}
                  note="Reserved portrait space for the Principal"
                />
              </div>

              <div className="lg:col-span-8">
                <span className="inline-block rounded bg-forest-teal px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  Campus Principal
                </span>
                <h3 className="font-heading mt-3 text-2xl font-bold text-forest-teal sm:text-3xl">
                  {principalProfile.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-tree-bark">
                  {principalProfile.designation}
                </p>

                <dl className="mt-4 grid grid-cols-1 gap-3 rounded-lg border border-warm-ivory-deep bg-white p-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-tree-bark">Qualification</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      {principalProfile.qualification}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-tree-bark">Responsibility</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      {principalProfile.responsibility}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <h4 className="font-heading text-base font-bold text-forest-teal">
                    Profile &amp; Background
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {principalProfile.biography}
                  </p>
                </div>

                <blockquote className="mt-6 rounded-lg border-l-4 border-academic-gold bg-white p-5">
                  <div className="flex items-start gap-3">
                    <Quote
                      className="mt-0.5 h-5 w-5 shrink-0 text-academic-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-xs font-bold tracking-wider text-tree-bark uppercase">
                        Principal&apos;s Message
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink sm:text-base">
                        {principalProfile.message}
                      </p>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Teaching Faculty */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Educators"
            title="Teaching Faculty"
            subtitle="Reusable faculty profile slots supporting Kindergarten, Primary, Computer Laboratory, and Physical Education educators."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teachingFaculty.map((member) => (
              <TeamProfileCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Management Team */}
      <section className="border-t border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Administration & Residential Care"
            title="Management & Support Team"
            subtitle="Editable profiles for administrative and residential supervision personnel."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {managementTeam.map((member) => (
              <TeamProfileCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
