"use client";

import { Plus, Trash2 } from "lucide-react";
import type { MediaAsset, SiteContent } from "@/lib/cms";
import type { SchoolEventCard } from "@/data/events";
import { PhotoField } from "@/components/admin/PhotoField";
import {
  SectionCard,
  StringListField,
  TextAreaField,
  TextField,
} from "@/components/admin/AdminFormControls";

interface TabSectionProps {
  content: SiteContent;
  onChange: (updater: (prev: SiteContent) => SiteContent) => void;
  mediaLibrary: MediaAsset[];
  onMediaUploaded: (media: MediaAsset[]) => void;
}

export function TeamAndFoundersTab({
  content,
  onChange,
  mediaLibrary,
  onMediaUploaded,
}: TabSectionProps) {
  function renderMemberList(
    listKey: "teachingFaculty" | "managementTeam",
    title: string,
    subtitle: string
  ) {
    const list = content[listKey];
    return (
      <SectionCard title={title} subtitle={subtitle}>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              onChange((p) => ({
                ...p,
                [listKey]: [
                  ...p[listKey],
                  {
                    id: `${listKey}-${Date.now()}`,
                    name: "New Team Member",
                    designation: "Educator / Staff",
                    qualification: "",
                    responsibility: "",
                    biography: "",
                    photoLabel: "Staff Photograph",
                    photoSrc: "",
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-md bg-leaf-green px-4 py-2 text-xs font-bold text-white hover:bg-leaf-green-dark"
          >
            <Plus className="h-4 w-4" />
            Add Member
          </button>
        </div>

        <div className="space-y-5">
          {list.map((member, idx) => (
            <div
              key={member.id}
              className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-bold text-forest-teal">
                  {member.name || `Member ${idx + 1}`}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    onChange((p) => ({
                      ...p,
                      [listKey]: p[listKey].filter((_, i) => i !== idx),
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>

              <PhotoField
                label="Portrait Photo"
                value={member.photoSrc}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={onMediaUploaded}
                onChange={(url) =>
                  onChange((p) => {
                    const next = [...p[listKey]];
                    next[idx] = { ...next[idx], photoSrc: url };
                    return { ...p, [listKey]: next };
                  })
                }
              />

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  label="Full Name"
                  value={member.name}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p[listKey]];
                      next[idx] = { ...next[idx], name: val };
                      return { ...p, [listKey]: next };
                    })
                  }
                />
                <TextField
                  label="Designation"
                  value={member.designation}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p[listKey]];
                      next[idx] = { ...next[idx], designation: val };
                      return { ...p, [listKey]: next };
                    })
                  }
                />
                <TextField
                  label="Qualification"
                  value={member.qualification}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p[listKey]];
                      next[idx] = { ...next[idx], qualification: val };
                      return { ...p, [listKey]: next };
                    })
                  }
                />
                <TextField
                  label="Responsibility"
                  value={member.responsibility}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p[listKey]];
                      next[idx] = { ...next[idx], responsibility: val };
                      return { ...p, [listKey]: next };
                    })
                  }
                />
              </div>

              <div className="mt-3">
                <TextAreaField
                  label="Short Biography"
                  rows={2}
                  value={member.biography}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p[listKey]];
                      next[idx] = { ...next[idx], biography: val };
                      return { ...p, [listKey]: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    );
  }

  return (
    <div className="space-y-6">
      <SectionCard
        title="Founders (About Us Page)"
        subtitle="Update founder profiles, portraits, and messages."
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              onChange((p) => ({
                ...p,
                founders: [
                  ...p.founders,
                  {
                    id: `founder-${Date.now()}`,
                    name: "New Founder / Trustee",
                    designation: "",
                    qualifications: "",
                    background: "",
                    message: "",
                    photoLabel: "Founder Portrait",
                    photoSrc: "",
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-md bg-leaf-green px-4 py-2 text-xs font-bold text-white hover:bg-leaf-green-dark"
          >
            <Plus className="h-4 w-4" />
            Add Founder
          </button>
        </div>

        <div className="space-y-5">
          {content.founders.map((founder, idx) => (
            <div
              key={founder.id}
              className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-bold text-forest-teal">
                  {founder.name || `Founder ${idx + 1}`}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    onChange((p) => ({
                      ...p,
                      founders: p.founders.filter((_, i) => i !== idx),
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>

              <PhotoField
                label="Founder Portrait"
                value={founder.photoSrc}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={onMediaUploaded}
                onChange={(url) =>
                  onChange((p) => {
                    const next = [...p.founders];
                    next[idx] = { ...next[idx], photoSrc: url };
                    return { ...p, founders: next };
                  })
                }
              />

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  label="Name"
                  value={founder.name}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.founders];
                      next[idx] = { ...next[idx], name: val };
                      return { ...p, founders: next };
                    })
                  }
                />
                <TextField
                  label="Designation"
                  value={founder.designation}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.founders];
                      next[idx] = { ...next[idx], designation: val };
                      return { ...p, founders: next };
                    })
                  }
                />
                <TextField
                  label="Qualifications"
                  value={founder.qualifications}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.founders];
                      next[idx] = { ...next[idx], qualifications: val };
                      return { ...p, founders: next };
                    })
                  }
                />
              </div>

              <div className="mt-3 space-y-3">
                <TextAreaField
                  label="Background"
                  rows={2}
                  value={founder.background}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.founders];
                      next[idx] = { ...next[idx], background: val };
                      return { ...p, founders: next };
                    })
                  }
                />
                <TextAreaField
                  label="Founder's Message"
                  rows={2}
                  value={founder.message}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.founders];
                      next[idx] = { ...next[idx], message: val };
                      return { ...p, founders: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Principal's Profile (/team page)"
        subtitle="Leadership profile and welcome message."
      >
        <PhotoField
          label="Principal's Portrait"
          value={content.principal.photoSrc}
          mediaLibrary={mediaLibrary}
          onMediaUploaded={onMediaUploaded}
          onChange={(url) =>
            onChange((p) => ({
              ...p,
              principal: { ...p.principal, photoSrc: url },
            }))
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Principal's Name"
            value={content.principal.name}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                principal: { ...p.principal, name: val },
              }))
            }
          />
          <TextField
            label="Designation"
            value={content.principal.designation}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                principal: { ...p.principal, designation: val },
              }))
            }
          />
          <TextField
            label="Qualification"
            value={content.principal.qualification}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                principal: { ...p.principal, qualification: val },
              }))
            }
          />
          <TextField
            label="Responsibility"
            value={content.principal.responsibility}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                principal: { ...p.principal, responsibility: val },
              }))
            }
          />
        </div>

        <TextAreaField
          label="Biography"
          rows={3}
          value={content.principal.biography}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              principal: { ...p.principal, biography: val },
            }))
          }
        />
        <TextAreaField
          label="Principal's Message"
          rows={3}
          value={content.principal.message}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              principal: { ...p.principal, message: val },
            }))
          }
        />
      </SectionCard>

      {renderMemberList(
        "teachingFaculty",
        "Teaching Faculty (/team page)",
        "Add, edit, or remove teaching staff profiles."
      )}

      {renderMemberList(
        "managementTeam",
        "Management & Support Team (/team page)",
        "Add, edit, or remove administration and hostel staff profiles."
      )}
    </div>
  );
}

