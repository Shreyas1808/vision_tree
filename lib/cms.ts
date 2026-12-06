import fs from "node:fs/promises";
import path from "node:path";
import { unstable_noStore as noStore } from "next/cache";
import {
  schoolHighlights,
  schoolInfo,
  visionMissionValues,
  whyChoosePillars,
} from "@/data/school";
import { academicsMeta, classList, type ClassOverview } from "@/data/academics";
import {
  campusFacilities,
  hostelFacilities,
  type CampusFacility,
  type HostelInfo,
} from "@/data/facilities";
import { foundersData, type FounderProfile } from "@/data/founders";
import {
  managementTeam,
  principalProfile,
  teachingFaculty,
  type TeamMemberProfile,
} from "@/data/faculty";
import {
  activityAreas,
  editableEventCards,
  type ActivityArea,
  type SchoolEventCard,
} from "@/data/events";
import { galleryItems, type GalleryItem } from "@/data/gallery";
import { admissionsInfo } from "@/data/admissions";

export interface PagePhotos {
  homeHero: string;
  homeWelcome: string;
  homeActivities: string;
  aboutCampus: string;
  academicsIntro: string;
  academicsPrimary: string;
  academicsComputerLab: string;
  activitiesOverview: string;
  activitiesEvent1: string;
  activitiesEvent2: string;
  activitiesEvent3: string;
}

export interface SiteContent {
  school: {
    name: string;
    shortName: string;
    groupName: string;
    tagline: string;
    heroSupportingText: string;
    locationShort: string;
    addressLines: string[];
    googleMapsUrl: string;
    googleMapsEmbedQuery: string;
    establishedYear: string;
    affiliation: string;
    mediumOfInstruction: string;
    contact: {
      phone: string;
      whatsapp: string;
      email: string;
      workingHours: string;
      whatsappDigits: string;
    };
    socialLinks: {
      label: string;
      url: string;
      placeholder: string;
    }[];
  };
  visionMissionValues: {
    vision: string;
    mission: string;
    coreValues: { title: string; description: string }[];
    storySections: {
      aboutInstitution: string;
      ourStory: string;
      history: string;
    };
  };
  highlights: {
    title: string;
    subtitle: string;
    description: string;
    href: string;
    iconName: "Sprout" | "BookOpen" | "Home" | "Monitor" | "Sun" | "Bus";
  }[];
  whyChoosePillars: {
    title: string;
    description: string;
    iconName: "BookOpen" | "ShieldCheck" | "Home" | "Sprout" | "Monitor" | "Users";
  }[];
  pagePhotos: PagePhotos;
  gallery: GalleryItem[];
  facilities: CampusFacility[];
  hostels: HostelInfo[];
  founders: FounderProfile[];
  principal: TeamMemberProfile & { message: string };
  teachingFaculty: TeamMemberProfile[];
  managementTeam: TeamMemberProfile[];
  activityAreas: ActivityArea[];
  events: SchoolEventCard[];
  academicsMeta: {
    affiliationNote: string;
    introduction: string;
    kindergartenOverview: string;
    primaryOverview: string;
    teachingMethodology: { title: string; description: string }[];
    learningEnvironment: string;
    academicActivities: string[];
  };
  classes: ClassOverview[];
  admissions: {
    introduction: string;
    processSteps: { step: string; title: string; description: string }[];
    eligibilityPlaceholder: string[];
    requiredDocumentsPlaceholder: string[];
    feeInfoPlaceholder: string;
    faqs: { question: string; answer: string }[];
  };
}

export interface MediaAsset {
  url: string;
  name: string;
  source: "campus" | "uploaded";
}

export const STORAGE_DIR = path.join(process.cwd(), "storage");
export const CMS_FILE_PATH = path.join(STORAGE_DIR, "site-content.json");
export const UPLOAD_DIR = path.join(STORAGE_DIR, "uploads");

const SAFE_MEDIA_FILENAME = /^[a-zA-Z0-9._-]+$/;

