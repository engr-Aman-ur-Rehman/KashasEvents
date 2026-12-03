import { Section } from "@/components/ui/Section";
import { FamilyOfVenues, HygieneBlock } from "./TrustBlocks";

/** Home trust section: the hygiene seal, then the family of venues as ruled name plates. */
export function Trust() {
  return (
    <Section tone="parchment" aria-labelledby="trust-title">
      <div className="container-site">
        <HygieneBlock headingId="trust-title" />
        <div className="mt-20 md:mt-28">
          <FamilyOfVenues />
        </div>
      </div>
    </Section>
  );
}