const EVENT_CATEGORIES: SchoolEventCard["category"][] = [
  "Celebration",
  "Cultural",
  "Academic",
  "Sports & Outdoor",
];

export function ActivitiesAndEventsTab({
  content,
  onChange,
  mediaLibrary,
  onMediaUploaded,
}: TabSectionProps) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Events & Celebrations Cards (/activities)"
        subtitle="Manage school events, dates, summaries, and photos."
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              onChange((p) => ({
                ...p,
                events: [
                  ...p.events,
                  {
                    id: `event-${Date.now()}`,
                    title: "New School Event",
                    category: "Celebration",
                    datePlaceholder: "Academic Term",
                    summary: "",
                    photoLabel: "Event Photograph",
                    photoSrc: "",
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-md bg-leaf-green px-4 py-2 text-xs font-bold text-white hover:bg-leaf-green-dark"
          >
            <Plus className="h-4 w-4" />
            Add Event
          </button>
        </div>

        <div className="space-y-5">
          {content.events.map((event, idx) => (
            <div
              key={event.id}
              className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-bold text-forest-teal">
                  {event.title || `Event ${idx + 1}`}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    onChange((p) => ({
                      ...p,
                      events: p.events.filter((_, i) => i !== idx),
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>

              <PhotoField
                label="Event Photo"
                value={event.photoSrc}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={onMediaUploaded}
                onChange={(url) =>
                  onChange((p) => {
                    const next = [...p.events];
                    next[idx] = { ...next[idx], photoSrc: url };
                    return { ...p, events: next };
                  })
                }
              />

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <TextField
                  label="Event Title"
                  value={event.title}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.events];
                      next[idx] = { ...next[idx], title: val };
                      return { ...p, events: next };
                    })
                  }
                />
                <div>
                  <label className="block text-xs font-bold tracking-wide text-tree-bark uppercase">
                    Category
                  </label>
                  <select
                    value={event.category}
                    onChange={(e) =>
                      onChange((p) => {
                        const next = [...p.events];
                        next[idx] = {
                          ...next[idx],
                          category: e.target.value as SchoolEventCard["category"],
                        };
                        return { ...p, events: next };
                      })
                    }
                    className="mt-1.5 w-full rounded-md border border-warm-ivory-deep bg-white px-3 py-2 text-sm text-ink focus:border-forest-teal focus:outline-none"
                  >
                    {EVENT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <TextField
                  label="Date / Term"
                  value={event.datePlaceholder}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.events];
                      next[idx] = { ...next[idx], datePlaceholder: val };
                      return { ...p, events: next };
                    })
                  }
                />
              </div>

              <div className="mt-3">
                <TextAreaField
                  label="Event Summary"
                  rows={2}
                  value={event.summary}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.events];
                      next[idx] = { ...next[idx], summary: val };
                      return { ...p, events: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Student Development Pillars (/activities)"
        subtitle="Update the 4 co-curricular programme areas and their photographs."
      >
        <div className="space-y-5">
          {content.activityAreas.map((area, idx) => (
            <div
              key={area.id}
              className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-4 sm:p-5"
            >
              <h3 className="font-heading text-base font-bold text-forest-teal">
                {area.title}
              </h3>

              <div className="mt-3">
                <PhotoField
                  label={`${area.title} Photo`}
                  value={area.photoSrc}
                  mediaLibrary={mediaLibrary}
                  onMediaUploaded={onMediaUploaded}
                  onChange={(url) =>
                    onChange((p) => {
                      const next = [...p.activityAreas];
                      next[idx] = { ...next[idx], photoSrc: url };
                      return { ...p, activityAreas: next };
                    })
                  }
                />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  label="Title"
                  value={area.title}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.activityAreas];
                      next[idx] = { ...next[idx], title: val };
                      return { ...p, activityAreas: next };
                    })
                  }
                />
                <TextField
                  label="Subtitle"
                  value={area.subtitle}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.activityAreas];
                      next[idx] = { ...next[idx], subtitle: val };
                      return { ...p, activityAreas: next };
                    })
                  }
                />
              </div>
              <div className="mt-3 space-y-3">
                <TextAreaField
                  label="Description"
                  rows={2}
                  value={area.description}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.activityAreas];
                      next[idx] = { ...next[idx], description: val };
                      return { ...p, activityAreas: next };
                    })
                  }
                />
                <StringListField
                  label="Programme Highlights"
                  items={area.highlights}
                  onChange={(items) =>
                    onChange((p) => {
                      const next = [...p.activityAreas];
                      next[idx] = { ...next[idx], highlights: items };
                      return { ...p, activityAreas: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function AcademicsTab({ content, onChange }: TabSectionProps) {
  const { academicsMeta, classes } = content;

  return (
    <div className="space-y-6">
      <SectionCard
        title="Academic Overview & Curriculum (/academics)"
        subtitle="Update board affiliation note, Kindergarten/Primary summaries, and teaching methodology."
      >
        <TextAreaField
          label="Board & Curriculum Note"
          rows={2}
          value={academicsMeta.affiliationNote}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              academicsMeta: { ...p.academicsMeta, affiliationNote: val },
            }))
          }
        />
        <TextAreaField
          label="Academic Introduction"
          rows={2}
          value={academicsMeta.introduction}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              academicsMeta: { ...p.academicsMeta, introduction: val },
            }))
          }
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextAreaField
            label="Kindergarten Overview (LKG & UKG)"
            rows={3}
            value={academicsMeta.kindergartenOverview}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                academicsMeta: {
                  ...p.academicsMeta,
                  kindergartenOverview: val,
                },
              }))
            }
          />
          <TextAreaField
            label="Primary Overview (1st to 7th Std)"
            rows={3}
            value={academicsMeta.primaryOverview}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                academicsMeta: { ...p.academicsMeta, primaryOverview: val },
              }))
            }
          />
        </div>
        <TextAreaField
          label="Learning Environment"
          rows={2}
          value={academicsMeta.learningEnvironment}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              academicsMeta: { ...p.academicsMeta, learningEnvironment: val },
            }))
          }
        />
        <StringListField
          label="Academic Activities"
          items={academicsMeta.academicActivities}
          addLabel="Add Activity"
          onChange={(items) =>
            onChange((p) => ({
              ...p,
              academicsMeta: { ...p.academicsMeta, academicActivities: items },
            }))
          }
        />
      </SectionCard>

      <SectionCard
        title="Class-Wise Details (LKG to 7th Standard)"
        subtitle="Edit learning goals, subjects, and entry criteria notes per class."
      >
        <div className="space-y-4">
          {classes.map((cls, idx) => (
            <div
              key={cls.id}
              className="rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-4"
            >
              <h3 className="font-heading text-base font-bold text-forest-teal">
                {cls.grade}
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <TextField
                  label="Subjects"
                  value={cls.subjectsPlaceholder}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.classes];
                      next[idx] = { ...next[idx], subjectsPlaceholder: val };
                      return { ...p, classes: next };
                    })
                  }
                />
                <TextField
                  label="Age / Entry Note"
                  value={cls.ageOrFocusPlaceholder}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.classes];
                      next[idx] = { ...next[idx], ageOrFocusPlaceholder: val };
                      return { ...p, classes: next };
                    })
                  }
                />
              </div>
              <div className="mt-3">
                <TextAreaField
                  label="Learning Goals"
                  rows={2}
                  value={cls.learningGoals}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.classes];
                      next[idx] = { ...next[idx], learningGoals: val };
                      return { ...p, classes: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function AdmissionsTab({ content, onChange }: TabSectionProps) {
  const { admissions } = content;

  return (
    <div className="space-y-6">
      <SectionCard
        title="Admissions Guidelines & Fee Info (/admissions)"
        subtitle="Edit admission overview, eligibility, document checklist, process steps, and FAQs."
      >
        <TextAreaField
          label="Admissions Introduction"
          rows={2}
          value={admissions.introduction}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              admissions: { ...p.admissions, introduction: val },
            }))
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {admissions.processSteps.map((step, idx) => (
            <div
              key={step.step}
              className="rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-4 space-y-3"
            >
              <p className="text-xs font-bold text-academic-gold">
                Step {step.step}
              </p>
              <TextField
                label="Step Title"
                value={step.title}
                onChange={(val) =>
                  onChange((p) => {
                    const next = [...p.admissions.processSteps];
                    next[idx] = { ...next[idx], title: val };
                    return {
                      ...p,
                      admissions: { ...p.admissions, processSteps: next },
                    };
                  })
                }
              />
              <TextAreaField
                label="Step Description"
                rows={2}
                value={step.description}
                onChange={(val) =>
                  onChange((p) => {
                    const next = [...p.admissions.processSteps];
                    next[idx] = { ...next[idx], description: val };
                    return {
                      ...p,
                      admissions: { ...p.admissions, processSteps: next },
                    };
                  })
                }
              />
            </div>
          ))}
        </div>

        <StringListField
          label="Eligibility Information"
          items={admissions.eligibilityPlaceholder}
          addLabel="Add Eligibility Rule"
          onChange={(items) =>
            onChange((p) => ({
              ...p,
              admissions: { ...p.admissions, eligibilityPlaceholder: items },
            }))
          }
        />

        <StringListField
          label="Required Documents Checklist"
          items={admissions.requiredDocumentsPlaceholder}
          addLabel="Add Document"
          onChange={(items) =>
            onChange((p) => ({
              ...p,
              admissions: {
                ...p.admissions,
                requiredDocumentsPlaceholder: items,
              },
            }))
          }
        />

        <TextAreaField
          label="Fee Information Notice"
          rows={2}
          value={admissions.feeInfoPlaceholder}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              admissions: { ...p.admissions, feeInfoPlaceholder: val },
            }))
          }
        />
      </SectionCard>

      <SectionCard
        title="Frequently Asked Questions"
        subtitle="Manage parent FAQs shown on the Admissions page."
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              onChange((p) => ({
                ...p,
                admissions: {
                  ...p.admissions,
                  faqs: [
                    ...p.admissions.faqs,
                    { question: "New Question?", answer: "" },
                  ],
                },
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-md bg-leaf-green px-4 py-2 text-xs font-bold text-white hover:bg-leaf-green-dark"
          >
            <Plus className="h-4 w-4" />
            Add FAQ
          </button>
        </div>

        <div className="space-y-4">
          {admissions.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-warm-ivory-deep bg-warm-ivory-soft p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-forest-teal uppercase">
                  FAQ #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange((p) => ({
                      ...p,
                      admissions: {
                        ...p.admissions,
                        faqs: p.admissions.faqs.filter((_, i) => i !== idx),
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
              <TextField
                label="Question"
                value={faq.question}
                onChange={(val) =>
                  onChange((p) => {
                    const next = [...p.admissions.faqs];
                    next[idx] = { ...next[idx], question: val };
                    return { ...p, admissions: { ...p.admissions, faqs: next } };
                  })
                }
              />
              <TextAreaField
                label="Answer"
                rows={2}
                value={faq.answer}
                onChange={(val) =>
                  onChange((p) => {
                    const next = [...p.admissions.faqs];
                    next[idx] = { ...next[idx], answer: val };
                    return { ...p, admissions: { ...p.admissions, faqs: next } };
                  })
                }
              />
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