export function isSafeMediaFilename(name: string): boolean {
  return Boolean(name) && SAFE_MEDIA_FILENAME.test(name) && !name.includes("..");
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function getDefaultSiteContent(): SiteContent {
  return clone({
    school: {
      name: schoolInfo.name,
      shortName: schoolInfo.shortName,
      groupName: schoolInfo.groupName,
      tagline: schoolInfo.tagline,
      heroSupportingText: schoolInfo.heroSupportingText,
      locationShort: schoolInfo.locationShort,
      addressLines: [...schoolInfo.addressLines],
      googleMapsUrl: schoolInfo.googleMapsUrl,
      googleMapsEmbedQuery: schoolInfo.googleMapsEmbedQuery,
      establishedYear: schoolInfo.establishedYear,
      affiliation: schoolInfo.affiliation,
      mediumOfInstruction: schoolInfo.mediumOfInstruction,
      contact: { ...schoolInfo.contact },
      socialLinks: schoolInfo.socialLinks.map((s) => ({ ...s })),
    },
    visionMissionValues: {
      vision: visionMissionValues.vision,
      mission: visionMissionValues.mission,
      coreValues: visionMissionValues.coreValues.map((v) => ({ ...v })),
      storySections: { ...visionMissionValues.storySections },
    },
    highlights: schoolHighlights.map((h) => ({ ...h })),
    whyChoosePillars: whyChoosePillars.map((p) => ({ ...p })),
    pagePhotos: {
      homeHero: "/images/campus/school-hero.webp",
      homeWelcome: "/images/campus/campus-reception.webp",
      homeActivities: "",
      aboutCampus: "/images/campus/school-hero.webp",
      academicsIntro: "/images/academics/classroom-learning.webp",
      academicsPrimary: "",
      academicsComputerLab: "/images/facilities/computer-lab.webp",
      activitiesOverview: "",
      activitiesEvent1: "",
      activitiesEvent2: "",
      activitiesEvent3: "",
    },
    gallery: galleryItems,
    facilities: campusFacilities,
    hostels: hostelFacilities,
    founders: foundersData,
    principal: principalProfile,
    teachingFaculty,
    managementTeam,
    activityAreas,
    events: editableEventCards,
    academicsMeta,
    classes: classList,
    admissions: admissionsInfo,
  });
}

function mergeSiteContent(
  defaults: SiteContent,
  stored: Partial<SiteContent>
): SiteContent {
  return {
    school: {
      ...defaults.school,
      ...(stored.school || {}),
      contact: {
        ...defaults.school.contact,
        ...(stored.school?.contact || {}),
      },
      addressLines: Array.isArray(stored.school?.addressLines)
        ? stored.school.addressLines
        : defaults.school.addressLines,
      socialLinks: Array.isArray(stored.school?.socialLinks)
        ? stored.school.socialLinks
        : defaults.school.socialLinks,
    },
    visionMissionValues: {
      ...defaults.visionMissionValues,
      ...(stored.visionMissionValues || {}),
      coreValues: Array.isArray(stored.visionMissionValues?.coreValues)
        ? stored.visionMissionValues.coreValues
        : defaults.visionMissionValues.coreValues,
      storySections: {
        ...defaults.visionMissionValues.storySections,
        ...(stored.visionMissionValues?.storySections || {}),
      },
    },
    highlights: Array.isArray(stored.highlights)
      ? stored.highlights
      : defaults.highlights,
    whyChoosePillars: Array.isArray(stored.whyChoosePillars)
      ? stored.whyChoosePillars
      : defaults.whyChoosePillars,
    pagePhotos: {
      ...defaults.pagePhotos,
      ...(stored.pagePhotos || {}),
    },
    gallery: Array.isArray(stored.gallery) ? stored.gallery : defaults.gallery,
    facilities: Array.isArray(stored.facilities)
      ? stored.facilities
      : defaults.facilities,
    hostels: Array.isArray(stored.hostels) ? stored.hostels : defaults.hostels,
    founders: Array.isArray(stored.founders)
      ? stored.founders
      : defaults.founders,
    principal: {
      ...defaults.principal,
      ...(stored.principal || {}),
    },
    teachingFaculty: Array.isArray(stored.teachingFaculty)
      ? stored.teachingFaculty
      : defaults.teachingFaculty,
    managementTeam: Array.isArray(stored.managementTeam)
      ? stored.managementTeam
      : defaults.managementTeam,
    activityAreas: Array.isArray(stored.activityAreas)
      ? stored.activityAreas
      : defaults.activityAreas,
    events: Array.isArray(stored.events) ? stored.events : defaults.events,
    academicsMeta: {
      ...defaults.academicsMeta,
      ...(stored.academicsMeta || {}),
      teachingMethodology: Array.isArray(
        stored.academicsMeta?.teachingMethodology
      )
        ? stored.academicsMeta.teachingMethodology
        : defaults.academicsMeta.teachingMethodology,
      academicActivities: Array.isArray(stored.academicsMeta?.academicActivities)
        ? stored.academicsMeta.academicActivities
        : defaults.academicsMeta.academicActivities,
    },
    classes: Array.isArray(stored.classes) ? stored.classes : defaults.classes,
    admissions: {
      ...defaults.admissions,
      ...(stored.admissions || {}),
      processSteps: Array.isArray(stored.admissions?.processSteps)
        ? stored.admissions.processSteps
        : defaults.admissions.processSteps,
      eligibilityPlaceholder: Array.isArray(
        stored.admissions?.eligibilityPlaceholder
      )
        ? stored.admissions.eligibilityPlaceholder
        : defaults.admissions.eligibilityPlaceholder,
      requiredDocumentsPlaceholder: Array.isArray(
        stored.admissions?.requiredDocumentsPlaceholder
      )
        ? stored.admissions.requiredDocumentsPlaceholder
        : defaults.admissions.requiredDocumentsPlaceholder,
      faqs: Array.isArray(stored.admissions?.faqs)
        ? stored.admissions.faqs
        : defaults.admissions.faqs,
    },
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  noStore();
  const defaults = getDefaultSiteContent();

  try {
    const raw = await fs.readFile(CMS_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return mergeSiteContent(defaults, parsed);
  } catch {
    return defaults;
  }
}

export async function saveSiteContent(
  incoming: Partial<SiteContent>
): Promise<SiteContent> {
  const current = await getSiteContent();
  const next = mergeSiteContent(current, incoming);

  await fs.mkdir(STORAGE_DIR, { recursive: true });
  const tempPath = `${CMS_FILE_PATH}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(next, null, 2), "utf8");
  await fs.rename(tempPath, CMS_FILE_PATH);

  return next;
}

export async function resetSiteContent(
  section?: keyof SiteContent
): Promise<SiteContent> {
  const defaults = getDefaultSiteContent();
  if (!section) {
    await fs.mkdir(STORAGE_DIR, { recursive: true });
    const tempPath = `${CMS_FILE_PATH}.tmp`;
    await fs.writeFile(tempPath, JSON.stringify(defaults, null, 2), "utf8");
    await fs.rename(tempPath, CMS_FILE_PATH);
    return defaults;
  }

  const current = await getSiteContent();
  const next: SiteContent = {
    ...current,
    [section]: defaults[section],
  };

  await fs.mkdir(STORAGE_DIR, { recursive: true });
  const tempPath = `${CMS_FILE_PATH}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(next, null, 2), "utf8");
  await fs.rename(tempPath, CMS_FILE_PATH);
  return next;
}

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

async function collectStaticImages(
  dir: string,
  baseUrlPrefix: string
): Promise<MediaAsset[]> {
  const results: MediaAsset[] = [];
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(
          ...(await collectStaticImages(
            fullPath,
            `${baseUrlPrefix}/${entry.name}`
          ))
        );
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (IMAGE_EXTENSIONS.has(ext)) {
          results.push({
            url: `${baseUrlPrefix}/${entry.name}`,
            name: entry.name,
            source: "campus",
          });
        }
      }
    }
  } catch {
    // Ignore missing directory
  }
  return results;
}

export async function listAvailableMedia(): Promise<MediaAsset[]> {
  const publicImagesDir = path.join(process.cwd(), "public", "images");
  const campusImages = await collectStaticImages(publicImagesDir, "/images");

  const uploadedImages: MediaAsset[] = [];
  try {
    const files = await fs.readdir(UPLOAD_DIR, { withFileTypes: true });
    for (const file of files) {
      if (!file.isFile()) continue;
      const ext = path.extname(file.name).toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext) && isSafeMediaFilename(file.name)) {
        uploadedImages.push({
          url: `/api/media/${encodeURIComponent(file.name)}`,
          name: file.name,
          source: "uploaded",
        });
      }
    }
  } catch {
    // Ignore missing uploads directory
  }

  uploadedImages.sort((a, b) => b.name.localeCompare(a.name));
  campusImages.sort((a, b) => a.url.localeCompare(b.url));

  return [...uploadedImages, ...campusImages];
}
