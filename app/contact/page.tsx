import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { PageBanner } from "@/components/sections/PageBanner";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Vision Tree Residential School & College in Shikaripura, Karnataka – 577427, India. View address, map directions, and send a message.",
};

export default async function ContactPage() {
  const { school: schoolInfo } = await getSiteContent();
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    schoolInfo.googleMapsEmbedQuery
  )}&output=embed`;

  return (
    <>
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Reach Vision Tree Residential School & College in Shikaripura, Karnataka for campus visits, admissions guidance, and general enquiries."
        breadcrumbLabel="Contact Us"
      />

      {/* 1. Contact Introduction & Official Details */}
      <section className="border-b border-warm-ivory-deep bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Campus Office"
            title="School Address & Contact Details"
            subtitle="Confirmed campus location in Shikaripura, Karnataka. Official phone, WhatsApp, email, and working hours placeholders will be updated once verified."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* School Address */}
            <div className="rounded-xl border border-academic-gold/35 bg-warm-ivory-soft p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest-teal text-academic-gold-light">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading mt-4 text-xl font-bold text-forest-teal">
                School Address
              </h2>
              <address className="mt-2 space-y-1 text-sm not-italic leading-relaxed text-ink-muted">
                {schoolInfo.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
            </div>

            {/* Phone & WhatsApp Placeholders */}
            <div className="rounded-xl border border-academic-gold/35 bg-warm-ivory-soft p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest-teal text-academic-gold-light">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading mt-4 text-xl font-bold text-forest-teal">
                Phone &amp; WhatsApp
              </h2>
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-tree-bark">Official Phone</dt>
                  <dd className="text-ink-muted">{schoolInfo.contact.phone}</dd>
                </div>
                <div className="flex items-start gap-2">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-tree-bark">
                      Official WhatsApp
                    </dt>
                    <dd className="text-ink-muted">
                      {schoolInfo.contact.whatsapp}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Email & Working Hours Placeholders */}
            <div className="rounded-xl border border-academic-gold/35 bg-warm-ivory-soft p-6 sm:col-span-2 lg:col-span-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest-teal text-academic-gold-light">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading mt-4 text-xl font-bold text-forest-teal">
                Email &amp; Working Hours
              </h2>
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-tree-bark">Official Email</dt>
                  <dd className="text-ink-muted">{schoolInfo.contact.email}</dd>
                </div>
                <div className="flex items-start gap-2">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-tree-bark">
                      Working Hours
                    </dt>
                    <dd className="text-ink-muted">
                      {schoolInfo.contact.workingHours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Location & Contact Enquiry Form */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Map & Directions CTA */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-academic-gold/35 bg-white shadow-xs">
                <div className="border-b border-warm-ivory-deep p-6">
                  <h2 className="font-heading text-2xl font-bold text-forest-teal">
                    Campus Location Map
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    {schoolInfo.locationShort}
                  </p>
                </div>

                <div className="aspect-[4/3] w-full bg-warm-ivory-soft">
                  <iframe
                    title="Vision Tree Residential School & College Location — Shikaripura, Karnataka"
                    src={mapEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs leading-relaxed text-ink-muted">
                    Use the official Google Maps pin supplied for the school to
                    navigate directly to the campus.
                  </p>
                  <a
                    href={schoolInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-leaf-green px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-leaf-green-dark"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Open Directions in Google Maps
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
