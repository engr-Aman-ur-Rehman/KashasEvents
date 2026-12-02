# Kashas Events: Claude Code Build Playbook

This file is **for you**, not for Claude. Paste the prompts in order, one at a time. Wait for each step to finish, look at the result, and give feedback before moving on.

> **Golden rule:** one prompt = one piece of the site. Review, refine, commit, then use `/clear` before the next big step. Claude re-reads CLAUDE.md automatically, so you lose nothing by clearing.

---

## Step 0: One-time setup (in your terminal)

```bash
# 0. Need pnpm? Run: corepack enable  (or: npm i -g pnpm)

# 1. Create the Next.js project
pnpm create next-app@latest kashas-events --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
cd kashas-events
git init  # skip if create-next-app already did this

# 2. Copy the starter files from this pack into the project root:
#    CLAUDE.md, docs/ (BRAND.md, CONTENT.md, TODO-CLIENT.md), src/data/ (menu.ts, site.ts)
#    Put the menu PDF at: public/downloads/kashas-menu.pdf
#    Put any real photos in: public/images/

# 3. Install the skills (project-level)
npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-best-practices
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
npx skills add https://github.com/anthropics/skills --skill webapp-testing

# webapp-testing drives a real browser with Python Playwright:
pip install playwright && python -m playwright install chromium

# 4. Start Claude Code
claude
```

Inside Claude Code, install the official design plugin:

```
/plugin marketplace add anthropics/claude-code
/plugin install frontend-design@claude-code-plugins
```

Then restart Claude Code (`/exit`, then `claude`) so all skills load.

---

## Step 1: Kick-off and plan (use Plan mode: press Shift+Tab until it says "plan mode")

```
Read CLAUDE.md, docs/BRAND.md, docs/CONTENT.md, src/data/menu.ts and src/data/site.ts carefully.

Then, before writing any code, give me:
1. A 5-line summary of the business and who the website is for, so I know you understood it.
2. The full route list and the sections on each page.
3. The component list (ui/, sections/, menu/, enquiry/) you plan to build.
4. How you'll implement the design tokens (colours, fonts, spacing, motion) in Tailwind v4.
5. The 3 "signature moments" you're most excited about, and how you'll make each feel hand-crafted rather than templated.
6. Any questions or gaps you spot in the brief.

Use the frontend-design skill to sharpen the creative direction, but stay inside the brand in docs/BRAND.md. Don't change the palette or fonts.
```

Answer its questions, adjust the plan, then switch Plan mode off (Shift+Tab) and continue.

---

## Step 2: Design system and style guide page

```
Build the design system first, before any real page.

1. Set up fonts with next/font: Bodoni Moda (display, include italic and the opsz axis), Hanken Grotesk (body). Add Noto Nastaliq Urdu only for the decorative ornament, loaded only where used.
2. Put all colour, type-scale, spacing, radius, shadow and motion tokens from docs/BRAND.md into globals.css using Tailwind v4 @theme.
3. Build these ui/ components: Button (primary, secondary, text-link), Eyebrow, GoldRule (the short 64px gold line), PlateFrame (brass thali frames, doily thali as the signature; replaced ArchFrame in Dec 2026), JaaliPattern (original geometric SVG lattice), DietMark (veg/non-veg), Section (light/cream/cardamom/ink variants with correct text colours), ImagePlaceholder, Wordmark (typographic KASHAS / EVENTS logo).
4. Create a /styleguide page that shows every token and component on both light and dark backgrounds.

Then use the webapp-testing skill: open /styleguide at 375px and 1440px, take screenshots, check contrast and console errors, and fix issues. Show me the screenshots.
```

Review the style guide carefully. **This is the cheapest moment to change the look.** Ask for tweaks such as "make the gold slightly warmer" or "the headline italic feels too thin" until you love it.

---

## Step 3: Layout shell (header, footer, mobile action bar)

```
Build the global layout:

- Header: Wordmark left; nav (Menu, Live Stations, Occasions, About) centred or right; phone icon + gold "Enquire" button. Transparent over the dark hero, then solid parchment with a hairline border after scrolling. A mobile menu that opens as an elegant full-screen cardamom panel with the jaali pattern, large Bodoni links, and contacts at the bottom. Fully keyboard accessible, with focus trapped while open.
- Sticky mobile action bar (under 768px only): Call · WhatsApp · Enquire, safe-area aware, and hidden on /enquire.
- Footer (ink background): a large "Tell us about your celebration." CTA band; both kitchens/offices with map links; contacts; "Our family of venues" links to Kashas Royal, Imperial House Banqueting and Kashas Suite Croydon; a 5/5 Food Hygiene note; social; © Kashas Events; privacy link.
- Skip-to-content link, and smooth anchor scrolling that respects reduced motion.

Use the frontend-design skill for craft. Then test with webapp-testing at 375, 768 and 1440px, including opening and closing the mobile menu with the keyboard. Fix issues, then show screenshots.
```

---

## Step 4: Home page, part 1 (Hero → Course timeline)

