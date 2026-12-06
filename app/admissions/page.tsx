import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  HelpCircle,
  IndianRupee,
} from "lucide-react";
import { admissionClassOptions } from "@/data/academics";
import { getSiteContent } from "@/lib/cms";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { AdmissionEnquiryForm } from "@/components/forms/AdmissionEnquiryForm";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admission information and online enquiry form for LKG, UKG, and 1st to 7th Standard (Day Scholar & Residential Hostel) at Vision Tree Residential School & College.",
};

export default async function AdmissionsPage() {
  const { admissions: admissionsInfo, school: schoolInfo } =
    await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow="Join Vision Tree"
        title="Admissions"
        description="Welcoming enquiries for Kindergarten (LKG & UKG) and Primary classes (1st to 7th Standard) for both residential and day scholar students."
        breadcrumbLabel="Admissions"
      />

      {/* 1 & 2. Admissions Introduction & Classes Available */}
      <section className="border-b border-warm-ivory-deep bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="Admissions Open for Enquiry"
                title="Welcoming Young Learners"
              />
              <p className="mt-5 text-base leading-relaxed text-ink">
                {admissionsInfo.introduction}
              </p>
              <div className="mt-6 rounded-lg border border-academic-gold/40 bg-warm-ivory-soft p-5">
                <p className="text-xs font-bold tracking-wider text-leaf-green-dark uppercase">
                  Boarding Options
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  Families may apply for <strong className="text-forest-teal">Day Scholar</strong>{" "}
                  enrolment (with optional school transportation) or{" "}
                  <strong className="text-forest-teal">Residential Hostel</strong>{" "}
                  accommodation in our separate Boys&apos; and Girls&apos; Hostels.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-academic-gold/35 bg-warm-ivory-soft p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-forest-teal">
                  Classes Available
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Admissions enquiries are currently accepted for the following classes:
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {admissionClassOptions.map((cls) => (
                    <div
                      key={cls}
                      className="flex items-center gap-2 rounded-md border border-warm-ivory-deep bg-white px-3 py-2.5 text-sm font-semibold text-forest-teal"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-leaf-green"
                        aria-hidden="true"
                      />
                      <span>{cls}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Admission Process */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Step-by-Step"
            title="Admission Process"
            subtitle="A clear, transparent process designed to help families explore our campus and complete enrolment comfortably."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {admissionsInfo.processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-academic-gold/30 bg-white p-6 shadow-xs"
              >
                <span className="font-heading text-3xl font-bold text-academic-gold">
                  {item.step}
                </span>
                <h3 className="font-heading mt-3 text-lg font-bold text-forest-teal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4, 5 & 6. Eligibility, Required Documents & Fee Information Placeholders */}
      <section className="border-y border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <article className="rounded-xl border border-academic-gold/30 bg-warm-ivory-soft p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest-teal">
                <ClipboardList className="h-5 w-5 text-leaf-green-dark" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold">
                  Eligibility Information
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                {admissionsInfo.eligibilityPlaceholder.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-academic-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-xl border border-academic-gold/30 bg-warm-ivory-soft p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest-teal">
                <FileText className="h-5 w-5 text-leaf-green-dark" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold">
                  Required Documents
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                {admissionsInfo.requiredDocumentsPlaceholder.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-academic-gold" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-xl border border-academic-gold/30 bg-warm-ivory-soft p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest-teal">
                <IndianRupee className="h-5 w-5 text-leaf-green-dark" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold">
                  Fee Information
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {admissionsInfo.feeInfoPlaceholder}
              </p>
              <div className="mt-5 rounded-md border border-warm-ivory-deep bg-white p-3.5 text-xs text-tree-bark">
                Official Phone: {schoolInfo.contact.phone}
                <br />
                Official Email: {schoolInfo.contact.email}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Admission Enquiry Form */}
      <section id="enquiry-form" className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Enquire Online"
            title="Submit an Admission Enquiry"
            subtitle="Share your child's details below. Our form validates all fields and connects to the school's enquiry endpoint once configured."
          />
          <div className="mt-10">
            <AdmissionEnquiryForm />
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section className="border-t border-warm-ivory-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Parent Guidance"
            title="Frequently Asked Questions"
          />

          <div className="mt-10 space-y-4">
            {admissionsInfo.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-academic-gold/30 bg-warm-ivory-soft p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-forest-teal sm:text-lg">
                  <span className="flex items-center gap-2.5">
                    <HelpCircle
                      className="h-5 w-5 shrink-0 text-academic-gold"
                      aria-hidden="true"
                    />
                    {faq.question}
                  </span>
                  <span className="text-sm font-sans text-leaf-green-dark transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-warm-ivory-deep pt-3 text-sm leading-relaxed text-ink-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact CTA */}
      <section className="border-t border-academic-gold/25 bg-forest-teal py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Would You Like to Visit Our Campus in Shikaripura?
            </h2>
            <p className="mt-2 text-sm text-warm-ivory/90 sm:text-base">
              View our campus directions, Google Maps location, and office details on
              the Contact Us page.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-academic-gold px-6 py-3 text-sm font-bold text-forest-teal-dark transition-colors hover:bg-academic-gold-light"
          >
            Go to Contact Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
