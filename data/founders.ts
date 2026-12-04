export interface FounderProfile {
  id: string;
  name: string;
  designation: string;
  qualifications: string;
  background: string;
  message: string;
  photoLabel: string;
  photoSrc?: string;
}

export const foundersData: FounderProfile[] = [
  {
    id: "founder-1",
    name: "[Founder's Name]",
    designation: "[Founder's Designation — e.g., Founder / Chairman, Sangameshwara Group of Educational Institutions]",
    qualifications: "[Founder's Educational Qualifications]",
    background:
      "[Founder's Professional Background — Editable biography detailing experience in education, community leadership, and institutional service.]",
    message:
      "[Founder's Message — Editable personal message to parents, students, and well-wishers on the vision of Vision Tree Residential School & College.]",
    photoLabel: "Founder's Photograph Placeholder",
  },
  {
    id: "founder-2",
    name: "[Co-Founder / Trustee Name]",
    designation: "[Designation — Editable or remove entry if single founder]",
    qualifications: "[Educational Qualifications]",
    background:
      "[Professional Background — Editable institutional leadership and educational background.]",
    message:
      "[Message — Editable reflection on student discipline, residential care, and foundational learning.]",
    photoLabel: "Co-Founder's Photograph Placeholder",
  },
];
