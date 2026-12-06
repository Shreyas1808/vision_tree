export interface ActivityArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  photoLabel: string;
  photoSrc?: string;
}

export interface SchoolEventCard {
  id: string;
  title: string;
  category: "Cultural" | "Celebration" | "Academic" | "Sports & Outdoor";
  datePlaceholder: string;
  summary: string;
  photoLabel: string;
  photoSrc?: string;
}

export const activityAreas: ActivityArea[] = [
  {
    id: "cultural-activities",
    title: "Cultural Activities",
    subtitle: "Expression, Heritage & Confidence",
    description:
      "Students participate in age-appropriate music, storytelling, recitation, drawing, and cultural expression sessions that nurture confidence and respect for traditions.",
    highlights: [
      "[Cultural Activity Programme Details — Editable]",
      "Morning assembly prayers, thoughts, and recitation",
      "Creative art, craft, and stage confidence activities",
    ],
    photoLabel: "Cultural Activities Photograph Placeholder",
  },
  {
    id: "school-celebrations",
    title: "School Celebrations",
    subtitle: "National Days & Community Gatherings",
    description:
      "Important national days, cultural observances, and institutional milestones are celebrated together on campus to instil unity, gratitude, and civic pride.",
    highlights: [
      "[Celebration Calendar — Editable by School Administration]",
      "National festival observances and flag-hoisting ceremonies",
      "Community and parent-inclusive campus gatherings",
    ],
    photoLabel: "School Celebrations Photograph Placeholder",
  },
  {
    id: "academic-activities",
    title: "Academic Activities",
    subtitle: "Curiosity Beyond Textbooks",
    description:
      "Co-curricular academic engagements encourage active participation, clear articulation, and practical curiosity across Kindergarten and Primary classes.",
    highlights: [
      "[Academic Activity Details — Editable]",
      "Reading sessions, quizzes, and handwriting practice",
      "Guided Computer Laboratory exercises and displays",
    ],
    photoLabel: "Academic Activities Photograph Placeholder",
  },
  {
    id: "sports-outdoor",
    title: "Sports & Outdoor Activities",
    subtitle: "Fitness, Discipline & Teamwork",
    description:
      "Regular outdoor time on the school playground encourages physical stamina, coordination, fair play, and healthy habits for both day scholars and hostel residents.",
    highlights: [
      "[Outdoor Sports Schedule — Editable]",
      "Morning physical exercise and group games",
      "Playground team activities and friendly matches",
    ],
    photoLabel: "Sports & Playground Activities Placeholder",
  },
];

export const editableEventCards: SchoolEventCard[] = [
  {
    id: "event-placeholder-1",
    title: "[School Event Title Placeholder 1]",
    category: "Celebration",
    datePlaceholder: "[Event Date / Academic Term]",
    summary:
      "[Editable Event Description — Add verified details of an annual celebration, national day observance, or school gathering here.]",
    photoLabel: "School Event Photograph Placeholder 1",
  },
  {
    id: "event-placeholder-2",
    title: "[Cultural Event Title Placeholder 2]",
    category: "Cultural",
    datePlaceholder: "[Event Date / Academic Term]",
    summary:
      "[Editable Event Description — Add verified details of student cultural performances, art showcases, or assembly programmes here.]",
    photoLabel: "School Event Photograph Placeholder 2",
  },
  {
    id: "event-placeholder-3",
    title: "[Academic Showcase Placeholder 3]",
    category: "Academic",
    datePlaceholder: "[Event Date / Academic Term]",
    summary:
      "[Editable Event Description — Add verified details of classroom exhibitions, reading days, or academic activities here.]",
    photoLabel: "School Event Photograph Placeholder 3",
  },
  {
    id: "event-placeholder-4",
    title: "[Outdoor Sports Event Placeholder 4]",
    category: "Sports & Outdoor",
    datePlaceholder: "[Event Date / Academic Term]",
    summary:
      "[Editable Event Description — Add verified details of annual sports activities or playground events here.]",
    photoLabel: "School Event Photograph Placeholder 4",
  },
];
