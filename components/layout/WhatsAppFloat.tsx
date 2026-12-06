"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, X } from "lucide-react";
import { schoolInfo } from "@/data/school";

interface WhatsAppFloatProps {
  whatsappDigits?: string;
}

export function WhatsAppFloat({
  whatsappDigits: configuredDigits,
}: WhatsAppFloatProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const whatsappDigits = (
    configuredDigits ?? schoolInfo.contact.whatsappDigits
  ).replace(/\D/g, "");

  if (whatsappDigits) {
    const waUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
      "Hello, I would like to enquire about admissions at Vision Tree Residential School & College."
    )}`;

    return (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-leaf-green px-4 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02] hover:bg-leaf-green-dark"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2">
      {infoOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp Status"
          className="w-72 rounded-lg border border-academic-gold/40 bg-white p-4 text-sm text-ink shadow-lg"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="font-heading font-bold text-forest-teal">
              WhatsApp Enquiry Standby
            </p>
            <button
              type="button"
              onClick={() => setInfoOpen(false)}
              aria-label="Close WhatsApp notice"
              className="rounded p-0.5 text-ink-muted hover:bg-warm-ivory"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            Direct WhatsApp chat will activate as soon as the official school
            WhatsApp number is provided. In the meantime, please use our
            Admission or Contact enquiry form.
          </p>
          <Link
            href="/admissions#enquiry-form"
            onClick={() => setInfoOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center rounded bg-forest-teal px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-forest-teal-light"
          >
            Go to Admission Enquiry
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => setInfoOpen((prev) => !prev)}
        aria-expanded={infoOpen}
        aria-label="WhatsApp Enquiry Information"
        className="inline-flex items-center gap-2 rounded-full border border-academic-gold/50 bg-forest-teal px-4 py-3 text-xs font-semibold text-warm-ivory shadow-md transition-colors hover:bg-forest-teal-light"
      >
        <MessageCircle className="h-4 w-4 text-academic-gold-light" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp [Standby]</span>
      </button>
    </div>
  );
}