```
Build the first half of the home page, section by section, following docs/BRAND.md §5–6 and the copy in docs/CONTENT.md §5:

1. HERO (ink background): headline "You host the gathering." with "gathering" in Bodoni italic, gold accent, and "We bring the taste, the tradition, and the service." beneath (taglines in src/data/site.ts). Two buttons from CONTENT.md. The main image in a DoilyThali frame, with a very slow scale animation. The faint WordOrnament field (taste · tradition · service in eight languages) behind the headline. Headline words fade in one by one. It must look stunning at 375px, not just on desktop. Never use the word "dawat".
2. INTRO STATEMENT (parchment): a large editorial Bodoni paragraph, with a small eyebrow and gold rule.
3. COURSE TIMELINE: a vertical gold line from Welcome drinks → Canapés → Starters → Mains → Dessert → Chai. Each stop has a course name, one sensory line, 3 example dishes pulled from src/data/menu.ts, and a photo placeholder. On desktop, alternate left/right. On mobile, a single column with the line on the left. Reveal each stop on scroll.

Avoid the generic patterns listed in CLAUDE.md. Use webapp-testing to screenshot each section at 375 and 1440px, run the anti-generic checklist, and refine before showing me.
```

## Step 5: Home page, part 2 (Live stations → Final CTA)

```
Continue the home page:

4. LIVE STATIONS (cardamom background with jaali pattern): "Cooked in front of your guests." A horizontal scroll-snap row of CapsuleCards (src/components/ui/PlateFrame.tsx), one per live station in menu.ts, each with a one-line sensory caption. Arrow controls on desktop and swipe on mobile. Link to /live-stations.
5. SERVICE STYLES: 4 service styles from CONTENT.md. NOT four identical cards. Use an editorial layout: a large number + title + text, with one featured style getting an image.
6. OCCASIONS: Weddings, Cultural nights, Private, Corporate, Community. An interactive list where hovering or tapping an occasion swaps the image beside it.
7. MENU PREVIEW: a teaser of the Menu Builder (course tabs, 6 photographed items as CapsuleCards, diet seals) with a CTA "Build your menu".
8. TRUST: 5/5 Food Hygiene Rating (styled like an official badge but not imitating the FSA logo), halal [only if site.halal is set], "From the family behind Kashas Royal and Imperial House" with the 3 venue cards.
9. HOW IT WORKS: the 4 steps from CONTENT.md, connected by a thin gold line.
10. SERVICE AREA: a simple, elegant SVG of London & Essex with Romford and Croydon marked, plus a soft gold service radius.
11. FINAL CTA: handled by the footer CTA band. Make sure the transition into it feels intentional.

Test with webapp-testing at 375, 768 and 1440px. Fix spacing rhythm so sections don't feel samey (vary backgrounds, alignment and density). Show me full-page screenshots.
```

---

## Step 6: The Menu Builder (`/menu`), the star feature

```
Build /menu: the Menu Builder. Read the pricing model in docs/CONTENT.md §3 first.

Requirements:
- Intro: "Build your menu, course by course." plus a short note that every menu is finalised at a private tasting.
- Sticky course navigation (tabs on desktop, a horizontal scroll chip bar on mobile) for every course in menu.ts.
- Filter: All / Vegetarian / Non-vegetarian, using DietMark.
- Each course: title, intro, rule badge (e.g. "Choose any 3"), the offer banner where present. Items are grouped as Standard · Exclusive selections (with "+£X per guest") · Price on request. "Kashas Special" items get a small chilli badge. Dishes with a photo in src/lib/images.ts are CapsuleCards at the head of their course (banana leaf under veg); the rest are compact menu lines with diet seals.
- Clicking an item adds or removes it from "Your menu". Enforce rules: Starters allow max 3 standard picks (show a friendly message, not an error, when the limit is reached). Exclusive items are always allowed.
- "Your menu" shortlist: a bottom drawer on mobile and a sticky side panel on desktop. Show items grouped by course, a count, and the indicative supplements ("+£7 per guest in exclusive selections"). Never show a fake total package price.
- Actions: "Send to enquiry" (carries the shortlist to /enquire via URL state or localStorage), "Share on WhatsApp" (wa.me link with a nicely formatted text menu), "Print menu card" (print stylesheet that renders an elegant menu card with the Kashas wordmark), and "Clear".
- Persist the shortlist in localStorage (wrapped in try/catch).
- Download the original PDF menu: /downloads/kashas-menu.pdf
- Fully keyboard accessible: items are real buttons with aria-pressed, and changes are announced to screen readers via a polite live region.
- Smooth, subtle motion: course switch transitions and a soft pulse on the shortlist count when an item is added.

Keep the logic in a small typed hook (useMenuSelection) with unit-testable pure functions for the rules.
Then use webapp-testing to test: add 3 starters, try a 4th, filter veg only, open the drawer on mobile, share text output, and print preview. Screenshot at 375 and 1440px. Fix everything you find.
```

---

## Step 7: Live Stations, Occasions and About pages

