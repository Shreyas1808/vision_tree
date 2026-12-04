import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bus,
  CheckCircle2,
  ExternalLink,
  Home,
  Mail,
  MapPin,
  Monitor,
  Phone,
  ShieldCheck,
  Sprout,
  Sun,
  Users,
} from "lucide-react";
import {
  schoolHighlights,
  schoolInfo,
  visionMissionValues,
  whyChoosePillars,
} from "@/data/school";
import { academicsMeta } from "@/data/academics";
import { campusFacilities, hostelFacilities } from "@/data/facilities";
import { activityAreas } from "@/data/events";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { AdmissionCTA } from "@/components/sections/AdmissionCTA";
import { FacilityCard } from "@/components/cards/FacilityCard";

const highlightIcons = {
  Sprout,
  BookOpen,
  Home,
  Monitor,
  Sun,
  Bus,
};

const pillarIcons = {
  BookOpen,
  ShieldCheck,
  Home,
  Sprout,
  Monitor,
  Users,
};

export default function HomePage() {
  return (
    <>
      {/* 2. Hero Section */}
      <section className="relative border-b border-academic-gold/30 bg-forest-teal text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-22">
          <div className="animate-gentle-fade lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.2em] text-academic-gold-light uppercase">
              {schoolInfo.groupName}
            </p>
            <h1 className="font-heading mt-3 text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {schoolInfo.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-warm-ivory/90 sm:text-lg">
              {schoolInfo.heroSupportingText}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-academic-gold-light">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{schoolInfo.locationShort}</span>
            </p>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-academic-gold px-6 py-3.5 text-sm font-bold text-forest-teal-dark transition-colors hover:bg-academic-gold-light"
              >
                Explore Our School
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/admissions#enquiry-form"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-warm-ivory/45 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-academic-gold hover:bg-white/10"
              >
                Enquire for Admission
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-academic-gold/40 bg-forest-teal-dark/50 p-3 shadow-md">
              <ImagePlaceholder
                label="School Campus Photograph Placeholder"
                aspectRatio="hero"
                variant="campus"
                note="Large reserved space for official Vision Tree campus photograph"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. School Introduction & Welcome to Vision Tree */}
      <section className="border-b border-warm-ivory-deep bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ImagePlaceholder
                label="Campus Entrance & Academic Block Placeholder"
                aspectRatio="4/3"
                variant="campus"
                note="Reserved photograph space for school campus"
              />
            </div>
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Welcome to Vision Tree"
                title="A Disciplined & Welcoming Educational Home"
              />
              <p className="mt-5 text-base leading-relaxed text-ink sm:text-lg">
                {visionMissionValues.storySections.aboutInstitution}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-4">
                  <p className="text-xs font-bold tracking-wider text-leaf-green-dark uppercase">
                    Classes Offered
                  </p>
                  <p className="font-heading mt-1 text-base font-bold text-forest-teal">
                    LKG, UKG &amp; 1st to 7th Standard
                  </p>
                </div>
                <div className="rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-4">
                  <p className="text-xs font-bold tracking-wider text-leaf-green-dark uppercase">
                    Residential &amp; Day Care
                  </p>
                  <p className="font-heading mt-1 text-base font-bold text-forest-teal">
                    Boys&apos; &amp; Girls&apos; Hostel Facilities
                  </p>
                </div>
              </div>
              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-forest-teal transition-colors hover:text-leaf-green-dark"
                >
                  Read About Our Institution &amp; Founders
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. About the Institution & School Highlights */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="School Highlights"
            title="Foundations for Academics, Care & Campus Life"
            subtitle="Everything at Vision Tree Residential School & College is structured around attentive early and primary learning, residential discipline, and essential campus facilities."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {schoolHighlights.map((item) => {
              const Icon = highlightIcons[item.iconName];
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col rounded-xl border border-academic-gold/30 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-academic-gold hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-forest-teal/10 text-forest-teal transition-colors group-hover:bg-forest-teal group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-academic-gold opacity-70 transition-transform group-hover:translate-x-1 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-4 text-xs font-bold tracking-wider text-leaf-green-dark uppercase">
                    {item.subtitle}
                  </p>
                  <h3 className="font-heading mt-1 text-xl font-bold text-forest-teal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Academic Programmes */}
      <section className="border-y border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academic Programmes"
            title="Kindergarten & Primary Education"
            subtitle={academicsMeta.introduction}
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <article className="flex flex-col justify-between rounded-xl border border-academic-gold/35 bg-warm-ivory-soft p-8">
              <div>
                <span className="inline-block rounded bg-leaf-green px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  Kindergarten Wing
                </span>
                <h3 className="font-heading mt-4 text-2xl font-bold text-forest-teal">
                  LKG &amp; UKG
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {academicsMeta.kindergartenOverview}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-tree-bark">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                    <span>Lower Kindergarten (LKG)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                    <span>Upper Kindergarten (UKG)</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 border-t border-warm-ivory-deep pt-5">
                <Link
                  href="/academics#kindergarten"
                  className="inline-flex items-center gap-2 text-sm font-bold text-forest-teal hover:text-leaf-green-dark"
                >
                  Explore Kindergarten Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-xl border border-academic-gold/35 bg-warm-ivory-soft p-8">
              <div>
                <span className="inline-block rounded bg-forest-teal px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  Primary Wing
                </span>
                <h3 className="font-heading mt-4 text-2xl font-bold text-forest-teal">
                  1st Standard to 7th Standard
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {academicsMeta.primaryOverview}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-tree-bark">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                    <span>Lower Primary: 1st to 4th Standard</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                    <span>Upper Primary: 5th to 7th Standard</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 border-t border-warm-ivory-deep pt-5">
                <Link
                  href="/academics#primary"
                  className="inline-flex items-center gap-2 text-sm font-bold text-forest-teal hover:text-leaf-green-dark"
                >
                  View Class-Wise Overview
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Why Choose Vision Tree? */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Institutional Ethos"
            title="Why Choose Vision Tree?"
            subtitle="Designed to give parents confidence in both daily classroom learning and structured residential care."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChoosePillars.map((pillar) => {
              const Icon = pillarIcons[pillar.iconName];
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-academic-gold/25 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-leaf-green/12 text-leaf-green-dark">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading mt-4 text-lg font-bold text-forest-teal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Residential Facilities Highlights */}
      <section className="border-y border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Residential Life"
            title="Dedicated Boys' & Girls' Hostel Facilities"
            subtitle="Separate residential wings providing structured daily routines, dining support, and attentive student supervision."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {hostelFacilities.map((hostel) => (
              <article
                key={hostel.id}
                className="overflow-hidden rounded-xl border border-academic-gold/35 bg-warm-ivory-soft p-6 sm:p-8"
              >
                <ImagePlaceholder
                  label={hostel.photoLabel}
                  aspectRatio="16/10"
                  variant="facility"
                />
                <p className="mt-5 text-xs font-bold tracking-wider text-leaf-green-dark uppercase">
                  {hostel.subtitle}
                </p>
                <h3 className="font-heading mt-1 text-2xl font-bold text-forest-teal">
                  {hostel.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {hostel.introduction}
                </p>
                <div className="mt-5">
                  <Link
                    href={`/facilities#${hostel.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-teal hover:text-leaf-green-dark"
                  >
                    View Hostel Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Campus Facilities */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Campus Infrastructure"
            title="Essential Facilities Supporting Everyday Learning"
            subtitle="Explore the confirmed campus facilities at Vision Tree Residential School & College."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {campusFacilities.map((facility) => (
              <FacilityCard
                key={facility.id}
                facility={facility}
                showLearnMore
              />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Activities and Student Development */}
      <section className="border-t border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="Student Development"
                title="Activities, Celebrations & Holistic Growth"
                subtitle="Beyond regular academics, students take part in cultural expression, campus celebrations, academic enrichment, and daily playground games."
              />
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activityAreas.map((area) => (
                  <div
                    key={area.id}
                    className="rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-4"
                  >
                    <h3 className="font-heading text-base font-bold text-forest-teal">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {area.subtitle}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/activities"
                  className="inline-flex items-center gap-2 rounded-md bg-leaf-green px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-leaf-green-dark"
                >
                  Explore Activities &amp; Events
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-md border border-forest-teal px-5 py-2.5 text-sm font-semibold text-forest-teal transition-colors hover:bg-forest-teal hover:text-white"
                >
                  View School Gallery
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImagePlaceholder
                label="School Events & Student Activities Photograph Placeholder"
                aspectRatio="4/3"
                variant="gallery"
                note="Reserved space for cultural & sports activities photography"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. Admission Enquiry Call-To-Action */}
      <AdmissionCTA />

      {/* 12. Contact Information Summary */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visit & Connect"
            title="Contact Information & Campus Location"
            subtitle="We welcome parents and families to connect with our campus in Shikaripura, Karnataka."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-academic-gold/30 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest-teal/10 text-forest-teal">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading mt-4 text-lg font-bold text-forest-teal">
                Campus Address
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {schoolInfo.name}
                <br />
                {schoolInfo.locationShort}
              </p>
              <a
                href={schoolInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-leaf-green-dark hover:text-forest-teal"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-xl border border-academic-gold/30 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest-teal/10 text-forest-teal">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading mt-4 text-lg font-bold text-forest-teal">
                Phone &amp; WhatsApp
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Phone: {schoolInfo.contact.phone}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                WhatsApp: {schoolInfo.contact.whatsapp}
              </p>
              <p className="mt-3 text-xs text-ink-muted">
                {schoolInfo.contact.workingHours}
              </p>
            </div>

            <div className="rounded-xl border border-academic-gold/30 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest-teal/10 text-forest-teal">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading mt-4 text-lg font-bold text-forest-teal">
                Official Email &amp; Enquiries
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                {schoolInfo.contact.email}
              </p>
              <div className="mt-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-teal hover:text-leaf-green-dark"
                >
                  Open Contact Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
