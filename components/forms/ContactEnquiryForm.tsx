"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2, Info, Send } from "lucide-react";

interface ContactFormState {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

type FieldErrors = Partial<Record<keyof ContactFormState, string>>;

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "pending-config"; message: string }
  | { type: "error"; message: string };

const initialState: ContactFormState = {
  fullName: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactEnquiryForm() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = form.phone.replace(/[\s\-+()]/g, "");
    const normalizedPhone =
      digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) {
      nextErrors.subject = "Please enter a subject for your message.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please write a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields and try again.",
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (response.ok && data.submitted === true) {
        setStatus({ type: "success", message: data.message });
        setForm(initialState);
      } else if (response.status === 503 && data.configured === false) {
        setStatus({ type: "pending-config", message: data.message });
      } else {
        setStatus({
          type: "error",
          message: data.message || "Unable to send your message right now.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error while contacting the server. Please try again.",
      });
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-forest-teal focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-academic-gold/35 bg-white p-6 shadow-xs sm:p-8"
    >
      <h3 className="font-heading text-2xl font-bold text-forest-teal">
        Send Us a Message
      </h3>
      <p className="mt-1 text-sm text-ink-muted">
        Use this form for general enquiries regarding school visits, transport, or
        academics.
      </p>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-forest-teal"
          >
            Your Name <span className="text-tree-bark">*</span>
          </label>
          <input
            id="contact-name"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => {
              setForm({ ...form, fullName: e.target.value });
              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
            }}
            placeholder="Enter your full name"
            className={`${inputBase} ${
              errors.fullName ? "border-red-600" : "border-warm-ivory-deep"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-forest-teal"
          >
            Phone Number <span className="text-tree-bark">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: undefined });
            }}
            placeholder="10-digit mobile number"
            className={`${inputBase} ${
              errors.phone ? "border-red-600" : "border-warm-ivory-deep"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-forest-teal"
          >
            Email Address <span className="text-tree-bark">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="you@example.com"
            className={`${inputBase} ${
              errors.email ? "border-red-600" : "border-warm-ivory-deep"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-semibold text-forest-teal"
          >
            Subject <span className="text-tree-bark">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => {
              setForm({ ...form, subject: e.target.value });
              if (errors.subject) setErrors({ ...errors, subject: undefined });
            }}
            placeholder="e.g., Campus Visit / General Enquiry"
            className={`${inputBase} ${
              errors.subject ? "border-red-600" : "border-warm-ivory-deep"
            }`}
          />
          {errors.subject && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.subject}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-forest-teal"
        >
          Message <span className="text-tree-bark">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => {
            setForm({ ...form, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="How may the school office assist you?"
          className={`${inputBase} ${
            errors.message ? "border-red-600" : "border-warm-ivory-deep"
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
        )}
      </div>

      {status.type === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-lg border border-leaf-green bg-leaf-green/10 p-4 text-sm text-forest-teal"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-green-dark" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      )}

      {status.type === "pending-config" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-lg border border-academic-gold bg-warm-ivory p-4 text-sm text-tree-bark"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-academic-gold" aria-hidden="true" />
          <div>
            <p className="font-bold">
              Message Validated — Official Delivery Channel Pending Setup
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              {status.message}
            </p>
          </div>
        </div>
      )}

      {status.type === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={status.type === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-forest-teal px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-forest-teal-light disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status.type === "submitting" ? "Validating..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
