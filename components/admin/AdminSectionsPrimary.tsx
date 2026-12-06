"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { MediaAsset, PagePhotos, SiteContent } from "@/lib/cms";
import { galleryCategories, type GalleryCategory } from "@/data/gallery";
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

export function SchoolInfoTab({ content, onChange }: TabSectionProps) {
  const { school, visionMissionValues } = content;

  return (
    <div className="space-y-6">
      <SectionCard
        title="School Identity & Hero Text"
        subtitle="Displayed across the header, hero banner, footer, and About page."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField
            label="Full School Name"
            value={school.name}
            onChange={(val) =>
              onChange((p) => ({ ...p, school: { ...p.school, name: val } }))
            }
          />
          <TextField
            label="Parent Group / Trust Name"
            value={school.groupName}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: { ...p.school, groupName: val },
              }))
            }
          />
          <TextField
            label="Hero Headline (Tagline)"
            value={school.tagline}
            onChange={(val) =>
              onChange((p) => ({ ...p, school: { ...p.school, tagline: val } }))
            }
          />
          <TextField
            label="Short Location Line"
            value={school.locationShort}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: { ...p.school, locationShort: val },
              }))
            }
          />
          <TextField
            label="Established Year"
            value={school.establishedYear}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: { ...p.school, establishedYear: val },
              }))
            }
          />
          <TextField
            label="Board / Affiliation"
            value={school.affiliation}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: { ...p.school, affiliation: val },
              }))
            }
          />
        </div>

        <TextAreaField
          label="Hero Supporting Text"
          rows={2}
          value={school.heroSupportingText}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              school: { ...p.school, heroSupportingText: val },
            }))
          }
        />
      </SectionCard>

      <SectionCard
        title="Official Contact Details & Map"
        subtitle="Updates Contact Us, Home page contact cards, Footer, and WhatsApp floating button."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField
            label="Official Phone Number"
            value={school.contact.phone}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: {
                  ...p.school,
                  contact: { ...p.school.contact, phone: val },
                },
              }))
            }
          />
          <TextField
            label="Official WhatsApp Display"
            value={school.contact.whatsapp}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: {
                  ...p.school,
                  contact: { ...p.school.contact, whatsapp: val },
                },
              }))
            }
          />
          <TextField
            label="WhatsApp Chat Digits (International, no +)"
            hint="e.g. 919845202586 — Activates the live floating WhatsApp button when filled."
            value={school.contact.whatsappDigits}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: {
                  ...p.school,
                  contact: { ...p.school.contact, whatsappDigits: val },
                },
              }))
            }
          />
          <TextField
            label="Official Email Address"
            value={school.contact.email}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: {
                  ...p.school,
                  contact: { ...p.school.contact, email: val },
                },
              }))
            }
          />
          <TextField
            label="Office Working Hours"
            value={school.contact.workingHours}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: {
                  ...p.school,
                  contact: { ...p.school.contact, workingHours: val },
                },
              }))
            }
          />
          <TextField
            label="Google Maps Directions Link"
            value={school.googleMapsUrl}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                school: { ...p.school, googleMapsUrl: val },
              }))
            }
          />
        </div>

        <StringListField
          label="Campus Address Lines"
          items={school.addressLines}
          addLabel="Add Address Line"
          onChange={(lines) =>
            onChange((p) => ({
              ...p,
              school: { ...p.school, addressLines: lines },
            }))
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {school.socialLinks.map((social, idx) => (
            <TextField
              key={social.label}
              label={`${social.label} URL`}
              placeholder={social.placeholder}
              value={social.url}
              onChange={(val) =>
                onChange((p) => {
                  const next = [...p.school.socialLinks];
                  next[idx] = { ...next[idx], url: val };
                  return { ...p, school: { ...p.school, socialLinks: next } };
                })
              }
            />
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Vision, Mission & Institutional Story"
        subtitle="Displayed on Home and About Us pages."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextAreaField
            label="Vision Statement"
            rows={3}
            value={visionMissionValues.vision}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                visionMissionValues: { ...p.visionMissionValues, vision: val },
              }))
            }
          />
          <TextAreaField
            label="Mission Statement"
            rows={3}
            value={visionMissionValues.mission}
            onChange={(val) =>
              onChange((p) => ({
                ...p,
                visionMissionValues: { ...p.visionMissionValues, mission: val },
              }))
            }
          />
        </div>

        <TextAreaField
          label="About the Institution"
          rows={3}
          value={visionMissionValues.storySections.aboutInstitution}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              visionMissionValues: {
                ...p.visionMissionValues,
                storySections: {
                  ...p.visionMissionValues.storySections,
                  aboutInstitution: val,
                },
              },
            }))
          }
        />
        <TextAreaField
          label="Our Story"
          rows={3}
          value={visionMissionValues.storySections.ourStory}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              visionMissionValues: {
                ...p.visionMissionValues,
                storySections: {
                  ...p.visionMissionValues.storySections,
                  ourStory: val,
                },
              },
            }))
          }
        />
        <TextAreaField
          label="History of the Institution"
          rows={3}
          value={visionMissionValues.storySections.history}
          onChange={(val) =>
            onChange((p) => ({
              ...p,
              visionMissionValues: {
                ...p.visionMissionValues,
                storySections: {
                  ...p.visionMissionValues.storySections,
                  history: val,
                },
              },
            }))
          }
        />
      </SectionCard>
    </div>
  );
}

