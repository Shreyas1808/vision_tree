"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Loader2, Lock } from "lucide-react";

interface AdminLoginProps {
  configured: boolean;
}

export function AdminLogin({ configured }: AdminLoginProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setError(data.message || "Unable to sign in.");
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <div className="rounded-xl border border-academic-gold/40 bg-white p-7 shadow-sm sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-forest-teal text-academic-gold-light">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>

          <p className="mt-4 text-xs font-bold tracking-[0.18em] text-leaf-green-dark uppercase">
            Vision Tree Management
          </p>
          <h1 className="font-heading mt-1 text-2xl font-bold text-forest-teal">
            Website Admin Panel
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Sign in with the school management password to update campus
            photographs, contact details, faculty profiles, and page content.
          </p>

          {!configured && (
            <div className="mt-5 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
              Admin authentication is not configured for production. Set{" "}
              <code className="font-mono font-bold">ADMIN_PASSWORD</code> and{" "}
              <code className="font-mono font-bold">ADMIN_SESSION_SECRET</code>{" "}
              in your environment variables.
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold tracking-wider text-tree-bark uppercase"
              >
                Management Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-md border border-warm-ivory-deep bg-warm-ivory-soft px-3.5 py-2.5 pr-10 text-sm text-ink focus:border-forest-teal focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-2 flex items-center px-1.5 text-ink-muted hover:text-forest-teal"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || !configured}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-forest-teal px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-forest-teal-light disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? "Signing In..." : "Sign In to Admin Panel"}
            </button>
          </form>

          <div className="mt-6 border-t border-warm-ivory-deep pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-teal hover:text-leaf-green-dark"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to School Website
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
