"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, X } from "lucide-react";
import { navigationLinks, schoolInfo as defaultSchoolInfo } from "@/data/school";
import type { SiteContent } from "@/lib/cms";
import { SchoolLogo } from "@/components/layout/SchoolLogo";

interface HeaderProps {
  logoPath: string | null;
  school?: SiteContent["school"];
}

export function Header({ logoPath, school = defaultSchoolInfo }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-academic-gold/35 bg-forest-teal text-white shadow-sm">
      {/* Institutional top strip */}
      <div className="border-b border-white/10 bg-forest-teal-dark text-xs text-warm-ivory/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="truncate font-medium tracking-wide">
            {school.groupName}
          </p>
          <a
            href={school.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-warm-ivory/85 transition-colors hover:text-academic-gold-light sm:inline-flex"
          >
            <MapPin className="h-3.5 w-3.5 text-academic-gold" aria-hidden="true" />
            <span>{school.locationShort}</span>
          </a>
        </div>
      </div>

      {/* Main sticky bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 focus-visible:rounded-md"
        >
          <SchoolLogo logoPath={logoPath} size="sm" variant="on-dark" />
          <div className="min-w-0">
            <span className="font-heading block truncate text-base font-bold tracking-tight text-white sm:text-lg">
              Vision Tree
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wider text-warm-ivory/80 uppercase">
              Residential School &amp; College
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {navigationLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-white/10 text-academic-gold-light"
                    : "text-warm-ivory/90 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/admissions#enquiry-form"
            className="ml-2 inline-flex shrink-0 items-center rounded-md bg-academic-gold px-3.5 py-2 text-[13px] font-bold whitespace-nowrap text-forest-teal-dark transition-colors hover:bg-academic-gold-light"
          >
            Admission Enquiry
          </Link>
        </nav>

        {/* Tablet/Mobile actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href="/admissions#enquiry-form"
            className="hidden rounded-md bg-academic-gold px-3.5 py-2 text-xs font-bold text-forest-teal-dark transition-colors hover:bg-academic-gold-light sm:inline-flex"
          >
            Admission Enquiry
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-white/15 bg-forest-teal-dark px-4 pb-5 pt-3 xl:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {navigationLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-white/10 text-academic-gold-light"
                      : "text-warm-ivory/90 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/admissions#enquiry-form"
                className="flex w-full items-center justify-center rounded-md bg-academic-gold px-4 py-3 text-sm font-bold text-forest-teal-dark transition-colors hover:bg-academic-gold-light"
              >
                Admission Enquiry
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
