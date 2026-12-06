"use client";

import { Plus, Trash2 } from "lucide-react";

interface FieldBaseProps {
  label: string;
  hint?: string;
}

interface TextFieldProps extends FieldBaseProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function TextField({
  label,
  hint,
  value,
  onChange,
  placeholder,
}: TextFieldProps) {
  return (
    <div>
      <label className="block text-xs font-bold tracking-wide text-tree-bark uppercase">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-md border border-warm-ivory-deep bg-warm-ivory-soft px-3 py-2 text-sm text-ink focus:border-forest-teal focus:bg-white focus:outline-none"
      />
      {hint && <p className="mt-1 text-[11px] text-ink-muted">{hint}</p>}
    </div>
  );
}

interface TextAreaFieldProps extends FieldBaseProps {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
}

export function TextAreaField({
  label,
  hint,
  value,
  onChange,
  rows = 3,
  placeholder,
}: TextAreaFieldProps) {
  return (
    <div>
      <label className="block text-xs font-bold tracking-wide text-tree-bark uppercase">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-md border border-warm-ivory-deep bg-warm-ivory-soft px-3 py-2 text-sm text-ink focus:border-forest-teal focus:bg-white focus:outline-none"
      />
      {hint && <p className="mt-1 text-[11px] text-ink-muted">{hint}</p>}
    </div>
  );
}

interface StringListFieldProps extends FieldBaseProps {
  items: string[];
  onChange: (items: string[]) => void;
  addLabel?: string;
}

export function StringListField({
  label,
  hint,
  items,
  onChange,
  addLabel = "Add Item",
}: StringListFieldProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-bold tracking-wide text-tree-bark uppercase">
          {label}
        </label>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 rounded border border-academic-gold/50 bg-white px-2.5 py-1 text-xs font-semibold text-forest-teal hover:bg-warm-ivory"
        >
          <Plus className="h-3.5 w-3.5" />
          {addLabel}
        </button>
      </div>
      {hint && <p className="mt-1 text-[11px] text-ink-muted">{hint}</p>}

      <div className="mt-2 space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const copy = [...items];
                copy[idx] = e.target.value;
                onChange(copy);
              }}
              className="flex-1 rounded-md border border-warm-ivory-deep bg-warm-ivory-soft px-3 py-1.5 text-sm text-ink focus:border-forest-teal focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              aria-label={`Remove item ${idx + 1}`}
              className="rounded-md border border-red-200 bg-white p-2 text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-academic-gold/30 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="font-heading text-xl font-bold text-forest-teal">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          {subtitle}
        </p>
      )}
      <div className="mt-5 space-y-5">{children}</div>
    </div>
  );
}
