export interface ClassOverview {
  id: string;
  grade: string;
  stage: "Kindergarten" | "Primary";
  ageOrFocusPlaceholder: string;
  subjectsPlaceholder: string;
  learningGoals: string;
}

export const academicsMeta = {
  affiliationNote:
    "[Curriculum & Affiliation Details — Editable once verified by the school administration]",
  introduction:
    "At Vision Tree Residential School & College, our current academic structure covers early childhood education (LKG and UKG) and primary education (1st Standard to 7th Standard). Every stage focuses on clarity of fundamentals, steady study habits, and attentive guidance.",
  kindergartenOverview:
    "Our Kindergarten wing (LKG and UKG) offers a warm, structured transition from home to school. Young learners build foundational language readiness, number awareness, fine motor skills, social habits, and joyful curiosity through guided activities.",
  primaryOverview:
    "Our Primary section (1st Standard through 7th Standard) builds strong academic roots across core subjects, reading comprehension, mathematical thinking, and disciplined study routines tailored for both day scholars and residential students.",
  teachingMethodology: [
    {
      title: "Concept-First Classroom Instruction",
      description:
        "[Editable Methodology Detail — Focus on clear explanation, regular revision, and individual attention in foundational concepts.]",
    },
    {
      title: "Structured Practice & Reading Habits",
      description:
        "[Editable Methodology Detail — Guided classwork, supervised homework hours, and steady reading and writing practice.]",
    },
    {
      title: "Continuous Observation & Parent Updates",
      description:
        "[Editable Methodology Detail — Regular teacher assessments and constructive communication with parents regarding student progress.]",
    },
    {
      title: "Integrated Computer & Activity Learning",
      description:
        "[Editable Methodology Detail — Practical digital familiarity in the Computer Laboratory alongside classroom activities.]",
    },
  ],
  learningEnvironment:
    "Classrooms are arranged to support calm focus, respectful participation, and structured daily learning. Combined with supervised study routines for hostel residents and safe campus facilities, students experience a consistent rhythm between instruction and reflection.",
  academicActivities: [
    "Guided reading, storytelling, and recitation sessions",
    "Foundational arithmetic and mental maths practice",
    "Hands-on digital literacy in the Computer Laboratory",
    "Handwriting, notebook presentation, and creative expression",
    "Group discussions, quizzes, and classroom project showcases",
  ],
};

export const classList: ClassOverview[] = [
  {
    id: "lkg",
    grade: "LKG (Lower Kindergarten)",
    stage: "Kindergarten",
    ageOrFocusPlaceholder: "[Recommended Age & Entry Criteria — Editable]",
    subjectsPlaceholder: "[Early Literacy, Pre-Numeracy, Rhymes, Motor Skills & Environmental Awareness — Editable]",
    learningGoals:
      "Gentle introduction to classroom routines, letter and sound recognition, basic counting, and social interaction.",
  },
  {
    id: "ukg",
    grade: "UKG (Upper Kindergarten)",
    stage: "Kindergarten",
    ageOrFocusPlaceholder: "[Recommended Age & Entry Criteria — Editable]",
    subjectsPlaceholder: "[Phonics & Reading Readiness, Early Mathematics, Picture Composition & Habits — Editable]",
    learningGoals:
      "Strengthening reading readiness, early writing formation, simple number operations, and confidence for 1st Standard.",
  },
  {
    id: "std-1",
    grade: "1st Standard",
    stage: "Primary",
    ageOrFocusPlaceholder: "[Curriculum Details — Editable]",
    subjectsPlaceholder: "[Languages, Mathematics, Environmental Studies, Computer Basics — Editable]",
    learningGoals:
      "Building sentence construction, foundational arithmetic, curiosity about the surroundings, and neat study habits.",
  },
  {
    id: "std-2",
    grade: "2nd Standard",
    stage: "Primary",
    ageOrFocusPlaceholder: "[Curriculum Details — Editable]",
    subjectsPlaceholder: "[Languages, Mathematics, Environmental Studies, Computer Basics — Editable]",
    learningGoals:
      "Expanding reading fluency, comprehension, addition/subtraction mastery, and structured classroom participation.",
  },
  {
    id: "std-3",
    grade: "3rd Standard",
    stage: "Primary",
    ageOrFocusPlaceholder: "[Curriculum Details — Editable]",
    subjectsPlaceholder: "[Languages, Mathematics, Science / EVS, Social Awareness, Computer Lab — Editable]",
    learningGoals:
      "Transitioning into multi-step problem solving, guided paragraph writing, and foundational observation skills.",
  },
  {
    id: "std-4",
    grade: "4th Standard",
    stage: "Primary",
    ageOrFocusPlaceholder: "[Curriculum Details — Editable]",
    subjectsPlaceholder: "[Languages, Mathematics, Science, Social Studies, Computer Lab — Editable]",
    learningGoals:
      "Deepening analytical reading, multiplication/division fluency, structured written expression, and teamwork.",
  },
  {
    id: "std-5",
    grade: "5th Standard",
    stage: "Primary",
    ageOrFocusPlaceholder: "[Curriculum Details — Editable]",
    subjectsPlaceholder: "[Languages, Mathematics, Science, Social Studies, Computer Lab — Editable]",
    learningGoals:
      "Consolidating upper-primary core concepts, independent revision habits, and confident presentation.",
  },
  {
    id: "std-6",
    grade: "6th Standard",
    stage: "Primary",
    ageOrFocusPlaceholder: "[Curriculum Details — Editable]",
    subjectsPlaceholder: "[Languages, Mathematics, General Science, Social Science, Computer Lab — Editable]",
    learningGoals:
      "Introducing deeper subject structure, logical reasoning, organised note-making, and disciplined academic preparation.",
  },
  {
    id: "std-7",
    grade: "7th Standard",
    stage: "Primary",
    ageOrFocusPlaceholder: "[Curriculum Details — Editable]",
    subjectsPlaceholder: "[Languages, Mathematics, General Science, Social Science, Computer Lab — Editable]",
    learningGoals:
      "Preparing confident, well-rounded senior primary learners with strong conceptual mastery and personal responsibility.",
  },
];

export const admissionClassOptions = [
  "LKG",
  "UKG",
  "1st Standard",
  "2nd Standard",
  "3rd Standard",
  "4th Standard",
  "5th Standard",
  "6th Standard",
  "7th Standard",
] as const;
