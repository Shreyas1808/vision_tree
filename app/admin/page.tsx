import type { Metadata } from "next";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { getSiteContent, listAvailableMedia } from "@/lib/cms";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminLogin } from "@/components/admin/AdminLogin";

export const metadata: Metadata = {
  title: "Management Admin",
  description: "School management portal for updating website photos and information.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLogin configured={isAdminConfigured()} />;
  }

  const [content, media] = await Promise.all([
    getSiteContent(),
    listAvailableMedia(),
  ]);

  return <AdminDashboard initialContent={content} initialMedia={media} />;
}
