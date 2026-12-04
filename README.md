# Vision Tree Residential School & College — Official Website

A production-ready, 9-page institutional website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Lucide React** for **Vision Tree Residential School & College** (*Sangameshwara Group of Educational Institutions*), Shikaripura, Karnataka – 577427, India.

## Brand Identity & Design System

- **Primary (Deep Forest Teal):** `#123E3B`
- **Secondary (Leaf Green):** `#668A38`
- **Accent (Academic Gold):** `#C18A36`
- **Main Background (Warm Ivory):** `#F7F3E9`
- **Text Accent (Tree Bark Brown):** `#432A24`
- **Surface (White):** `#FFFFFF`
- **Typography:** `Playfair Display` (headings and section titles) and `Lato` (body text and SemiBold navigation)

## Project Folder Structure

```text
app/
  page.tsx                 # Page 1: Home
  about/page.tsx           # Page 2: About Us & Founders
  academics/page.tsx       # Page 3: Academics (LKG, UKG, 1st–7th Std)
  facilities/page.tsx      # Page 4: Residential Hostels & Campus Facilities
  activities/page.tsx      # Page 5: Activities & Events
  gallery/page.tsx         # Page 6: Gallery with Category Filters & Lightbox
  admissions/page.tsx      # Page 7: Admissions & Enquiry Form
  team/page.tsx            # Page 8: Our Team (Principal, Faculty, Management)
  contact/page.tsx         # Page 9: Contact Us, Google Maps & Enquiry Form
  privacy-policy/page.tsx  # Supporting Privacy Policy page
  terms/page.tsx           # Supporting Terms & Conditions page
  api/admissions/route.ts  # Admission enquiry backend endpoint
  api/contact/route.ts     # Contact enquiry backend endpoint
  sitemap.ts               # Dynamic XML sitemap
  robots.ts                # Robots.txt configuration
  globals.css              # Design tokens & base styles
  layout.tsx               # Root layout, fonts, structured data, header & footer
components/
  cards/                   # FacilityCard, FounderProfileCard, TeamProfileCard, EventCard
  footer/                  # Footer
  forms/                   # AdmissionEnquiryForm, ContactEnquiryForm
  gallery/                 # GalleryGrid (filter + lightbox)
  layout/                  # SchoolLogo, WhatsAppFloat
  navigation/              # Responsive sticky Header
  placeholders/            # Empty ImagePlaceholder component
  sections/                # PageBanner, SectionHeading, AdmissionCTA
data/
  school.ts                # School info, highlights, contact placeholders, vision/mission
  academics.ts             # Kindergarten & 1st–7th Standard class overview
  facilities.ts            # Boys' & Girls' Hostels + confirmed campus facilities
  founders.ts              # Editable Founder profile data
  faculty.ts               # Editable Principal, Teaching Faculty & Management data
  events.ts                # Editable activity areas & event cards
  gallery.ts               # Editable gallery categories & placeholder entries
  admissions.ts            # Admission steps, placeholders & FAQs
lib/
  logo.ts                  # Resolves original logo file from public/images/logo/
public/
  images/logo/             # Place official unmodified school logo file here
```

## Local Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment template:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL once the official domain is purchased (e.g., `https://visiontreeschool.edu.in`).
- `ENQUIRY_WEBHOOK_URL` — Optional server-side webhook URL to receive Admission and Contact form JSON submissions. When unset, forms validate inputs client/server side and display an honest pending-configuration notice instead of faking submission.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Optional WhatsApp number in international digits without `+` (e.g., `9198XXXXXXXX`). Activates the floating WhatsApp action button once set.

## Adding the Official Logo & Photographs

1. **Official Logo:** Drop the original logo file (`.png`, `.svg`, `.webp`, or `.jpg`) into `public/images/logo/` (e.g., `public/images/logo/official-logo.png`). `SchoolLogo` displays it untouched (`object-contain`).
2. **Campus & Profile Photographs:** Add verified photographs into `public/images/...` and populate `src` / `photoSrc` in `data/founders.ts`, `data/faculty.ts`, `data/events.ts`, and `data/gallery.ts`, or pass `src` to `ImagePlaceholder` where needed.

## Vercel Deployment Instructions

1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import the project in **Vercel** (Framework Preset: Next.js).
3. Configure Environment Variables (`NEXT_PUBLIC_SITE_URL`, `ENQUIRY_WEBHOOK_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`) in Vercel Project Settings.
4. Deploy. Once the custom domain is purchased, attach it under **Vercel → Settings → Domains** and update `NEXT_PUBLIC_SITE_URL`.

## Missing School Information & Placeholders Awaiting Real Content

- **Official School Logo File:** Added at `public/images/logo/official-logo.jpg` (preserved unmodified).
- **Contact Information (`data/school.ts`):** `[Official Phone Number]`, `[Official WhatsApp Number]`, `[Official Email Address]`, `[Working Hours]`, `[Street / Campus Address Line]`, and social media URLs.
- **Institutional History & Board (`data/school.ts`, `data/academics.ts`):** Establishment year, `[Our Story]`, `[History of the Institution]`, `[Education Board / Affiliation Details]`, and exact class-wise subject lists. (Official Vision & Mission statements are now populated.)
- **Founders (`data/founders.ts`):** Founder names, designations, qualifications, backgrounds, and messages.
- **Leadership & Faculty (`data/faculty.ts`):** Principal's name, qualification, biography, message; Teaching Faculty & Management names, qualifications, and biographies.
- **Hostel & Facility Specifics (`data/facilities.ts`):** Accommodation details, daily routine timings, supervision guidelines, transport routes, and dining schedule.
- **Admissions Specifics (`data/admissions.ts`):** Official age eligibility rules, final required document checklist, and official fee structure.
- **Photographs:** Hero campus photo, campus exterior/classrooms, Founders' portraits, Principal's portrait, Faculty portraits, Boys' & Girls' Hostels, Computer Lab, Playground, Transportation, Dining Hall, Events, and Gallery photographs.
