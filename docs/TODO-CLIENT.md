# Questions for the client (Kashas Events)

Claude Code adds to this list whenever it uses a placeholder. Get these answered before launch.

## Contact & brand
- [ ] Kashas Events phone, WhatsApp and email
- [ ] Logo files (SVG preferred). Until then we use a typographic wordmark.
- [ ] Social handles for Kashas Events
- [x] ~~Urdu word دعوت as ornament~~: dropped (competitor name). Replaced by taste · tradition · service in eight languages
- [ ] Native-speaker check of the ornament words in `src/data/words.ts`: Punjabi, Hindi, Bengali, Pashto, Sindhi, Tamil, Sinhala (Urdu supplied by you)
- [ ] Punjabi: we used Gurmukhi script (ਸੁਆਦ). Would you prefer Shahmukhi (Urdu-style script), or both?

## Food & service
- [ ] Is all Kashas Events catering 100% halal? Exact wording / certification?
- [ ] Are "Exclusive selection" prices **per guest** supplements?
- [ ] "Any 3 drinks or canapés for £5": is that per guest?
- [ ] Is there a base per-head price or package to show? (Currently: "Tailored quote")
- [ ] Minimum guest numbers for outdoor catering
- [ ] Do you supply waiting staff, crockery, cutlery, chafing dishes, tables/linen?
- [ ] Do you need a kitchen at the venue, or do you bring mobile cooking equipment?
- [ ] Is the tasting free or chargeable? Does it count towards the booking?
- [ ] Service radius and any travel charges
- [ ] Which religious/community events and wake receptions should be listed?
- [ ] Approve the menu spelling corrections (docs/CONTENT.md §4)
- [ ] How many standard **mains, rice, naan and desserts** does a standard menu include? (Only Starters has a rule: "any 3". The Menu Builder treats the others as unlimited for now.)
- [ ] Live stations list **Gol Gappe** and **Pani Puri** separately (Pani Puri is also a canapé). Keep both, or merge?
- [ ] Can the Kashas Royal menu PDF be used as the download, or will there be a Kashas Events-branded version?

## Trust
- [ ] Confirm Food Hygiene Rating wording (5/5, Havering Council)
- [ ] Is the 5/5 rating for the Romford kitchen only? What is the Croydon kitchen's rating?
- [ ] Kashas Royal capacity: site.ts says "Up to 400 guests", BRAND.md says "400 standing / 350 banquet". Which wording?
- [ ] Confirm the Kashas Suite link (`ihbanqueting.com/suites#kashas`)
- [ ] Real testimonials (name or initials, event type, month/year) and permission to publish
- [ ] Number of events catered / years of experience (only if accurate)

## Photography
- [ ] Photos from the shot list in docs/BRAND.md §7
- [x] 23 photos and 3 videos received over WhatsApp (2 Dec 2026). Renamed copies are in `public/images/food/`, originals in `assets/client-originals/`, catalogue in `src/lib/images.ts`
- [ ] Several photos show "Imperial House Banqueting" staff badges and look like hall events. OK to present them as Kashas Events catering (same kitchen and team)?
- [ ] Several photos have a purple LED colour cast. OK to apply a light white-balance correction?
- [ ] Confirm the dish names used in photo alt text (e.g. kheer, Russian salad, chapli kebab, gulab jamun with kulfi)
- [x] Videos reviewed: 12.6s of jalebi piped into hot oil at a live station (`public/video/jalebi-live-station.mp4`, purple cast) and two 2–3s pans of the roast lamb leg (`lamb-leg-savoy-a/b.mp4`). More short station clips (tawa, champ, gol gappe) would be very welcome, shot in portrait
- [ ] Still missing: long banquet table / buffet line (hero), chai being poured, jalebi frying, gol gappe station with guests, outdoor marquee, staff serving tables, kitchen team photo, venue exteriors/interiors

## Home page copy to approve (Step 4, Dec 2026)
- [ ] Course timeline lines, written for the site (no new facts; please check tone):
  - Welcome drinks: "Fresh juices and mocktails on trays, waiting as your guests arrive."
  - Starters: "Chaat bright with tamarind and mint, kebabs and tikka served hot."
  - Dessert: "Warm gulab jamun, and kheer scattered with pistachio."
  - Chai: "Kashmiri pink chai to close the night."
  (Canapés and Mains reuse the menu's own course lines.)
- [ ] Timeline heading "How the evening unfolds." and intro eyebrow "From the family behind Kashas Royal and Imperial House"
- [ ] Chai photo for the last timeline stop (shown as a placeholder plate for now)

## Home page, second half (Step 5, Dec 2026)
- [ ] Live station one-line captions (in `src/components/sections/LiveStations.tsx`), e.g. "Named for the rhythm of the blades on the tawa." Please check each describes how you actually serve it
- [ ] Photos of each live station: lamb/chicken champ, tawa chicken, tawa keema, taka tak, halwa puri chane, gol gappe, pani puri (placeholders for now; Live BBQ uses the tandoor photo, Jalebi plays the clip)
- [ ] Is the tandoor photo fair to show as "Live BBQ"?
- [ ] Headings written for the site: "Four ways to serve.", "Whatever you're celebrating.", "Five out of five for food hygiene.", "Across London and Essex."
- [ ] Occasions photos are food shots for now; real photos from each kind of event would be better
- [ ] Kashas Royal reviews shown in the family of venues: "4.4★ on Google from 130+ reviews, 4.8★ on Tagvenue". Still current?
- [ ] Map: the gold glow around each kitchen is decorative. Confirm the travel area and any charges
