export interface HostelInfo {
  id: string;
  title: string;
  subtitle: string;
  photoLabel: string;
  introduction: string;
  accommodationPlaceholder: string;
  dailyRoutinePlaceholder: string;
  supervisionPlaceholder: string;
}

export interface CampusFacility {
  id: string;
  title: string;
  photoLabel: string;
  shortDescription: string;
  detailedDescription: string;
  highlights: string[];
  iconName: "Monitor" | "Sun" | "Bus" | "Camera" | "Utensils";
}

export const hostelFacilities: HostelInfo[] = [
  {
    id: "boys-hostel",
    title: "Boys' Hostel",
    subtitle: "Structured Residential Wing for Boys",
    photoLabel: "Boys' Hostel Photograph Placeholder",
    introduction:
      "The Boys' Hostel at Vision Tree Residential School & College provides a disciplined, supportive residential environment designed to help young learners balance academic focus, rest, and camaraderie.",
    accommodationPlaceholder:
      "[Boys' Hostel Accommodation Information — Editable: Room arrangement, bedding specifications, storage, ventilation, and hygiene facilities to be updated with confirmed school details.]",
    dailyRoutinePlaceholder:
      "[Boys' Hostel Daily Routine — Editable: Morning wake-up, physical exercise, breakfast, school hours, evening study hours, recreation time, dinner, and lights-out schedule.]",
    supervisionPlaceholder:
      "[Boys' Hostel Supervision — Editable: Dedicated warden supervision, residential care staff, attendance checks, and parent communication guidelines.]",
  },
  {
    id: "girls-hostel",
    title: "Girls' Hostel",
    subtitle: "Dedicated Residential Wing for Girls",
    photoLabel: "Girls' Hostel Photograph Placeholder",
    introduction:
      "The Girls' Hostel offers a safe, welcoming, and well-monitored residential wing where students enjoy attentive pastoral care, comfortable living spaces, and guided daily study routines.",
    accommodationPlaceholder:
      "[Girls' Hostel Accommodation Information — Editable: Dormitory/room layout, sanitation, clean drinking water, study spaces, and comfort facilities to be updated with confirmed school details.]",
    dailyRoutinePlaceholder:
      "[Girls' Hostel Daily Routine — Editable: Structured morning routine, nutritious meals in the dining hall, supervised evening study sessions, play hours, and restful sleep timings.]",
    supervisionPlaceholder:
      "[Girls' Hostel Supervision — Editable: Female warden care, round-the-clock residential monitoring, visitor verification protocols, and parent updates.]",
  },
];

export const campusFacilities: CampusFacility[] = [
  {
    id: "computer-lab",
    title: "Computer Laboratory",
    photoLabel: "Computer Laboratory Photograph Placeholder",
    shortDescription:
      "A dedicated computer laboratory introducing students to foundational digital literacy, guided computing practice, and safe technology use.",
    detailedDescription:
      "[Computer Laboratory Details — Editable: Workstation capacity, guided practical curriculum for primary students, and supervised lab sessions.]",
    highlights: [
      "Hands-on digital literacy for primary classes",
      "Supervised practical sessions",
      "Foundational keyboard, software, and computing skills",
    ],
    iconName: "Monitor",
  },
  {
    id: "playground",
    title: "Playground",
    photoLabel: "Playground Photograph Placeholder",
    shortDescription:
      "An open campus playground providing space for physical education, outdoor games, morning assembly activities, and healthy recreation.",
    detailedDescription:
      "[Playground Details — Editable: Outdoor sports facilities, supervised play timings for Kindergarten, Primary, and residential students.]",
    highlights: [
      "Open-air space for physical development",
      "Team games and outdoor recreation",
      "Daily active break and hostel evening play",
    ],
    iconName: "Sun",
  },
  {
    id: "transportation",
    title: "Transportation",
    photoLabel: "School Transportation Photograph Placeholder",
    shortDescription:
      "Organised school transportation supporting day scholars travelling between Shikaripura, nearby areas, and the school campus.",
    detailedDescription:
      "[Transportation Details — Editable: Route coverage, pickup/drop timings, bus attendant information, and transport enquiry guidelines.]",
    highlights: [
      "Dedicated transport service for day scholars",
      "Structured route timings",
      "[Route coverage details — Editable]",
    ],
    iconName: "Bus",
  },
  {
    id: "cctv-surveillance",
    title: "CCTV Surveillance",
    photoLabel: "Campus Security & CCTV Monitoring Space Placeholder",
    shortDescription:
      "Campus-wide CCTV surveillance supporting student safety, disciplined movement, and continuous monitoring across key campus areas.",
    detailedDescription:
      "[CCTV Surveillance Details — Editable: Coverage across campus entry points, corridors, and common zones managed under school safety protocols.]",
    highlights: [
      "Continuous monitoring of key campus zones",
      "Supports student and residential safety",
      "Supervised campus entry and visitor discipline",
    ],
    iconName: "Camera",
  },
  {
    id: "dining-hall",
    title: "Dining Hall",
    photoLabel: "Dining Hall Photograph Placeholder",
    shortDescription:
      "A clean, spacious dining hall serving freshly prepared meals for residential students in an orderly, hygienic setting.",
    detailedDescription:
      "[Dining Hall Details — Editable: Meal timings, hygiene standards, seating arrangement, and weekly vegetarian/balanced menu notes.]",
    highlights: [
      "Hygienic and orderly meal environment",
      "Scheduled nutritious meals for hostel residents",
      "Supervised dining etiquette and cleanliness",
    ],
    iconName: "Utensils",
  },
];
