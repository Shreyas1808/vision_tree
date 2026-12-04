import type { Metadata } from "next";
import { schoolInfo } from "@/data/school";
import { PageBanner } from "@/components/sections/PageBanner";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for using the ${schoolInfo.name} website.`,
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Institutional Policies"
        title="Terms and Conditions"
        description="General terms governing use of the Vision Tree Residential School & College website."
        breadcrumbLabel="Terms and Conditions"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-academic-gold/30 bg-white p-8 shadow-xs">
            <h2 className="font-heading text-2xl font-bold text-forest-teal">
              Website Usage
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              This website provides informational resources regarding{" "}
              {schoolInfo.name} ({schoolInfo.groupName}), Shikaripura,
              Karnataka – 577427, India. Submitting an online admission enquiry
              does not constitute confirmed admission, which remains subject to
              official school verification and documentation.
            </p>

            <h2 className="font-heading mt-8 text-2xl font-bold text-forest-teal">
              Updates &amp; Official Notice
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              [Official Terms and Conditions Clauses — To be reviewed and updated
              by school management prior to public domain launch.]
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
