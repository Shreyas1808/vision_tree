"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Home,
  ImageIcon,
  Images,
  Loader2,
  LogOut,
  RotateCcw,
  Save,
  Users,
} from "lucide-react";
import type { MediaAsset, SiteContent } from "@/lib/cms";
import {
  FacilitiesTab,
  GalleryTab,
  PagePhotosTab,
  SchoolInfoTab,
} from "@/components/admin/AdminSectionsPrimary";
import {
  AcademicsTab,
  ActivitiesAndEventsTab,
  AdmissionsTab,
  TeamAndFoundersTab,
} from "@/components/admin/AdminSectionsSecondary";

interface AdminDashboardProps {
  initialContent: SiteContent;
  initialMedia: MediaAsset[];
}

type TabId =
  | "school"
  | "pagePhotos"
  | "gallery"
  | "facilities"
  | "team"
  | "activities"
  | "academics"
  | "admissions";

const TABS: {
  id: TabId;
  label: string;
  previewPath: string;
  resetSection?: keyof SiteContent;
  icon: typeof Building2;
}[] = [
  {
    id: "school",
    label: "School Info & Contact",
    previewPath: "/contact",
    resetSection: "school",
    icon: Building2,
  },
  {
    id: "pagePhotos",
    label: "Page Photos",
    previewPath: "/",
    resetSection: "pagePhotos",
    icon: ImageIcon,
  },
  {
    id: "gallery",
    label: "Gallery",
    previewPath: "/gallery",
    resetSection: "gallery",
    icon: Images,
  },
  {
    id: "facilities",
    label: "Facilities & Hostels",
    previewPath: "/facilities",
    resetSection: "facilities",
    icon: Home,
  },
  {
    id: "team",
    label: "Team & Founders",
    previewPath: "/team",
    icon: Users,
  },
  {
    id: "activities",
    label: "Activities & Events",
    previewPath: "/activities",
    resetSection: "events",
    icon: Calendar,
  },
  {
    id: "academics",
    label: "Academics",
    previewPath: "/academics",
    resetSection: "classes",
    icon: BookOpen,
  },
  {
    id: "admissions",
    label: "Admissions",
    previewPath: "/admissions",
    resetSection: "admissions",
    icon: ClipboardList,
  },
];

