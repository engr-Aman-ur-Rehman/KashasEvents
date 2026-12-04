"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore, useTransition, type FormEvent } from "react";
import { submitEnquiry } from "@/app/enquire/actions";
import { menu } from "@/data/menu";
import {
  CONTACT_METHODS,
  errorsFor,
  LIVE_STATIONS,
  OCCASIONS,
  SERVICE_STYLES,
  STEP_FIELDS,
  STEP_NAMES,
  todayIso,
  VENUE_TYPES,
  WEDDING_EVENTS,
  type Field,
  type FieldErrors,
} from "@/lib/enquiry-schema";
import { formatPounds, groupByCourse, sanitize, supplementPerGuest } from "@/lib/menu-selection";
import { notifySearch, useSearch } from "@/lib/location-search";
import { shortlistStore } from "@/lib/shortlist-store";
import { whatsappHref } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { DietMark } from "@/components/ui/DietMark";
import { Icon } from "@/components/ui/Icon";
import { TbcText } from "@/components/ui/TbcText";
import { Checkbox, ChoiceGroup, ErrorText, fieldIds, TextField } from "./fields";
import { StepIndicator } from "./StepIndicator";

type Step = 1 | 2 | 3 | 4;

interface FormState {
  occasion: string;
  weddingEvents: string[];
  date: string;
  dateFlexible: boolean;
  guests: string;
  venueType: string;
  venue: string;
  serviceStyles: string[];
  liveStations: string;
  dietary: string;
  tasting: boolean;
  name: string;
  phone: string;
  email: string;
  contactMethod: string;
  message: string;
  consent: boolean;
  /** Honeypot: hidden from people, tempting to bots. */
  website: string;
}

/** ?occasion= from the Occasions page buttons. */
const FROM_OCCASION: Record<string, Pick<FormState, "occasion" | "weddingEvents">> = {
  weddings: { occasion: "wedding", weddingEvents: [] },
  "cultural-nights": { occasion: "wedding", weddingEvents: ["Mehndi"] },
  private: { occasion: "private", weddingEvents: [] },
  corporate: { occasion: "corporate", weddingEvents: [] },
  community: { occasion: "community", weddingEvents: [] },
};

const STEP_TITLES: Record<Step, string> = {
  1: "What are you celebrating?",
  2: "When and where?",
  3: "Food and service",
  4: "How can we reach you?",
};

const initialState = (): FormState => ({
  occasion: "",
  weddingEvents: [],
  date: "",
  dateFlexible: false,
  guests: "",
  venueType: "",
  venue: "",
  serviceStyles: [],
  liveStations: "unsure",
  dietary: "",
  tasting: false,
  name: "",
  phone: "",
  email: "",
  contactMethod: "",
  message: "",
  consent: false,
  website: "",
});

const clampStep = (n: number): Step => (n >= 4 ? 4 : n <= 1 ? 1 : (Math.round(n) as Step));

/**
 * The four-step enquiry (docs/BRAND.md §6). The step lives in the URL
 * (?step=2), so the browser's back and forward buttons move between steps.
 * Each step is checked with the shared zod schema before moving on; the
 * Server Action checks everything again.
 */
