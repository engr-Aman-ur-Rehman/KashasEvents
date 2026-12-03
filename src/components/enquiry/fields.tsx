"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Ids for a field and its error/hint, from the form's base id. */
export const fieldIds = (base: string, name: string) => ({
  input: `${base}-${name}`,
  error: `${base}-${name}-error`,
  hint: `${base}-${name}-hint`,
});

export function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-small font-medium text-chilli">
      <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" className="mt-0.5 shrink-0">
        <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 4.5v4.2M8 11.2v.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {message}
    </p>
  );
}

export const inputClass = (invalid: boolean) =>
  cn(
    "w-full rounded-btn border bg-parchment px-3.5 py-3 text-body text-ink placeholder:text-ink-soft/70 transition-colors",
    invalid ? "border-chilli" : "border-(--line) hover:border-(--accent)",
  );

export function TextField({
  base,
  name,
  label,
  hint,
  error,
  value,
  onChange,
  type = "text",
  autoComplete,
  inputMode,
  required,
  multiline,
  rows = 4,
  min,
}: {
  base: string;
  name: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  min?: string;
}) {
  const ids = fieldIds(base, name);
  const describedBy = [hint ? ids.hint : null, error ? ids.error : null].filter(Boolean).join(" ") || undefined;
  const common = {
    id: ids.input,
    name,
    value,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    "aria-required": required || undefined,
    className: inputClass(Boolean(error)),
  };
  return (
    <div>
      <label htmlFor={ids.input} className="block font-medium">
        {label}
        {required ? null : <span className="font-normal text-(--fg-muted)"> (optional)</span>}
      </label>
      {hint ? (
        <p id={ids.hint} className="mt-1 text-small text-(--fg-muted)">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">
        {multiline ? (
          <textarea {...common} rows={rows} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input
            {...common}
            type={type}
            min={min}
            autoComplete={autoComplete}
            inputMode={inputMode}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </div>
      <ErrorText id={ids.error} message={error} />
    </div>
  );
}

/**
 * Radio or checkbox options as cards. The real inputs stay in the tab order
 * (arrow keys move between radios, space toggles); the card shows their state.
 */
export function ChoiceGroup({
  base,
  name,
  legend,
  hint,
  error,
  type,
  options,
  value,
  onChange,
  columns = "sm:grid-cols-2",
  required,
}: {
  base: string;
  name: string;
  legend: ReactNode;
  hint?: string;
  error?: string;
  type: "radio" | "checkbox";
  options: readonly { value: string; label: string }[];
  value: string | string[];
  onChange: (v: string | string[]) => void;
  columns?: string;
  required?: boolean;
}) {
  const ids = fieldIds(base, name);
  const selected = (v: string) => (Array.isArray(value) ? value.includes(v) : value === v);
  const describedBy = [hint ? ids.hint : null, error ? ids.error : null].filter(Boolean).join(" ") || undefined;
  return (
    <fieldset aria-describedby={describedBy} aria-invalid={error ? true : undefined} id={ids.input} tabIndex={-1}>
      <legend className="font-medium">
        {legend}
        {required ? null : <span className="font-normal text-(--fg-muted)"> (optional)</span>}
      </legend>
      {hint ? (
        <p id={ids.hint} className="mt-1 text-small text-(--fg-muted)">
          {hint}
        </p>
      ) : null}
      <div className={cn("mt-3 grid gap-2.5", columns)}>
        {options.map((o) => {
          const on = selected(o.value);
          return (
            <label
              key={o.value}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-btn border px-4 py-2.5 transition-colors duration-(--duration-quick)",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--accent-text)",
                on
                  ? "border-gold-deep bg-cream"
                  : error
                    ? "border-chilli/60"
                    : "border-(--line) hover:border-(--accent)",
              )}
            >
              <input
                type={type}
                name={`${base}-${name}`}
                value={o.value}
                checked={on}
                onChange={(e) => {
                  if (type === "radio") onChange(o.value);
                  else {
                    const list = Array.isArray(value) ? value : [];
                    onChange(e.target.checked ? [...list, o.value] : list.filter((x) => x !== o.value));
                  }
                }}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center border transition-colors",
                  type === "radio" ? "rounded-full" : "rounded-[3px]",
                  on ? "border-gold-deep bg-gold-deep" : "border-(--accent) bg-parchment",
                )}
              >
                {on ? (
                  type === "radio" ? (
                    <span className="size-2 rounded-full bg-parchment" />
                  ) : (
                    <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="#F6F0E4" strokeWidth="1.8">
                      <path d="M2.5 6.2l2.3 2.3 4.7-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )
                ) : null}
              </span>
              <span>{o.label}</span>
            </label>
          );
        })}
      </div>
      <ErrorText id={ids.error} message={error} />
    </fieldset>
  );
}

/** A single checkbox with its label beside it (e.g. consent, "I'd like a tasting"). */
export function Checkbox({
  base,
  name,
  label,
  checked,
  onChange,
  error,
}: {
  base: string;
  name: string;
  label: ReactNode;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
}) {
  const ids = fieldIds(base, name);
  return (
    <div>
      <label htmlFor={ids.input} className="flex cursor-pointer items-start gap-3">
        <input
          id={ids.input}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? ids.error : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[#7F6120]"
        />
        <span>{label}</span>
      </label>
      <ErrorText id={ids.error} message={error} />
    </div>
  );
}