export function AdminDashboard({
  initialContent,
  initialMedia,
}: AdminDashboardProps) {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(() =>
    JSON.stringify(initialContent)
  );
  const [mediaLibrary, setMediaLibrary] = useState<MediaAsset[]>(initialMedia);
  const [activeTab, setActiveTab] = useState<TabId>("school");
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const isDirty = useMemo(
    () => JSON.stringify(content) !== savedSnapshot,
    [content, savedSnapshot]
  );

  useEffect(() => {
    if (!isDirty) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  const currentTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];

  async function handleSave() {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        content?: SiteContent;
        message?: string;
      };

      if (res.status === 401) {
        router.refresh();
        return;
      }

      if (!res.ok || !data.ok || !data.content) {
        setStatusMessage({
          type: "error",
          text: data.message || "Failed to save changes.",
        });
        return;
      }

      setContent(data.content);
      setSavedSnapshot(JSON.stringify(data.content));
      setStatusMessage({
        type: "success",
        text: "All changes saved and published to the live website.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while saving changes.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleResetSection(section?: keyof SiteContent) {
    const label = section ? `"${currentTabMeta.label}"` : "all sections";
    if (
      !window.confirm(
        `Reset ${label} back to the original codebase defaults? Any custom edits in that section will be replaced.`
      )
    ) {
      return;
    }

    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset", section }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        content?: SiteContent;
        message?: string;
      };
      if (!res.ok || !data.ok || !data.content) {
        setStatusMessage({
          type: "error",
          text: data.message || "Unable to reset section.",
        });
        return;
      }
      setContent(data.content);
      setSavedSnapshot(JSON.stringify(data.content));
      setStatusMessage({
        type: "success",
        text: data.message || "Section restored to defaults.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while resetting section.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="min-h-[80vh] bg-warm-ivory pb-16">
      {/* Admin Top Workspace Bar */}
      <div className="border-b border-academic-gold/35 bg-white shadow-xs">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-leaf-green-dark uppercase">
              School Management Console
            </p>
            <h1 className="font-heading text-2xl font-bold text-forest-teal">
              Vision Tree Website Editor
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isDirty ? (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                Unsaved changes
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-leaf-green/12 px-3 py-1 text-xs font-bold text-leaf-green-dark">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Published
              </span>
            )}

            <Link
              href={currentTabMeta.previewPath}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-md border border-forest-teal/35 bg-white px-3.5 py-2 text-xs font-bold text-forest-teal hover:bg-warm-ivory"
            >
              View Page
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              disabled={saving || !isDirty}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-md bg-academic-gold px-4 py-2 text-xs font-bold text-forest-teal-dark shadow-xs transition-colors hover:bg-academic-gold-light disabled:cursor-not-allowed disabled:opacity-55"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {saving ? "Saving..." : "Save & Publish"}
            </button>

            <button
              type="button"
              disabled={loggingOut}
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md border border-warm-ivory-deep bg-warm-ivory-soft px-3 py-2 text-xs font-semibold text-tree-bark hover:bg-warm-ivory"
            >
              <LogOut className="h-3.5 w-3.5" />
              Log Out
            </button>
          </div>
        </div>
      </div>

      {/* Status Toast */}
      {statusMessage && (
        <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="status"
            className={`rounded-lg border px-4 py-3 text-sm font-medium ${
              statusMessage.type === "success"
                ? "border-leaf-green/40 bg-white text-leaf-green-dark"
                : "border-red-300 bg-red-50 text-red-800"
            }`}
          >
            {statusMessage.text}
          </div>
        </div>
      )}

      {/* Main Content Layout */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Admin Sections"
              className="flex gap-1.5 overflow-x-auto rounded-xl border border-academic-gold/30 bg-white p-2 shadow-xs lg:flex-col"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-xs font-bold transition-colors sm:text-sm ${
                      active
                        ? "bg-forest-teal text-white shadow-xs"
                        : "text-forest-teal hover:bg-warm-ivory-soft"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-academic-gold-light" : "text-leaf-green-dark"
                      }`}
                    />
                    <span className="whitespace-nowrap">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {currentTabMeta.resetSection && (
              <div className="mt-4 hidden rounded-xl border border-warm-ivory-deep bg-white p-4 lg:block">
                <p className="text-xs font-bold text-tree-bark">
                  Section Recovery
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                  Restore {currentTabMeta.label} to its original defaults.
                </p>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    handleResetSection(currentTabMeta.resetSection)
                  }
                  className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-warm-ivory-deep bg-warm-ivory-soft px-3 py-1.5 text-xs font-semibold text-tree-bark hover:bg-warm-ivory"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Section
                </button>
              </div>
            )}
          </aside>

          {/* Active Tab Editor */}
          <div className="lg:col-span-9">
            {activeTab === "school" && (
              <SchoolInfoTab
                content={content}
                onChange={setContent}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={setMediaLibrary}
              />
            )}
            {activeTab === "pagePhotos" && (
              <PagePhotosTab
                content={content}
                onChange={setContent}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={setMediaLibrary}
              />
            )}
            {activeTab === "gallery" && (
              <GalleryTab
                content={content}
                onChange={setContent}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={setMediaLibrary}
              />
            )}
            {activeTab === "facilities" && (
              <FacilitiesTab
                content={content}
                onChange={setContent}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={setMediaLibrary}
              />
            )}
            {activeTab === "team" && (
              <TeamAndFoundersTab
                content={content}
                onChange={setContent}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={setMediaLibrary}
              />
            )}
            {activeTab === "activities" && (
              <ActivitiesAndEventsTab
                content={content}
                onChange={setContent}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={setMediaLibrary}
              />
            )}
            {activeTab === "academics" && (
              <AcademicsTab
                content={content}
                onChange={setContent}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={setMediaLibrary}
              />
            )}
            {activeTab === "admissions" && (
              <AdmissionsTab
                content={content}
                onChange={setContent}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={setMediaLibrary}
              />
            )}

            {/* Bottom Save Action */}
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={saving || !isDirty}
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-md bg-forest-teal px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-forest-teal-light disabled:cursor-not-allowed disabled:opacity-55"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? "Saving Changes..." : "Save & Publish Changes"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