export function EnquiryForm() {
  const params = useSearch();
  const base = useId();
  const [data, setData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [reached, setReached] = useState<Step>(1);
  const [announce, setAnnounce] = useState("");
  const [serverMessage, setServerMessage] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const step = Math.min(clampStep(Number(params.get("step")) || 1), reached) as Step;

  // The Menu Builder shortlist (saved on this device), or ?dishes= from its link.
  const saved = useSyncExternalStore(
    shortlistStore.subscribe,
    shortlistStore.getSnapshot,
    shortlistStore.getServerSnapshot,
  );
  const fromUrl = sanitize(menu, params.get("dishes")?.split(",") ?? []);
  const dishes = saved.length ? saved : fromUrl;
  // ?occasion= from the Occasions page pre-selects an answer until the guest picks one
  const pre = FROM_OCCASION[params.get("occasion") ?? ""];
  const answers: FormState =
    data.occasion || !pre ? data : { ...data, occasion: pre.occasion, weddingEvents: pre.weddingEvents };
  const payload = { ...answers, dishes };

  // Move focus to the step's heading after each step change (not on first load).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [step, done]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key as Field]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const goTo = (n: Step) => {
    const sp = new URLSearchParams(window.location.search);
    if (n === 1) sp.delete("step");
    else sp.set("step", String(n));
    const qs = sp.toString();
    window.history.pushState(null, "", qs ? `?${qs}` : window.location.pathname);
    notifySearch();
    setServerMessage("");
  };

  const focusField = (field: Field) => {
    requestAnimationFrame(() => {
      const el = document.getElementById(fieldIds(base, field).input);
      const target = el instanceof HTMLFieldSetElement ? el.querySelector<HTMLElement>("input") : el;
      target?.focus();
    });
  };

  const showErrors = (errs: FieldErrors) => {
    setErrors(errs);
    const fields = Object.keys(errs) as Field[];
    const n = fields.length;
    setAnnounce(`Please check ${n === 1 ? "one answer" : `${n} answers`}: ${Object.values(errs).join(" ")}`);
    const order = [1, 2, 3, 4].flatMap((s) => STEP_FIELDS[s as Step]);
    const first = order.find((f) => errs[f]);
    if (first) focusField(first);
  };

  const next = () => {
    const errs = errorsFor(payload, [step]);
    if (Object.keys(errs).length) return showErrors(errs);
    setErrors({});
    const n = clampStep(step + 1);
    if (n > reached) setReached(n);
    setAnnounce(`Step ${n} of 4: ${STEP_TITLES[n]}`);
    goTo(n);
  };

  const back = () => {
    setErrors({});
    window.history.back();
  };

  const submit = () => {
    if (pending || done) return; // no double sends
    const errs = errorsFor(payload, [1, 2, 3, 4]);
    if (Object.keys(errs).length) {
      const firstStep = ([1, 2, 3, 4] as Step[]).find((s) => STEP_FIELDS[s].some((f) => errs[f]));
      if (firstStep && firstStep !== step) goTo(firstStep);
      return showErrors(errs);
    }
    setAnnounce("Sending your enquiry…");
    startTransition(async () => {
      const result = await submitEnquiry(payload);
      if (result.ok) {
        setDone(result.name || data.name);
        setAnnounce("Your enquiry has been sent.");
        return;
      }
      setServerMessage(result.message);
      if (Object.keys(result.errors).length) {
        const firstStep = ([1, 2, 3, 4] as Step[]).find((s) => STEP_FIELDS[s].some((f) => result.errors[f]));
        if (firstStep && firstStep !== step) goTo(firstStep);
        showErrors(result.errors);
      } else setAnnounce(result.message);
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < 4) next();
    else submit();
  };

  if (done) return <Success name={done} headingRef={heading} />;

  const err = (f: Field) => errors[f];
  const groups = groupByCourse(menu, dishes);
  const supplement = supplementPerGuest(menu, dishes);
  const guestsNumber = Math.min(1000, Math.max(10, Number(data.guests) || 100));

  return (
    <div>
      <StepIndicator step={step} reached={reached} onGo={(n) => goTo(clampStep(n))} />

      <form noValidate onSubmit={onSubmit} className="mt-10" aria-labelledby={`${base}-title`}>
        <h2 id={`${base}-title`} ref={heading} tabIndex={-1} className="text-h2 focus:outline-none">
          <span className="sr-only">
            Step {step} of 4, {STEP_NAMES[step - 1]}:{" "}
          </span>
          {STEP_TITLES[step]}
        </h2>

        <div className="mt-8 space-y-8">
          {step === 1 ? (
            <>
              <ChoiceGroup
                base={base}
                name="occasion"
                legend="Choose one"
                type="radio"
                required
                options={OCCASIONS}
                value={answers.occasion}
                onChange={(v) => {
                  set("occasion", v as string);
                  if (v !== "wedding") set("weddingEvents", []);
                }}
                error={err("occasion")}
              />
              {answers.occasion === "wedding" ? (
                <ChoiceGroup
                  base={base}
                  name="weddingEvents"
                  legend="Which wedding events?"
                  hint="Choose all that apply."
                  type="checkbox"
                  required
                  columns="grid-cols-2 sm:grid-cols-3"
                  options={WEDDING_EVENTS.map((v) => ({ value: v, label: v }))}
                  value={answers.weddingEvents}
                  onChange={(v) => {
                    // keep a URL-preselected occasion once the guest starts choosing events
                    setData((d) => ({ ...d, occasion: answers.occasion, weddingEvents: v as string[] }));
                    setErrors((e) => ({ ...e, weddingEvents: undefined }));
                  }}
                  error={err("weddingEvents")}
                />
              ) : null}
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div className="space-y-3">
                <TextField
                  base={base}
                  name="date"
                  label="Date of your event"
                  type="date"
                  min={todayIso()}
                  required
                  value={data.date}
                  onChange={(v) => set("date", v)}
                  error={data.dateFlexible ? undefined : err("date")}
                />
                <Checkbox
                  base={base}
                  name="dateFlexible"
                  label="Our date is flexible, or not set yet"
                  checked={data.dateFlexible}
                  onChange={(v) => {
                    set("dateFlexible", v);
                    if (v) setErrors((e) => ({ ...e, date: undefined }));
                  }}
                />
              </div>

              <div>
                <label htmlFor={fieldIds(base, "guests").input} className="block font-medium">
                  Roughly how many guests?
                </label>
                <div className="mt-3 flex items-center gap-4">
                  <input
                    type="range"
                    min={10}
                    max={1000}
                    step={10}
                    value={guestsNumber}
                    onChange={(e) => set("guests", e.target.value)}
                    aria-label="Guests, slider"
                    aria-valuetext={`${guestsNumber} guests`}
                    className="h-2 min-w-0 flex-1 cursor-pointer accent-[#7F6120]"
                  />
                  <input
                    id={fieldIds(base, "guests").input}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={5000}
                    value={data.guests}
                    placeholder="100"
                    onChange={(e) => set("guests", e.target.value)}
                    aria-invalid={err("guests") ? true : undefined}
                    aria-describedby={err("guests") ? fieldIds(base, "guests").error : undefined}
                    className={`w-28 shrink-0 rounded-btn border bg-parchment px-3 py-3 text-center text-body ${err("guests") ? "border-chilli" : "border-(--line)"}`}
                  />
                </div>
                <ErrorText id={fieldIds(base, "guests").error} message={err("guests")} />
              </div>

              <ChoiceGroup
                base={base}
                name="venueType"
                legend="Where will it be?"
                type="radio"
                required
                columns="grid-cols-2 sm:grid-cols-3"
                options={VENUE_TYPES.map((v) => ({ value: v, label: v }))}
                value={data.venueType}
                onChange={(v) => set("venueType", v as string)}
                error={err("venueType")}
              />
              <TextField
                base={base}
                name="venue"
                label="Venue name or postcode"
                autoComplete="postal-code"
                value={data.venue}
                onChange={(v) => set("venue", v)}
                error={err("venue")}
              />
            </>
          ) : null}

          {step === 3 ? (
            <>
              <ChoiceGroup
                base={base}
                name="serviceStyles"
                legend="How would you like us to serve?"
                hint="Choose any that appeal; we'll shape it with you at the tasting."
                type="checkbox"
                options={SERVICE_STYLES.map((v) => ({ value: v, label: v }))}
                value={data.serviceStyles}
                onChange={(v) => set("serviceStyles", v as string[])}
              />
              <ChoiceGroup
                base={base}
                name="liveStations"
                legend="Would you like live stations?"
                type="radio"
                columns="grid-cols-1 sm:grid-cols-3"
                options={LIVE_STATIONS}
                value={data.liveStations}
                onChange={(v) => set("liveStations", v as string)}
              />

              {/* The Menu Builder shortlist, carried over automatically */}
              <section
                aria-labelledby={`${base}-menu`}
                className="rounded-card border border-(--line) bg-parchment p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 id={`${base}-menu`} className="text-[1.25rem] font-semibold">
                    Your menu
                  </h3>
                  <Link href="/menu" className="link-gold text-small text-(--fg)">
                    {groups.length ? "Edit menu" : "Build your menu"}
                  </Link>
                </div>
                {groups.length ? (
                  <>
                    <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                      {groups.map(({ course, items }) => (
                        <div key={course.id}>
                          <p className="eyebrow">{course.title}</p>
                          <ul className="mt-1.5 space-y-1">
                            {items.map((i) => (
                              <li key={i.id} className="flex items-center gap-2 text-small">
                                <DietMark diet={i.diet} size={15} />
                                {i.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-small text-(--fg-muted)">
                      {dishes.length} {dishes.length === 1 ? "dish" : "dishes"} will be sent with your enquiry
                      {supplement > 0
                        ? ` (exclusive selections: +${formatPounds(supplement)} per guest, indicative)`
                        : ""}
                      .
                    </p>
                  </>
                ) : (
                  <p className="mt-2 text-small text-(--fg-muted)">
                    No dishes chosen yet. That&rsquo;s fine: we&rsquo;ll talk it through, or you can build a shortlist
                    first.
                  </p>
                )}
              </section>

              <TextField
                base={base}
                name="dietary"
                label="Dietary needs or allergies"
                hint="For example: two vegans, one nut allergy, no beef."
                multiline
                rows={3}
                value={data.dietary}
                onChange={(v) => set("dietary", v)}
                error={err("dietary")}
              />
              <Checkbox
                base={base}
                name="tasting"
                label="I'd like a tasting"
                checked={data.tasting}
                onChange={(v) => set("tasting", v)}
              />
            </>
          ) : null}

          {step === 4 ? (
            <>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <TextField
                    base={base}
                    name="name"
                    label="Your name"
                    autoComplete="name"
                    required
                    value={data.name}
                    onChange={(v) => set("name", v)}
                    error={err("name")}
                  />
                </div>
                <TextField
                  base={base}
                  name="phone"
                  label="Phone"
                  hint="A UK mobile or landline."
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={data.phone}
                  onChange={(v) => set("phone", v)}
                  error={err("phone")}
                />
                <TextField
                  base={base}
                  name="email"
                  label="Email"
                  hint="We'll send a copy of your enquiry here."
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={data.email}
                  onChange={(v) => set("email", v)}
                  error={err("email")}
                />
              </div>
              <ChoiceGroup
                base={base}
                name="contactMethod"
                legend="How would you like us to reply?"
                type="radio"
                required
                columns="grid-cols-3"
                options={CONTACT_METHODS.map((v) => ({ value: v, label: v }))}
                value={data.contactMethod}
                onChange={(v) => set("contactMethod", v as string)}
                error={err("contactMethod")}
              />
              <TextField
                base={base}
                name="message"
                label="Anything else we should know?"
                multiline
                value={data.message}
                onChange={(v) => set("message", v)}
                error={err("message")}
              />

              {/* Honeypot: off-screen and skipped by keyboards and screen readers. Bots fill it. */}
              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={data.website}
                    onChange={(e) => set("website", e.target.value)}
                  />
                </label>
              </div>

              <Checkbox
                base={base}
                name="consent"
                checked={data.consent}
                onChange={(v) => set("consent", v)}
                error={err("consent")}
                label={
                  <>
                    Kashas Events may contact me about this enquiry. See our{" "}
                    <Link href="/privacy" className="link-gold">
                      privacy notice
                    </Link>
                    .
                  </>
                }
              />
            </>
          ) : null}
        </div>

        {serverMessage ? (
          <p role="alert" className="mt-8 rounded-img border border-chilli/50 bg-cream px-4 py-3 text-small">
            {serverMessage}
          </p>
        ) : null}

        <div className="mt-10 flex flex-wrap-reverse items-center justify-between gap-4 border-t border-(--line) pt-6">
          {step > 1 ? (
            <Button variant="text" onClick={back} type="button">
              Back
            </Button>
          ) : (
            <span />
          )}
          {step < 4 ? (
            <Button type="submit">Continue</Button>
          ) : (
            <Button type="submit" disabled={pending} aria-disabled={pending || undefined}>
              {pending ? "Sending…" : "Send enquiry"}
            </Button>
          )}
        </div>
      </form>

      <p role="status" aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}

function Success({ name, headingRef }: { name: string; headingRef: React.RefObject<HTMLHeadingElement | null> }) {
  const first = name.trim().split(/\s+/)[0] || "you";
  const wa = whatsappHref(`Hello Kashas Events, I've just sent an enquiry (${name}).`);
  return (
    <div className="py-4 text-center">
      <span aria-hidden="true" className="mx-auto block size-4 rotate-45 bg-gold" />
      <h2 ref={headingRef} tabIndex={-1} className="mt-8 text-h1 focus:outline-none">
        Thank you, <em className="text-(--accent-text)">{first}</em>.
      </h2>
      <p className="mx-auto mt-5 max-w-md text-lede text-(--fg-muted)">
        Your enquiry is with us, and a copy is on its way to your inbox. We&rsquo;ll be in touch within 24 hours{" "}
        <TbcText note="Response time promise (24 hours)" />.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {wa ? (
          <Button
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            icon={<Icon name="whatsapp" width={18} height={18} />}
          >
            Message us on WhatsApp
          </Button>
        ) : null}
        <Button href="/" variant="secondary">
          Back to the home page
        </Button>
      </div>
    </div>
  );
}