const PAGE_PHOTO_SLOTS: {
  key: keyof PagePhotos;
  label: string;
  description: string;
}[] = [
  {
    key: "homeHero",
    label: "Home Hero Background",
    description: "Full-width campus background behind the main Home headline.",
  },
  {
    key: "homeWelcome",
    label: "Home — Welcome to Vision Tree",
    description: "Photo next to the introduction section on the Home page.",
  },
  {
    key: "homeActivities",
    label: "Home — Activities & Holistic Growth",
    description: "Photo next to Student Development on the Home page.",
  },
  {
    key: "aboutCampus",
    label: "About Us — Campus Overview Photo",
    description: "Main campus photo shown on the About Us page.",
  },
  {
    key: "academicsIntro",
    label: "Academics — Classroom Introduction Photo",
    description: "Top classroom photo on the Academics page.",
  },
  {
    key: "academicsPrimary",
    label: "Academics — Primary Classroom Photo",
    description: "Photo inside the Primary Education card on Academics.",
  },
  {
    key: "academicsComputerLab",
    label: "Academics — Learning Environment Photo",
    description: "Photo inside the Learning Environment card on Academics.",
  },
  {
    key: "activitiesOverview",
    label: "Activities — Overview Photo",
    description: "Top student activities photo on the Activities & Events page.",
  },
  {
    key: "activitiesEvent1",
    label: "Activities — Event Gallery Preview 1",
    description: "First preview slot at the bottom of Activities & Events.",
  },
  {
    key: "activitiesEvent2",
    label: "Activities — Event Gallery Preview 2",
    description: "Second preview slot at the bottom of Activities & Events.",
  },
  {
    key: "activitiesEvent3",
    label: "Activities — Event Gallery Preview 3",
    description: "Third preview slot at the bottom of Activities & Events.",
  },
];

export function PagePhotosTab({
  content,
  onChange,
  mediaLibrary,
  onMediaUploaded,
}: TabSectionProps) {
  return (
    <SectionCard
      title="Website Page Photos"
      subtitle="Upload new photos or choose existing campus photos for banners and page sections."
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {PAGE_PHOTO_SLOTS.map((slot) => (
          <PhotoField
            key={slot.key}
            label={slot.label}
            description={slot.description}
            value={content.pagePhotos[slot.key]}
            mediaLibrary={mediaLibrary}
            onMediaUploaded={onMediaUploaded}
            onChange={(url) =>
              onChange((p) => ({
                ...p,
                pagePhotos: { ...p.pagePhotos, [slot.key]: url },
              }))
            }
          />
        ))}
      </div>
    </SectionCard>
  );
}

const GALLERY_CATEGORY_OPTIONS = galleryCategories.filter(
  (c): c is Exclude<GalleryCategory, "All"> => c !== "All"
);

