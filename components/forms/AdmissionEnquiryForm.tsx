"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2, Info, Send } from "lucide-react";
import { admissionClassOptions } from "@/data/academics";

interface FormState {
  parentName: string;
  studentName: string;
  applyingClass: string;
  phone: string;
  email: string;
  boardingType: "Residential" | "Day Scholar" | "";
  message: string;
  website: string; // Honeypot field for spam protection
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "pending-config"; message: string }
  | { type: "error"; message: string };

const initialForm: FormState = {
  parentName: "",
  studentName: "",
  applyingClass: "",
  phone: "",
  email: "",
  boardingType: "",
  message: "",
  website: "",
};

export function AdmissionEnquiryForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (!form.parentName.trim() || form.parentName.trim().length < 2) {
      nextErrors.parentName = "Please enter the parent or guardian's full name.";
    }
    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      nextErrors.studentName = "Please enter the student's full name.";
    }
    if (!form.applyingClass) {
      nextErrors.applyingClass = "Please select the class you are applying for.";
    }

    const digits = form.phone.replace(/[\s\-+()]/g, "");
    const normalizedPhone =
      digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone =
        "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.boardingType) {
      nextErrors.boardingType =
        "Please choose Residential or Day Scholar preference.";
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        "Please provide a brief enquiry message (at least 10 characters).";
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
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (response.ok && data.submitted === true) {
        setStatus({ type: "success", message: data.message });
        setForm(initialForm);
      } else if (response.status === 503 && data.configured === false) {
        setStatus({ type: "pending-config", message: data.message });
      } else {
        setStatus({
          type: "error",
          message:
            data.message || "Unable to process your enquiry right now. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while reaching the enquiry endpoint. Please try again shortly.",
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
      <div className="mb-6 border-b border-warm-ivory-deep pb-4">
        <h3 className="font-heading text-2xl font-bold text-forest-teal">
          Admission Enquiry Form
        </h3>
        <p className="mt-1 text-sm text-ink-muted">
          Fields marked with <span className="font-bold text-tree-bark">*</span>{" "}
          are required.
        </p>
      </div>

      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="adm-website">Website</label>
        <input
          id="adm-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="adm-parent-name"
            className="block text-sm font-semibold text-forest-teal"
          >
            Parent / Guardian Name <span className="text-tree-bark">*</span>
          </label>
          <input
            id="adm-parent-name"
            name="parentName"
            type="text"
            required
            aria-invalid={Boolean(errors.parentName)}
            aria-describedby={errors.parentName ? "err-parentName" : undefined}
            value={form.parentName}
            onChange={(e) => {
              setForm({ ...form, parentName: e.target.value });
              if (errors.parentName) setErrors({ ...errors, parentName: undefined });
            }}
            placeholder="Enter parent or guardian name"
            className={`${inputBase} ${
              errors.parentName ? "border-red-600" : "border-warm-ivory-deep"
            }`}
          />
          {errors.parentName && (
            <p id="err-parentName" className="mt-1 text-xs font-medium text-red-700">
              {errors.parentName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-student-name"
            className="block text-sm font-semibold text-forest-teal"
          >
            Student Name <span className="text-tree-bark">*</span>
          </label>
          <input
            id="adm-student-name"
            name="studentName"
            type="text"
            required
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? "err-studentName" : undefined}
            value={form.studentName}
            onChange={(e) => {
              setForm({ ...form, studentName: e.target.value });
              if (errors.studentName) setErrors({ ...errors, studentName: undefined });
            }}
            placeholder="Enter student full name"
            className={`${inputBase} ${
              errors.studentName ? "border-red-600" : "border-warm-ivory-deep"
            }`}
          />
          {errors.studentName && (
            <p id="err-studentName" className="mt-1 text-xs font-medium text-red-700">
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-class"
            className="block text-sm font-semibold text-forest-teal"
          >
            Applying For Class <span className="text-tree-bark">*</span>
          </label>
          <select
            id="adm-class"
            name="applyingClass"
            required
            aria-invalid={Boolean(errors.applyingClass)}
            aria-describedby={errors.applyingClass ? "err-applyingClass" : undefined}
            value={form.applyingClass}
            onChange={(e) => {
              setForm({ ...form, applyingClass: e.target.value });
              if (errors.applyingClass)
                setErrors({ ...errors, applyingClass: undefined });
            }}
            className={`${inputBase} ${
              errors.applyingClass ? "border-red-600" : "border-warm-ivory-deep"
            }`}
          >
            <option value="">Select class (LKG – 7th Standard)</option>
            {admissionClassOptions.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          {errors.applyingClass && (
            <p id="err-applyingClass" className="mt-1 text-xs font-medium text-red-700">
              {errors.applyingClass}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-phone"
            className="block text-sm font-semibold text-forest-teal"
          >
            Parent Contact Number <span className="text-tree-bark">*</span>
          </label>
          <input
            id="adm-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : undefined}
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
            <p id="err-phone" className="mt-1 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-email"
            className="block text-sm font-semibold text-forest-teal"
          >
            Email Address <span className="text-tree-bark">*</span>
          </label>
          <input
            id="adm-email"
            name="email"
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="parent@example.com"
            className={`${inputBase} ${
              errors.email ? "border-red-600" : "border-warm-ivory-deep"
            }`}
          />
          {errors.email && (
            <p id="err-email" className="mt-1 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <fieldset>
          <legend className="block text-sm font-semibold text-forest-teal">
            Residential / Day Scholar <span className="text-tree-bark">*</span>
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-4">
            {(["Residential", "Day Scholar"] as const).map((option) => (
              <label
                key={option}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-warm-ivory-deep bg-warm-ivory-soft px-3.5 py-2 text-sm text-ink transition-colors hover:border-academic-gold"
              >
                <input
                  type="radio"
                  name="boardingType"
                  value={option}
                  checked={form.boardingType === option}
                  onChange={() => {
                    setForm({ ...form, boardingType: option });
                    if (errors.boardingType)
                      setErrors({ ...errors, boardingType: undefined });
                  }}
                  className="accent-forest-teal"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          {errors.boardingType && (
            <p className="mt-1 text-xs font-medium text-red-700">
              {errors.boardingType}
            </p>
          )}
        </fieldset>
      </div>

      <div className="mt-5">
        <label
          htmlFor="adm-message"
          className="block text-sm font-semibold text-forest-teal"
        >
          Message <span className="text-tree-bark">*</span>
        </label>
        <textarea
          id="adm-message"
          name="message"
          rows={4}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          value={form.message}
          onChange={(e) => {
            setForm({ ...form, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Share any questions regarding admission, hostel, or transportation..."
          className={`${inputBase} ${
            errors.message ? "border-red-600" : "border-warm-ivory-deep"
          }`}
        />
        {errors.message && (
          <p id="err-message" className="mt-1 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honest status feedback */}
      {status.type === "success" && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-lg border border-leaf-green bg-leaf-green/10 p-4 text-sm text-forest-teal"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-green-dark" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      )}

      {status.type === "pending-config" && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-lg border border-academic-gold bg-warm-ivory p-4 text-sm text-tree-bark"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-academic-gold" aria-hidden="true" />
          <div>
            <p className="font-bold">
              Enquiry Validated — Official School Delivery Endpoint Not Yet Connected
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
          className="mt-6 flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-ink-muted">
          Protected with client &amp; server validation and anti-spam filtering.
        </p>
        <button
          type="submit"
          disabled={status.type === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-forest-teal px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-forest-teal-light disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status.type === "submitting" ? "Validating..." : "Submit Enquiry"}
        </button>
      </div>
    </form>
  );
}
