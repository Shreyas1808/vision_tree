import Link from "next/link";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { schoolInfo as defaultSchoolInfo } from "@/data/school";
import type { SiteContent } from "@/lib/cms";
import { SchoolLogo } from "@/components/layout/SchoolLogo";

interface FooterProps {
  logoPath: string | null;
  school?: SiteContent["school"];
}

export function Footer({ logoPath, school = defaultSchoolInfo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-academic-gold/50 bg-forest-teal-dark text-warm-ivory">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo, school name, short introduction */}
          <div>
            <div className="flex items-center gap-3">
              <SchoolLogo logoPath={logoPath} size="md" variant="on-dark" />
              <div>
                <h2 className="font-heading text-lg font-bold text-white">
                  {school.name}
                </h2>
                <p className="text-xs text-academic-gold-light">
                  {school.groupName}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-warm-ivory/80">
              A disciplined, welcoming residential and day school in Shikaripura,
              Karnataka, nurturing Kindergarten (LKG &amp; UKG) and Primary
              (1st to 7th Standard) learners.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-base font-bold text-white">
              Quick Links
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-academic-gold" />
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/activities" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Activities &amp; Events
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Academics, Facilities, Hostel, Admissions */}
          <div>
            <h3 className="font-heading text-base font-bold text-white">
              Campus &amp; Programmes
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-academic-gold" />
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/academics" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Academics (LKG – 7th Std)
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Campus Facilities
                </Link>
              </li>
              <li>
                <Link href="/facilities#hostels" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Boys&apos; &amp; Girls&apos; Hostel
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/admissions#enquiry-form" className="text-warm-ivory/85 transition-colors hover:text-academic-gold-light">
                  Admission Enquiry Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact info, Address, Social placeholders */}
          <div>
            <h3 className="font-heading text-base font-bold text-white">
              Contact Information
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-academic-gold" />
            <ul className="mt-4 space-y-3 text-sm text-warm-ivory/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-academic-gold" aria-hidden="true" />
                <div>
                  <p>{school.locationShort}</p>
                  <a
                    href={school.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-academic-gold-light underline-offset-4 hover:underline"
                  >
                    View on Google Maps
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-academic-gold" aria-hidden="true" />
                <span>{school.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-academic-gold" aria-hidden="true" />
                <span>{school.contact.email}</span>
              </li>
            </ul>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs font-semibold tracking-wider text-warm-ivory/70 uppercase">
                Official Social Channels
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {school.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-white/20 px-2.5 py-1 text-xs text-warm-ivory transition-colors hover:border-academic-gold hover:text-academic-gold-light"
                    >
                      {social.label}
                    </a>
                  ) : (
                    <span
                      key={social.label}
                      title={social.placeholder}
                      className="rounded border border-dashed border-white/20 px-2.5 py-1 text-xs text-warm-ivory/60"
                    >
                      {social.label} [Pending]
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-warm-ivory/75 sm:flex-row">
          <p>
            &copy; {currentYear} {school.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-academic-gold-light">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-academic-gold-light">
              Terms and Conditions
            </Link>
            <Link href="/admin" className="transition-colors hover:text-academic-gold-light">
              Management Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
