export interface NavItem {
  label: string;
  href: string;
}

export interface PillarItem {
  title: string;
  description: string;
  iconName: "BookOpen" | "ShieldCheck" | "Home" | "Sprout" | "Monitor" | "Users";
}

export const navigationLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Facilities", href: "/facilities" },
  { label: "Activities & Events", href: "/activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Our Team", href: "/team" },
  { label: "Contact Us", href: "/contact" },
];

export const schoolInfo = {
  name: "Vision Tree Residential School & College",
  shortName: "Vision Tree",
  groupName: "Sangameshwara Group of Educational Institutions",
  tagline: "Growing Minds, Building Futures",
  heroSupportingText:
    "Welcome to Vision Tree Residential School & College, where learning, discipline and personal development come together.",
  locationShort: "Shikaripura, Karnataka – 577427, India",
  addressLines: [
    "Vision Tree Residential School & College",
    "[Street / Campus Address Line — Editable]",
    "Shikaripura, Karnataka – 577427",
    "India",
  ],
  googleMapsUrl: "https://maps.app.goo.gl/JcLLNFjZvjXmWRCp6?g_st=ic",
  googleMapsEmbedQuery: "Shikaripura, Karnataka 577427, India",
  contact: {
    phone: "[Official Phone Number]",
    whatsapp: "[Official WhatsApp Number]",
    email: "[Official Email Address]",
    workingHours: "[Working Hours — e.g. Monday to Saturday, Office Hours]",
    whatsappDigits: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  },
  establishedYear: "[School Establishment Year]",
  affiliation: "[Education Board / Affiliation Details]",
  mediumOfInstruction: "English",
  socialLinks: [
    { label: "Facebook", url: "", placeholder: "[Official Facebook Page URL]" },
    { label: "Instagram", url: "", placeholder: "[Official Instagram Profile URL]" },
    { label: "YouTube", url: "", placeholder: "[Official YouTube Channel URL]" },
  ],
};

export const schoolHighlights = [
  {
    title: "LKG and UKG",
    subtitle: "Kindergarten Foundation",
    description:
      "Warm, structured early childhood learning focused on curiosity, language readiness, and foundational habits.",
    href: "/academics#kindergarten",
    iconName: "Sprout" as const,
  },
  {
    title: "Classes 1st to 7th",
    subtitle: "Primary Education",
    description:
      "Comprehensive primary schooling building strong literacy, numeracy, discipline, and independent thinking.",
    href: "/academics#primary",
    iconName: "BookOpen" as const,
  },
  {
    title: "Boys' & Girls' Hostels",
    subtitle: "Separate Residential Care",
    description:
      "Dedicated residential wings for boys and girls with structured daily routines and attentive supervision.",
    href: "/facilities#hostels",
    iconName: "Home" as const,
  },
  {
    title: "Computer Laboratory",
    subtitle: "Digital Literacy",
    description:
      "Dedicated computer lab supporting hands-on digital skills and foundational computing awareness.",
    href: "/facilities#computer-lab",
    iconName: "Monitor" as const,
  },
  {
    title: "Playground",
    subtitle: "Outdoor Recreation",
    description:
      "Open outdoor playground encouraging physical fitness, teamwork, and active daily play.",
    href: "/facilities#playground",
    iconName: "Sun" as const,
  },
  {
    title: "Transportation",
    subtitle: "School Transport",
    description:
      "Organised school transport connectivity for day scholars travelling from surrounding areas.",
    href: "/facilities#transportation",
    iconName: "Bus" as const,
  },
];

export const whyChoosePillars: PillarItem[] = [
  {
    title: "Disciplined Academic Culture",
    description:
      "Consistent classroom attention, structured study habits, and respectful teacher-student guidance across LKG to 7th Standard.",
    iconName: "BookOpen",
  },
  {
    title: "Dedicated Residential Care",
    description:
      "Separate boys' and girls' hostels designed to provide a steady, supportive environment away from home.",
    iconName: "Home",
  },
  {
    title: "Safe & Monitored Campus",
    description:
      "Campus-wide CCTV surveillance and attentive supervision prioritise student safety and parental peace of mind.",
    iconName: "ShieldCheck",
  },
  {
    title: "Balanced Student Growth",
    description:
      "Equal emphasis on classroom learning, outdoor play on the school playground, cultural celebrations, and personal values.",
    iconName: "Sprout",
  },
  {
    title: "Practical Digital Exposure",
    description:
      "Access to the school computer laboratory equips primary students with essential early technology skills.",
    iconName: "Monitor",
  },
  {
    title: "Rooted Institutional Values",
    description:
      "Part of the Sangameshwara Group of Educational Institutions, guided by traditional values and community trust in Shikaripura.",
    iconName: "Users",
  },
];

export const visionMissionValues = {
  vision:
    "To provide skill-based education that helps students think, act, and grow into responsible citizens.",
  mission:
    "To teach every child to learn by doing, think independently, and use knowledge in real life.",
  coreValues: [
    {
      title: "Discipline & Integrity",
      description: "Cultivating punctuality, honesty, and responsibility in daily conduct and study.",
    },
    {
      title: "Academic Care",
      description: "Ensuring clear foundational understanding across Kindergarten and Primary classes.",
    },
    {
      title: "Respect & Community",
      description: "Fostering mutual respect among students, educators, parents, and staff.",
    },
    {
      title: "Wholesome Development",
      description: "Balancing intellectual growth with physical activity, cultural appreciation, and healthy living.",
    },
  ],
  storySections: {
    aboutInstitution:
      "Vision Tree Residential School & College, under the Sangameshwara Group of Educational Institutions in Shikaripura, Karnataka, is dedicated to providing grounded education and residential care from LKG through 7th Standard. The institution brings together structured academics, attentive supervision, and traditional values in a calm, welcoming campus setting.",
    ourStory:
      "[Our Story — Editable institutional narrative describing the inspiration behind founding Vision Tree Residential School & College under the Sangameshwara Group of Educational Institutions in Shikaripura, Karnataka.]",
    history:
      "[History of the Institution — Established in [School Establishment Year]. Add verified milestones, key developments, and institutional journey here once confirmed by school management.]",
  },
};
