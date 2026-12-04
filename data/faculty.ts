export interface TeamMemberProfile {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  responsibility: string;
  biography: string;
  photoLabel: string;
  photoSrc?: string;
}

export const principalProfile: TeamMemberProfile & { message: string } = {
  id: "principal",
  name: "[Principal's Name]",
  designation: "Principal, Vision Tree Residential School & College",
  qualification: "[Principal's Educational Qualifications]",
  responsibility: "Academic Leadership & Campus Administration",
  biography:
    "[Principal's Biography — Editable summary of academic career, leadership experience, and commitment to student welfare.]",
  message:
    "[Principal's Message — Editable welcome address to students and parents outlining academic discipline, caring mentorship, and collaboration between home and school.]",
  photoLabel: "Principal's Photograph Placeholder",
};

export const teachingFaculty: TeamMemberProfile[] = [
  {
    id: "faculty-1",
    name: "[Faculty Member Name 1]",
    designation: "[Kindergarten Educator — LKG / UKG]",
    qualification: "[Qualification]",
    responsibility: "Early Childhood Education (LKG & UKG)",
    biography:
      "[Short Biography — Editable educator background and approach to early childhood learning.]",
    photoLabel: "Faculty Photograph Placeholder",
  },
  {
    id: "faculty-2",
    name: "[Faculty Member Name 2]",
    designation: "[Primary Teacher — Languages]",
    qualification: "[Qualification]",
    responsibility: "Primary Languages & Reading Development",
    biography:
      "[Short Biography — Editable teaching profile and classroom focus.]",
    photoLabel: "Faculty Photograph Placeholder",
  },
  {
    id: "faculty-3",
    name: "[Faculty Member Name 3]",
    designation: "[Primary Teacher — Mathematics]",
    qualification: "[Qualification]",
    responsibility: "Primary Numeracy & Logical Foundations",
    biography:
      "[Short Biography — Editable teaching profile and student guidance approach.]",
    photoLabel: "Faculty Photograph Placeholder",
  },
  {
    id: "faculty-4",
    name: "[Faculty Member Name 4]",
    designation: "[Primary Teacher — Environmental Studies & Science]",
    qualification: "[Qualification]",
    responsibility: "Primary Science & Observation Activities",
    biography:
      "[Short Biography — Editable educator profile.]",
    photoLabel: "Faculty Photograph Placeholder",
  },
  {
    id: "faculty-5",
    name: "[Faculty Member Name 5]",
    designation: "[Computer Instructor]",
    qualification: "[Qualification]",
    responsibility: "Computer Laboratory & Digital Literacy",
    biography:
      "[Short Biography — Editable computer instruction profile.]",
    photoLabel: "Faculty Photograph Placeholder",
  },
  {
    id: "faculty-6",
    name: "[Faculty Member Name 6]",
    designation: "[Physical Education / Residential Mentor]",
    qualification: "[Qualification]",
    responsibility: "Outdoor Sports & Student Supervision",
    biography:
      "[Short Biography — Editable sports and student development profile.]",
    photoLabel: "Faculty Photograph Placeholder",
  },
];

export const managementTeam: TeamMemberProfile[] = [
  {
    id: "mgmt-1",
    name: "[Administrator / Hostel Superintendent Name]",
    designation: "[Campus & Residential Administration]",
    qualification: "[Qualification]",
    responsibility: "Hostel Welfare, Transport & Daily Operations",
    biography:
      "[Short Biography — Editable management and residential care background.]",
    photoLabel: "Management Photograph Placeholder",
  },
  {
    id: "mgmt-2",
    name: "[Admissions & Office Coordinator Name]",
    designation: "[Admissions & Parent Relations]",
    qualification: "[Qualification]",
    responsibility: "Admissions Guidance & Office Coordination",
    biography:
      "[Short Biography — Editable administrative profile.]",
    photoLabel: "Management Photograph Placeholder",
  },
];
