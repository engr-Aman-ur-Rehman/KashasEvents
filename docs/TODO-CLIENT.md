# Questions for the client (Kashas Events)

Claude Code adds to this list whenever it uses a placeholder. Get these answered before launch.

## Contact & brand
- [x] Kashas Events phone, WhatsApp and email: 07931 813422 and contact@kashasroyal.com (Dec 2026). A kashasevents.com address later?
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
- [x] Service radius: anywhere in England and Wales (Dec 2026). Travel charges: see below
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
- [ ] Timeline heading "How the evening unfolds." and intro eyebrow (now "Outdoor and event catering, London and Essex")
- [ ] Chai photo for the last timeline stop (shown as a placeholder plate for now)

## Home page, second half (Step 5, Dec 2026)
- [x] Live station captions: client asked us to write them (Dec 2026)
- [ ] Your own photos of each live station: lamb/chicken champ, tawa chicken, tawa keema, taka tak, halwa puri chane, gol gappe, pani puri. **Openly licensed stand-ins are in use for now** (client OK, Dec 2026), each marked "Illustrative photo" with its credit: see `stockPhotos` in `src/lib/images.ts` and `public/images/stock/`. Taka tak uses a keema kaleji photo, as no licensed taka tak photo exists
- [x] Tandoor photo as "Live BBQ": yes
- [x] Section headings: client asked us to write them (Dec 2026). Service area now "Anywhere in England and Wales."
- [ ] Occasions photos are food shots for now; real photos from each kind of event would be better
- [x] Kashas Royal reviews (4.4★ Google, 130+ reviews; 4.8★ Tagvenue): current, Dec 2026
- [x] Travel area: anywhere in England and Wales (Dec 2026)
- [ ] Travel charges outside London and Essex, if any (not shown on the site)
- [ ] Hero line and page titles still say "London and Essex" (your core market, and good for local search). Keep, or change to England and Wales?

## Live stations, Occasions and About pages (Step 7, Dec 2026)
- [ ] /live-stations: a second sensory line per station and "Great for" suggestions (e.g. Taka Tak: "Great for: Mehndi nights / Sangeet / Barat"), in `src/lib/stations.ts`. Suggestions, not claims; please check they match how families book each station
- [ ] /occasions: page copy written from your occasions list (wedding paragraph naming Mehndi, Nikkah, Barat and Walima; one paragraph per occasion), in `src/lib/occasions.ts`
- [ ] /occasions: the "wedding programme" band (Mehndi, Nikkah, Barat, Walima, one line each). Add Dholki, Mayun, Jago or others if you'd like them shown
- [ ] /occasions: "Ideas from our menu", six dishes per occasion. We avoided "Popular on the menu" because we don't know what is most ordered; tell us your real favourites per occasion and we can call them that
- [ ] Community and religious gatherings: which ones you cater for (shown as [TBC] on /occasions and the home page)
- [ ] Wake receptions: do you offer this? (docs/CONTENT.md lists it as unconfirmed; not on the site)
- [ ] Photos from real events of each type (weddings, mehndi nights, private, corporate, community); food photos stand in for now
- [ ] /about: the family story, three short paragraphs (how the family began in hospitality; opening Kashas Royal, Imperial House and Kashas Suite; why Kashas Events). Shown as [TBC] prompts until you send it
- [ ] /about: a family photo (past and present) and a team photo (chefs and servers in uniform). Placeholders for now
- [ ] Founders' names and years, if you'd like them mentioned (we won't guess)

## Enquiry form (Step 8, Dec 2026)
- [x] Phone and WhatsApp: 07931 813422; email: contact@kashasroyal.com
- [ ] Resend account: an API key, and verify a sending domain (ideally kashasevents.com) so the "from" address can be e.g. enquiries@kashasevents.com. Until then only test emails go out. See `.env.example`
- [ ] Which inbox should receive enquiries? (`ENQUIRY_TO_EMAIL`; defaults in `.env.example` to contact@kashasroyal.com)
- [ ] Response time promise on the thank-you screen ("within 24 hours"): shown as [TBC]
- [ ] Privacy notice (/privacy): company name, address and how enquiry data is kept. The consent box links to it
- [ ] Instagram handle for Kashas Events (still [TBC] in the footer)

## SEO, sharing and privacy (Step 9, Dec 2026)
- [ ] /privacy: legal company name and number, registered office, ICO registration number, retention period, and the transfer safeguards with Resend and Vercel. Please have the notice reviewed before launch
- [ ] Search: once live, add the site to Google Search Console and submit https://kashasevents.com/sitemap.xml
- [ ] Google Business Profiles for the Romford and Croydon kitchens (the structured data on the site matches these addresses)
- [ ] Kashas Events social profiles (Instagram etc.), to add to the structured data and footer

## Final review before launch (Dec 2026)
- [ ] Menu PDF: the download is 9.7 MB, slow on a phone over 4G. A smaller web version (under 2 MB) would help; we can compress the current one if you're happy with that
- [ ] Live-station stand-in photos (`public/images/stock/`) still need replacing with your own; each is labelled "Illustrative photo" with its credit until then
- [ ] The jalebi video on /live-stations now has a pause button (accessibility rule for moving content). A cleaner clip without the purple cast would look better
- [ ] Before launch: Resend key and verified domain, privacy notice details, the 24-hour reply promise, and the Instagram handle (all listed above) are the items still showing [TBC] or blocking email

