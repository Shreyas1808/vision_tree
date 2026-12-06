import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/footer/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { getOfficialLogoPath } from "@/lib/logo";
import { getSiteContent } from "@/lib/cms";
import { schoolInfo } from "@/data/school";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.edu.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${schoolInfo.name} | Shikaripura, Karnataka`,
    template: `%s | ${schoolInfo.name}`,
  },
  description:
    "Vision Tree Residential School & College (Sangameshwara Group of Educational Institutions) in Shikaripura, Karnataka – 577427. Offering LKG, UKG, and 1st to 7th Standard with boys' and girls' residential hostels.",
  icons: {
    icon: "/images/logo/official-logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: schoolInfo.name,
    title: schoolInfo.name,
    description: schoolInfo.heroSupportingText,
  },
  alternates: {
    canonical: "/",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const logoPath = getOfficialLogoPath();
  const { school } = await getSiteContent();

  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": "School",
    name: school.name,
    parentOrganization: {
      "@type": "EducationalOrganization",
      name: school.groupName,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Shikaripura",
      addressRegion: "Karnataka",
      postalCode: "577427",
      addressCountry: "IN",
    },
    hasMap: school.googleMapsUrl,
  };

  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="flex min-h-screen flex-col bg-warm-ivory text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-academic-gold focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-forest-teal-dark"
        >
          Skip to main content
        </a>
        <Header logoPath={logoPath} school={school} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer logoPath={logoPath} school={school} />
        <WhatsAppFloat whatsappDigits={school.contact.whatsappDigits} />
      </body>
    </html>
  );
}
