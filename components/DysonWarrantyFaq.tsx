import Link from "next/link";

interface DysonWarrantyFaqProps {
  region?: string;
}

const warrantyFactsByRegion: Record<
  string,
  {
    shortTerm: string;
    vacuumTerm: string;
    sourceLabel: string;
    sourceHref: string;
  }
> = {
  usa: {
    shortTerm:
      "Dyson US commonly lists 2 years for cordless vacuums, hair care, air treatment, headphones, and accessories, and 5 years for corded vacuums, lighting, and hand dryers. Refurbished machines can have shorter terms.",
    vacuumTerm:
      "For Dyson vacuums in the USA, the common split is 2 years for cordless vacuums and 5 years for corded vacuums, with model and sale condition still important.",
    sourceLabel: "Dyson US limited warranty terms",
    sourceHref: "https://www.dyson.com/inside-dyson/terms/the-dyson-limited-warranty",
  },
  uk: {
    shortTerm:
      "Dyson UK warranty length is usually category-based: many cordless vacuums, hair care, lighting, and air-treatment products are commonly treated as 2-year guarantee products, while corded vacuums are commonly shown with longer coverage.",
    vacuumTerm:
      "For Dyson vacuum warranty UK searches, the key split is cordless versus corded. Cordless vacuums are commonly 2-year products; corded vacuums can be longer.",
    sourceLabel: "Dyson UK support",
    sourceHref: "https://www.dyson.co.uk/support",
  },
  canada: {
    shortTerm:
      "Dyson warranty length in Canada depends on the product category and model, with cordless vacuums, corded vacuums, air treatment, hair care, and refurbished products not all treated the same.",
    vacuumTerm:
      "For Dyson vacuum warranty in Canada, confirm the exact model and whether it is cordless, corded, new, or refurbished before assuming the term.",
    sourceLabel: "Dyson Canada support",
    sourceHref: "https://www.dysoncanada.ca/en/support",
  },
  australia: {
    shortTerm:
      "Dyson warranty length in Australia depends on product category and model, and consumer-law rights may sit alongside the manufacturer warranty.",
    vacuumTerm:
      "For Dyson vacuum warranty in Australia, confirm the exact model, product category, and sale condition before relying on a single term.",
    sourceLabel: "Dyson Australia support",
    sourceHref: "https://www.dyson.com.au/support",
  },
};

function regionPath(region: string | undefined, page: string) {
  return `/dyson/${page}/${region ?? "usa"}`;
}

export function getDysonWarrantyFacts(region?: string) {
  return warrantyFactsByRegion[region ?? "usa"] ?? warrantyFactsByRegion.usa;
}

export function DysonWarrantyFaq({ region }: DysonWarrantyFaqProps) {
  const warrantyHref = regionPath(region, "warranty-expired");
  const repairHref = regionPath(region, "repair-options");
  const costHref = regionPath(region, "cost-ranges");
  const replaceHref = regionPath(region, "replace-vs-repair");
  const facts = getDysonWarrantyFacts(region);

  return (
    <section className="surface-card">
      <h3>Dyson warranty quick answers</h3>
      <div className="faq-answer-grid">
        <div>
          <h4>How long is the Dyson warranty?</h4>
          <p>
            {facts.shortTerm} The safest check is still the exact model,
            region, proof of purchase, and sale condition.
          </p>
        </div>

        <div>
          <h4>Does Dyson have a lifetime warranty?</h4>
          <p>
            No. Dyson uses limited warranty or guarantee terms, not lifetime
            coverage. A long product life, parts availability, or consumer-law
            rights is not the same thing as a lifetime Dyson warranty.
          </p>
        </div>

        <div>
          <h4>Dyson vacuum warranty</h4>
          <p>
            {facts.vacuumTerm} This is why a broad “Dyson warranty” search
            often needs a product-category check before the answer is useful.
          </p>
        </div>

        <div>
          <h4>Dyson warranty claim</h4>
          <p>
            A claim is strongest when the product is still inside the stated
            term and the issue looks like a covered defect. After expiration,
            the same support contact may become a paid parts or{" "}
            <Link href={repairHref}>repair-service question</Link>.
          </p>
        </div>

        <div>
          <h4>What happens after warranty expiration?</h4>
          <p>
            Dyson support material may still help, but coverage usually stops
            being the main answer. Start with{" "}
            <Link href={warrantyHref}>what changes after warranty expiration</Link>, then
            compare parts, service, cost, and replacement pressure.
          </p>
        </div>

        <div>
          <h4>After warranty service and repair</h4>
          <p>
            Repair after warranty is more plausible when the fault is narrow,
            such as a battery, filter, charger, or attachment. Compare{" "}
            <Link href={repairHref}>after warranty service options</Link>,{" "}
            <Link href={costHref}>repair costs</Link>, and{" "}
            <Link href={replaceHref}>whether repair is still worth it</Link>.
          </p>
        </div>
      </div>
      <p className="source-mini">
        Source basis:{" "}
        <a href={facts.sourceHref} rel="noopener noreferrer">
          {facts.sourceLabel}
        </a>
        . This page adds independent plain-English context, not official claim
        handling.
      </p>
    </section>
  );
}
