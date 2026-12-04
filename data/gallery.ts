export const galleryCategories = [
  "All",
  "Campus",
  "Classrooms",
  "Hostel",
  "Computer Laboratory",
  "Playground",
  "School Events",
  "Student Activities",
  "Dining Hall",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  altPlaceholder: string;
  aspectRatio: "4/3" | "16/10" | "1/1";
  /** Populate with local path under /images/gallery/... once official school photographs are ready */
  src?: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-campus-1",
    title: "Main Campus Exterior",
    category: "Campus",
    caption: "[Campus photograph caption — To be updated upon photo upload]",
    altPlaceholder: "Vision Tree Residential School & College main campus exterior in Shikaripura",
    aspectRatio: "4/3",
  },
  {
    id: "gal-campus-2",
    title: "Campus Courtyard & Entrance",
    category: "Campus",
    caption: "[Campus entrance caption — To be updated upon photo upload]",
    altPlaceholder: "Vision Tree campus entrance and courtyard space",
    aspectRatio: "4/3",
  },
  {
    id: "gal-classroom-1",
    title: "Kindergarten Learning Room",
    category: "Classrooms",
    caption: "[Kindergarten classroom caption — To be updated upon photo upload]",
    altPlaceholder: "LKG and UKG classroom interior at Vision Tree Residential School & College",
    aspectRatio: "4/3",
  },
  {
    id: "gal-classroom-2",
    title: "Primary Classroom",
    category: "Classrooms",
    caption: "[Primary classroom caption — To be updated upon photo upload]",
    altPlaceholder: "Primary classes 1st to 7th Standard classroom",
    aspectRatio: "4/3",
  },
  {
    id: "gal-hostel-1",
    title: "Boys' Hostel Wing",
    category: "Hostel",
    caption: "[Boys' hostel caption — To be updated upon photo upload]",
    altPlaceholder: "Boys' hostel residential accommodation at Vision Tree",
    aspectRatio: "4/3",
  },
  {
    id: "gal-hostel-2",
    title: "Girls' Hostel Wing",
    category: "Hostel",
    caption: "[Girls' hostel caption — To be updated upon photo upload]",
    altPlaceholder: "Girls' hostel residential accommodation at Vision Tree",
    aspectRatio: "4/3",
  },
  {
    id: "gal-computer-1",
    title: "Computer Laboratory",
    category: "Computer Laboratory",
    caption: "[Computer laboratory caption — To be updated upon photo upload]",
    altPlaceholder: "Computer laboratory workstations for student digital literacy",
    aspectRatio: "4/3",
  },
  {
    id: "gal-playground-1",
    title: "School Playground",
    category: "Playground",
    caption: "[Playground caption — To be updated upon photo upload]",
    altPlaceholder: "Open outdoor playground at Vision Tree campus",
    aspectRatio: "4/3",
  },
  {
    id: "gal-events-1",
    title: "School Celebration Space",
    category: "School Events",
    caption: "[School event photograph caption — To be updated upon photo upload]",
    altPlaceholder: "School celebration gathering at Vision Tree Residential School & College",
    aspectRatio: "4/3",
  },
  {
    id: "gal-events-2",
    title: "Annual Function / Assembly",
    category: "School Events",
    caption: "[Assembly / event caption — To be updated upon photo upload]",
    altPlaceholder: "Morning assembly and school event photograph space",
    aspectRatio: "4/3",
  },
  {
    id: "gal-activities-1",
    title: "Student Cultural Activity",
    category: "Student Activities",
    caption: "[Student activity caption — To be updated upon photo upload]",
    altPlaceholder: "Students participating in cultural and creative learning activities",
    aspectRatio: "4/3",
  },
  {
    id: "gal-dining-1",
    title: "School Dining Hall",
    category: "Dining Hall",
    caption: "[Dining hall caption — To be updated upon photo upload]",
    altPlaceholder: "Clean and spacious dining hall for residential students",
    aspectRatio: "4/3",
  },
];
