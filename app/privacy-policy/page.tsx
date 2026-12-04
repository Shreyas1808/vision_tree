import type { Metadata } from "next";
import { schoolInfo } from "@/data/school";
import { PageBanner } from "@/components/sections/PageBanner";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${schoolInfo.name}, Shikaripura, Karnataka.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Institutional Policies"
        title="Privacy Policy"
        description="How enquiry and visitor information is handled on the Vision Tree Residential School & College website."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-academic-gold/30 bg-white p-8 shadow-xs">
            <h2 className="font-heading text-2xl font-bold text-forest-teal">
              Information Collection &amp; Purpose
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {schoolInfo.name} collects parent, guardian, and student enquiry
              details solely through voluntary submission on the Admissions and
              Contact Us forms for the purpose of responding to academic,
              residential, or administrative queries.
            </p>

            <h2 className="font-heading mt-8 text-2xl font-bold text-forest-teal">
              Data Protection &amp; Institutional Review
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              [Official Privacy Policy Clauses — To be finalised by school
              management once the official website domain and enquiry email
              channels are activated.]
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
