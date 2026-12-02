# Kashas Events: Project Brief for Claude Code

You are building the marketing website for **Kashas Events**, the outdoor and event catering company of the Kashas family of venues (Kashas Royal in Romford, Imperial House Banqueting and Kashas Suite in Croydon).

The goal is a **beautiful, elegant, conversion-focused catering site** that feels hand-made by a boutique studio. It must not look like a generic AI template. Every page should make a family planning a wedding, mehndi or corporate dinner think: *"These people will look after our guests."*

Read these before doing any work. They are part of this brief:

- @docs/BRAND.md: business facts, audience, voice, design system, page plan
- @docs/CONTENT.md: approved copy, facts you may use, and facts you must NOT invent
- `src/data/menu.ts`: the full catering menu as typed data. This is the single source of truth for menu items. Never retype menu items by hand.

---

## Tech stack (do not change without asking)

- **Next.js (App Router) + React + TypeScript (strict)**
- **Tailwind CSS v4**, with design tokens defined as CSS variables in `src/app/globals.css` (`@theme`)
- **Motion** (`motion/react`) for animation. Keep it light, and never animate layout on scroll-jank-prone elements.
- **next/font** for fonts (self-hosted, no layout shift)
- **next/image** for every image
- **Zod** for form validation, a **Server Action** for the enquiry form, and **Resend** for email (env: `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`)
- Deploy target: **Vercel**. The domain `kashasevents.com` already exists.
- Package manager: **pnpm**

No UI kit (no shadcn defaults, no Bootstrap look). Build our own small component set from the tokens. Use a headless primitive (e.g. Radix) only for genuinely complex widgets like dialog and accordion, and style it fully.

## Commands

```bash
pnpm dev        # local dev server on http://localhost:3000
pnpm build      # production build. Must pass before you say a task is done
pnpm lint       # ESLint
pnpm typecheck  # tsc --noEmit
```

## Folder structure

```
src/
  app/                 # routes (see page plan in docs/BRAND.md)
  components/
    ui/                # Button, Link, Tag, DietMark, Divider, Arch, Section, Eyebrow...
    sections/          # page sections (Hero, ServiceStyles, MenuPreview, ...)
    menu/              # Menu builder components
    enquiry/           # multi-step enquiry form
  data/
    menu.ts            # menu source of truth (provided)
    site.ts            # contact details, addresses, social links, nav
  lib/                 # utils, schema.org JSON-LD helpers, validation
public/
  images/              # real client photos go here (see the shot list in docs/BRAND.md)
  downloads/           # menu PDF
```

## Skills: how to use them on this project

These skills are installed. Use them at the right stage:

| Stage | Skill | When |
|---|---|---|
| Design & build UI | **frontend-design** | Every time you create or restyle a page, section or component. Follow docs/BRAND.md as the creative brief. The brand is already decided, so **do not invent a new palette or new fonts**. Use the skill for composition, hierarchy, detail and craft. |
| React/Next.js code | **vercel-react-best-practices** | When writing components, data fetching, images and fonts. Default to Server Components and add `"use client"` only where interaction needs it. |
| Verify in a browser | **webapp-testing** | After finishing any page or major section: run the dev server, open it with Playwright, take screenshots at 375px, 768px and 1440px, check the console, and fix what's broken before reporting back. |
| Final audit | **web-design-guidelines** | Before each milestone and before deploy: audit accessibility, UX and performance, then fix critical issues first. |

## Working rules

1. **Plan first.** For any task bigger than one component, outline the plan in a few bullets before coding.
2. **One section at a time.** Build, screenshot, refine, then move on. Never generate a whole site in one pass.
3. **Never invent business facts.** No fake prices, reviews, awards, client names, years in business, staff names or certifications. If something is missing, use a clearly marked placeholder: `{/* TODO(client): ... */}` in code and `[TBC]` in visible text, and add it to `docs/TODO-CLIENT.md`.
4. **No fake testimonials.** The testimonials section stays hidden behind a feature flag (`SHOW_TESTIMONIALS=false` in `src/data/site.ts`) until real ones arrive.
5. **Menu data comes only from `src/data/menu.ts`.** Display names exactly as written there.
6. **Images:** use real client photos from `public/images/`. Until they exist, use an elegant `<ImagePlaceholder>` component (tinted parchment panel, thin gold border, small caption describing the intended shot). **Do not use random stock photos of food that isn't on our menu.**
7. **Mobile first.** Most visitors arrive from Instagram or WhatsApp on a phone. Design each section at 375px first.
8. **Accessibility is not optional:** semantic HTML, one `h1` per page, visible focus states, 4.5:1 contrast for body text, alt text on every image, keyboard-usable menu builder and form, and respect for `prefers-reduced-motion`.
9. **Performance budget:** LCP under 2.5s on 4G, CLS under 0.05, no JS-heavy hero, a hero image under 250KB (AVIF/WebP), and no more than 2 font families plus 1 optional accent font.
10. **British English** everywhere: colour, organise, enquire, catering for 300 guests.
11. Run `pnpm build && pnpm lint && pnpm typecheck` before saying anything is done.
12. Commit after each working milestone with a clear message.

## Anti-generic checklist (run before showing me any page)

Fail the page and redo it if any of these are true:

- [ ] Purple/blue gradients, glassmorphism cards, or emoji icons
- [ ] Inter, Roboto, Poppins, Montserrat or Arial anywhere
- [ ] Three identical icon cards in a row as the main idea of a section
- [ ] Generic copy: "elevate", "unforgettable culinary journey", "exquisite", "seamless", "look no further", "we've got you covered", "tantalise your taste buds", "in today's fast-paced world"
- [ ] Every section has the same centred-heading-plus-grid layout
- [ ] Stock-looking imagery, or food that isn't South Asian/on our menu
- [ ] Buttons with large rounded pills and drop shadows (ours are sharp, 2px radius)
- [ ] No moment of surprise or delight on the page

Each page should have **at least one signature moment** (see "Signature details" in docs/BRAND.md).