export function GalleryTab({
  content,
  onChange,
  mediaLibrary,
  onMediaUploaded,
}: TabSectionProps) {
  const { gallery } = content;

  function addItem() {
    const id = `gal-${Date.now()}`;
    onChange((p) => ({
      ...p,
      gallery: [
        ...p.gallery,
        {
          id,
          title: "New Campus Photo",
          category: "Campus",
          caption: "",
          altPlaceholder: "Vision Tree Residential School & College campus photo",
          aspectRatio: "4/3",
          src: "",
        },
      ],
    }));
  }

  function moveItem(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= gallery.length) return;
    onChange((p) => {
      const next = [...p.gallery];
      const [moved] = next.splice(idx, 1);
      next.splice(target, 0, moved);
      return { ...p, gallery: next };
    });
  }

  return (
    <SectionCard
      title="School Gallery Photos"
      subtitle="Add, reorder, update, or remove photographs shown on /gallery."
    >
      <div className="flex justify-end">
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1.5 rounded-md bg-leaf-green px-4 py-2 text-xs font-bold text-white hover:bg-leaf-green-dark"
        >
          <Plus className="h-4 w-4" />
          Add Gallery Photo Slot
        </button>
      </div>

      <div className="space-y-5">
        {gallery.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-4 sm:p-5"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-forest-teal uppercase">
                #{idx + 1} — {item.title || "Untitled Photo"}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveItem(idx, -1)}
                  aria-label="Move up"
                  className="rounded border border-warm-ivory-deep bg-white p-1.5 text-forest-teal hover:bg-warm-ivory disabled:opacity-40"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === gallery.length - 1}
                  onClick={() => moveItem(idx, 1)}
                  aria-label="Move down"
                  className="rounded border border-warm-ivory-deep bg-white p-1.5 text-forest-teal hover:bg-warm-ivory disabled:opacity-40"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChange((p) => ({
                      ...p,
                      gallery: p.gallery.filter((_, i) => i !== idx),
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>

            <PhotoField
              label="Gallery Image"
              value={item.src}
              mediaLibrary={mediaLibrary}
              onMediaUploaded={onMediaUploaded}
              onChange={(url) =>
                onChange((p) => {
                  const next = [...p.gallery];
                  next[idx] = { ...next[idx], src: url };
                  return { ...p, gallery: next };
                })
              }
            />

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField
                label="Title"
                value={item.title}
                onChange={(val) =>
                  onChange((p) => {
                    const next = [...p.gallery];
                    next[idx] = { ...next[idx], title: val };
                    return { ...p, gallery: next };
                  })
                }
              />
              <div>
                <label className="block text-xs font-bold tracking-wide text-tree-bark uppercase">
                  Category Tag
                </label>
                <select
                  value={item.category}
                  onChange={(e) =>
                    onChange((p) => {
                      const next = [...p.gallery];
                      next[idx] = {
                        ...next[idx],
                        category: e.target.value as Exclude<
                          GalleryCategory,
                          "All"
                        >,
                      };
                      return { ...p, gallery: next };
                    })
                  }
                  className="mt-1.5 w-full rounded-md border border-warm-ivory-deep bg-white px-3 py-2 text-sm text-ink focus:border-forest-teal focus:outline-none"
                >
                  {GALLERY_CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-3">
              <TextAreaField
                label="Caption"
                rows={2}
                value={item.caption}
                onChange={(val) =>
                  onChange((p) => {
                    const next = [...p.gallery];
                    next[idx] = { ...next[idx], caption: val };
                    return { ...p, gallery: next };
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

export function FacilitiesTab({
  content,
  onChange,
  mediaLibrary,
  onMediaUploaded,
}: TabSectionProps) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Campus Facilities"
        subtitle="Displayed on both the Home page and /facilities."
      >
        <div className="space-y-6">
          {content.facilities.map((facility, idx) => (
            <div
              key={facility.id}
              className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-4 sm:p-5"
            >
              <h3 className="font-heading text-lg font-bold text-forest-teal">
                {facility.title}
              </h3>

              <div className="mt-3">
                <PhotoField
                  label={`${facility.title} Photo`}
                  value={facility.photoSrc}
                  mediaLibrary={mediaLibrary}
                  onMediaUploaded={onMediaUploaded}
                  onChange={(url) =>
                    onChange((p) => {
                      const next = [...p.facilities];
                      next[idx] = { ...next[idx], photoSrc: url };
                      return { ...p, facilities: next };
                    })
                  }
                />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4">
                <TextField
                  label="Facility Title"
                  value={facility.title}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.facilities];
                      next[idx] = { ...next[idx], title: val };
                      return { ...p, facilities: next };
                    })
                  }
                />
                <TextAreaField
                  label="Short Description"
                  rows={2}
                  value={facility.shortDescription}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.facilities];
                      next[idx] = { ...next[idx], shortDescription: val };
                      return { ...p, facilities: next };
                    })
                  }
                />
                <TextAreaField
                  label="Detailed Description"
                  rows={2}
                  value={facility.detailedDescription}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.facilities];
                      next[idx] = { ...next[idx], detailedDescription: val };
                      return { ...p, facilities: next };
                    })
                  }
                />
                <StringListField
                  label="Highlights"
                  items={facility.highlights}
                  addLabel="Add Highlight"
                  onChange={(items) =>
                    onChange((p) => {
                      const next = [...p.facilities];
                      next[idx] = { ...next[idx], highlights: items };
                      return { ...p, facilities: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Residential Hostels (Boys' & Girls')"
        subtitle="Displayed on Home page and /facilities."
      >
        <div className="space-y-6">
          {content.hostels.map((hostel, idx) => (
            <div
              key={hostel.id}
              className="rounded-xl border border-warm-ivory-deep bg-warm-ivory-soft p-4 sm:p-5"
            >
              <h3 className="font-heading text-lg font-bold text-forest-teal">
                {hostel.title}
              </h3>

              <div className="mt-3">
                <PhotoField
                  label={`${hostel.title} Photo (/facilities page)`}
                  value={hostel.photoSrc}
                  mediaLibrary={mediaLibrary}
                  onMediaUploaded={onMediaUploaded}
                  onChange={(url) =>
                    onChange((p) => {
                      const next = [...p.hostels];
                      next[idx] = { ...next[idx], photoSrc: url };
                      return { ...p, hostels: next };
                    })
                  }
                />
              </div>

              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <TextField
                    label="Title"
                    value={hostel.title}
                    onChange={(val) =>
                      onChange((p) => {
                        const next = [...p.hostels];
                        next[idx] = { ...next[idx], title: val };
                        return { ...p, hostels: next };
                      })
                    }
                  />
                  <TextField
                    label="Subtitle"
                    value={hostel.subtitle}
                    onChange={(val) =>
                      onChange((p) => {
                        const next = [...p.hostels];
                        next[idx] = { ...next[idx], subtitle: val };
                        return { ...p, hostels: next };
                      })
                    }
                  />
                </div>
                <TextAreaField
                  label="Introduction"
                  rows={2}
                  value={hostel.introduction}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.hostels];
                      next[idx] = { ...next[idx], introduction: val };
                      return { ...p, hostels: next };
                    })
                  }
                />
                <TextAreaField
                  label="Accommodation Details"
                  rows={2}
                  value={hostel.accommodationPlaceholder}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.hostels];
                      next[idx] = {
                        ...next[idx],
                        accommodationPlaceholder: val,
                      };
                      return { ...p, hostels: next };
                    })
                  }
                />
                <TextAreaField
                  label="Daily Routine"
                  rows={2}
                  value={hostel.dailyRoutinePlaceholder}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.hostels];
                      next[idx] = {
                        ...next[idx],
                        dailyRoutinePlaceholder: val,
                      };
                      return { ...p, hostels: next };
                    })
                  }
                />
                <TextAreaField
                  label="Supervision Guidelines"
                  rows={2}
                  value={hostel.supervisionPlaceholder}
                  onChange={(val) =>
                    onChange((p) => {
                      const next = [...p.hostels];
                      next[idx] = {
                        ...next[idx],
                        supervisionPlaceholder: val,
                      };
                      return { ...p, hostels: next };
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