```
Build /live-stations, /occasions and /about using the same design system. Give each page its own signature moment (see docs/BRAND.md §5):

/live-stations: a dark cardamom hero ("Cooked in front of your guests."). Each station gets a large editorial block that alternates sides, with the image in a DishThali (banana leaf if veg, doily otherwise), a 2-line sensory description, "Great for: Mehndi nights / Walima / Corporate…", and an "Add to my menu" button that uses the same shortlist as /menu.

/occasions: anchor sections for Weddings, Cultural nights, Private celebrations, Corporate, Community. Each has an image, a short paragraph, "Popular on the menu" (pulled from menu.ts), and a CTA. Write wedding copy that names the events (Nikkah, Mehndi, Barat, Walima…) naturally.

/about: the family story (placeholder paragraphs marked [TBC]), "Our kitchens & offices" (Romford + Croydon with map links), the family-of-venues section with all 3 venues, the hygiene rating, and a team photo placeholder.

Never invent facts, and add any new gaps to docs/TODO-CLIENT.md. Test each page with webapp-testing at 375 and 1440px.
```

---

## Step 8: Enquiry form (`/enquire`)

```
Build /enquire with the 4-step form described in docs/BRAND.md §6.

- Progress indicator styled as 4 small gold steps (not a generic progress bar).
- Step 3 automatically includes the Menu Builder shortlist if present, shown as a neat list with a "Edit menu" link.
- Zod validation on client and server; UK phone validation; friendly inline errors; a honeypot field; disabled double-submit.
- Server Action that emails the enquiry via Resend to ENQUIRY_TO_EMAIL, and a confirmation email to the customer, using elegant simple HTML in brand colours. If env vars are missing, log the enquiry to the console in dev and show the success screen anyway.
- Success screen with the customer's name and a WhatsApp shortcut.
- Beside the form: direct contacts (Call / WhatsApp / Email), both offices, and the FAQ accordion from docs/CONTENT.md.
- Add .env.example with RESEND_API_KEY and ENQUIRY_TO_EMAIL.

Test the full flow with webapp-testing (valid submit, invalid phone, back/forward between steps, keyboard only, and shortlist carried over from /menu). Fix issues and show screenshots.
```

---

## Step 9: SEO, metadata and social previews

```
Add SEO following docs/CONTENT.md §6:
- generateMetadata for every page (titles, descriptions, canonical URLs)
- JSON-LD: Organization + LocalBusiness/catering with both addresses, areaServed London and Essex, sameAs sister sites, and FAQPage on /enquire
- sitemap.ts and robots.ts
- A designed OG image (opengraph-image.tsx): ink background, gold wordmark, the brand tagline from src/data/site.ts and a doily-thali food photo. Check it looks great when shared on WhatsApp.
- Favicon and app icons from the wordmark ("K" monogram in gold on cardamom)
- A privacy page with a standard UK GDPR notice, with company details marked [TBC]
```

---

## Step 10: Polish pass

```
Do a polish pass across the whole site with the frontend-design skill:
- Check vertical rhythm and spacing consistency between sections
- Make sure every page has at least one signature moment and no section feels templated
- Tighten all copy against the voice rules in docs/BRAND.md §3 and remove any banned phrases
- Check hover, focus and active states on every interactive element
- Make sure prefers-reduced-motion disables all non-essential animation
- Add a tasteful custom 404 page ("This dish isn't on the menu.")
Run the anti-generic checklist from CLAUDE.md on every page and fix any failures. Show me before/after screenshots of the 3 biggest improvements.
```

---

## Step 11: Full test and audit

```
1. Use the vercel-react-best-practices skill to review the whole codebase. List issues by impact (waterfalls, bundle size, unnecessary client components, image/font loading), then fix them.
2. Use the web-design-guidelines skill to audit every page for accessibility, UX and performance. Group findings by severity and fix all critical and high issues.
3. Use webapp-testing to run a final pass on every route at 375, 768 and 1440px: screenshots, console errors, broken links, form submit, and the Menu Builder flow.
4. Run pnpm build, lint and typecheck. All must pass.
Give me a short report: what you fixed, what's left, and the updated docs/TODO-CLIENT.md.
```

---

## Step 12: Deploy

```
Prepare for deployment on Vercel:
- Confirm all env vars are documented in .env.example
- Make sure images are optimised and there are no placeholder [TBC] values in metadata
- Give me the exact steps to deploy to Vercel and connect the kashasevents.com domain (it's currently on GoDaddy Website Builder, so include the DNS changes needed).
```

---

## Handy feedback prompts (use any time)

- **"This looks too generic."**
  `This section feels templated. Look at it as a design lead at a boutique studio would. What would make it unmistakably Kashas Events? Propose 2 alternatives, then build the stronger one.`
- **Something looks off but you can't say why:**
  `Take a screenshot of this page at 1440px and 375px and critique it honestly: hierarchy, spacing, typography, colour balance. Then fix the top 3 issues.`
- **Copy sounds robotic:**
  `Rewrite the copy on this page in the voice from docs/BRAND.md §3. Make it warmer and more specific, and read it out loud in your head. Would a proud family caterer say this?`
- **Mobile check:**
  `Open every page at 375px with webapp-testing and fix anything cramped, overflowing, or hard to tap (tap targets at least 44px).`
- **Before you stop for the day:**
  `Summarise what's done, what's next, and any open questions. Then commit everything with a clear message.`
