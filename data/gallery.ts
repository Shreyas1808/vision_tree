export const galleryCategories = [
  "All",
  "Campus",
  "Classrooms",
  "Smart Class",
  "Computer Laboratory",
  "Playground",
  "School Events",
  "Student Activities",
  "Dining Hall",
  "Drinking Water",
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
    caption: "Front view of Vision Tree Residential School & College campus in Shikaripura.",
    altPlaceholder: "Vision Tree Residential School & College main campus exterior in Shikaripura",
    aspectRatio: "4/3",
    src: "/images/campus/school-hero.webp",
  },
  {
    id: "gal-campus-2",
    title: "Campus Courtyard & Entrance",
    category: "Campus",
    caption: "Serene wall mural welcoming students and visitors at the school entrance.",
    altPlaceholder: "Vision Tree campus entrance and wall mural",
    aspectRatio: "4/3",
    src: "/images/gallery/campus-entrance-mural.webp",
  },
  {
    id: "gal-classroom-1",
    title: "Kindergarten Learning Room",
    category: "Classrooms",
    caption: "Bright, engaging Kindergarten classroom designed for LKG and UKG learners.",
    altPlaceholder: "LKG and UKG classroom interior at Vision Tree Residential School & College",
    aspectRatio: "4/3",
    src: "/images/gallery/kindergarten-classroom.webp",
  },
  {
    id: "gal-classroom-2",
    title: "Primary Classroom",
    category: "Classrooms",
    caption: "Primary students engaged in structured classroom learning.",
    altPlaceholder: "Primary classes 1st to 7th Standard classroom",
    aspectRatio: "4/3",
    src: "/images/academics/classroom-learning.webp",
  },
  {
    id: "gal-computer-1",
    title: "Computer Laboratory",
    category: "Computer Laboratory",
    caption: "Dedicated computer laboratory equipped with workstations for hands-on digital learning.",
    altPlaceholder: "Computer laboratory workstations for student digital literacy",
    aspectRatio: "4/3",
    src: "/images/facilities/computer-lab.webp",
  },
  {
    id: "gal-smart-class-1",
    title: "Smart Class",
    category: "Smart Class",
    caption: "Interactive digital display board supporting visual and technology-enabled classroom lessons.",
    altPlaceholder: "Smart Class interactive panel at Vision Tree Residential School & College",
    aspectRatio: "4/3",
    src: "/images/gallery/smart-class.webp",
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
    caption: "Spacious central campus courtyard used for morning assemblies and school gatherings.",
    altPlaceholder: "Morning assembly and school event courtyard at Vision Tree Residential School & College",
    aspectRatio: "4/3",
    src: "/images/gallery/assembly-courtyard.webp",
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
    caption: "Clean and spacious dining hall where students share freshly prepared meals.",
    altPlaceholder: "Clean and spacious dining hall for residential students",
    aspectRatio: "4/3",
    src: "/images/facilities/dining-hall.webp",
  },
  {
    id: "gal-drinking-water-1",
    title: "Drinking Water Space",
    category: "Drinking Water",
    caption: "Dedicated purified drinking water station accessible to students on campus.",
    altPlaceholder: "Drinking water station at Vision Tree Residential School & College",
    aspectRatio: "4/3",
    src: "/images/gallery/drinking-water-space.webp",
  },
];
