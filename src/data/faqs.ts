/**
 * FAQs from docs/CONTENT.md §5. `answer` is confirmed copy; `tbc` names what
 * the client still has to confirm (shown as a visible [TBC]). Never fill a
 * [TBC] with a guess.
 */
export interface Faq {
  q: string;
  answer?: string;
  tbc?: string;
}

export const faqs: Faq[] = [
  {
    q: "Do you cater at any venue?",
    answer: "Yes. We cater at marquees, homes, halls, hotels and offices anywhere in England and Wales.",
    tbc: "Any kitchen or space requirements at the venue",
  },
  { q: "Is your food halal?", tbc: "Halal wording, and whether it applies to all Kashas Events catering" },
  {
    q: "Can we have a tasting?",
    answer: "Yes. Every bespoke menu is built through a private tasting and consultation.",
    tbc: "Whether the tasting is free or chargeable",
  },
  {
    q: "Do you cater for vegetarians and dietary needs?",
    answer: "Yes. Every course has vegetarian options, and we plan around allergies and dietary requirements.",
  },
  { q: "What's the minimum number of guests?", tbc: "Minimum guest numbers" },
  {
    q: "Do you provide waiting staff, crockery and cutlery?",
    answer: "Our own staff serve at every event.",
    tbc: "Whether crockery and cutlery are included or hired",
  },
  { q: "How far in advance should we book?", tbc: "Recommended booking notice" },
  {
    q: "Can you also provide a venue or décor?",
    answer:
      "Our family of venues (Kashas Royal, Imperial House Banqueting and Kashas Suite Croydon) can host your event with décor and staging. Ask us about combining venue and catering.",
  },
];
