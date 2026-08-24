import Link from "next/link";
import type { Metadata } from "next";
import { DysonStructuredData } from "../../../../components/DysonStructuredData";
import { DysonWarrantyFaq } from "../../../../components/DysonWarrantyFaq";
import { ManufacturerPage } from "../../../../components/ManufacturerPage";
import { PolicyTable } from "../../../../components/PolicyTable";
import {
  ActionChecklist,
  QuickAnswer,
  RelatedLinks,
} from "../../../../components/ReferenceCallouts";
import { Sources } from "../../../../components/Sources";

export const metadata: Metadata = {
  title: "Dyson Warranty UK: How Long It Lasts, Coverage & Claims",
  description:
    "Independent Dyson warranty UK guide to how long coverage lasts, what claims usually depend on, and how warranty differs for vacuums, Airwrap, and hair dryers.",
  alternates: {
    canonical: "/dyson/warranty/uk",
  },
};

const warrantyRows = {
  headers: ["Dyson UK warranty question", "Plain-English answer", "What to check next"],
  rows: [
    [
      "How long is Dyson warranty?",
      "Dyson UK warranty length is category-based. Many cordless vacuums, hair-care tools, and air-treatment products are commonly treated as 2-year guarantee products.",
      "Confirm the exact model, purchase date, and whether the product was sold new, refurbished, as an accessory, or as a spare.",
    ],
    [
      "Dyson vacuum warranty UK",
      "The important split is cordless versus corded. Cordless vacuums are commonly 2-year products; corded vacuums can be longer.",
      "Do not assume every Dyson vacuum has the same warranty just because the product is a vacuum.",
    ],
    [
      "Dyson Airwrap and hair dryer warranty",
      "Hair-care tools are usually treated separately from vacuum cleaners, so the vacuum warranty answer should not be reused for an Airwrap, Supersonic, or similar product.",
      "Check the official Dyson UK support path for the exact product and proof-of-purchase requirement.",
    ],
    [
      "Does Dyson have a lifetime warranty?",
      "No. Dyson uses limited warranty or guarantee terms. A long expected product life is not the same thing as lifetime coverage.",
      "If the term has ended, move from warranty to paid parts, service, repair cost, or replacement context.",
    ],
  ],
};

const claimRows = {
  headers: ["Situation", "What it usually means", "Better next page"],
  rows: [
    [
      "Still inside the warranty or guarantee term",
      "A warranty claim may make sense if the problem looks like a covered defect and the purchase date can be confirmed.",
      "Use Dyson UK support for official claim handling.",
    ],
    [
      "Term has expired",
      "The same problem may become a paid repair, paid parts, or service decision rather than a warranty claim.",
      "Read what changes after Dyson warranty expiration.",
    ],
    [
      "The issue looks like wear, filter upkeep, accidental damage, or a consumable part",
      "Warranty wording may not be the main issue even if the product is still within a stated term.",
      "Compare common problems, parts support, and repair options.",
    ],
  ],
};

export default function DysonWarrantyUkPage() {
  return (
    <ManufacturerPage
      title="Dyson warranty UK: how long it lasts, coverage, and claims"
      intro="A focused UK guide for checking Dyson warranty length, coverage, and claim basics before the issue becomes an out-of-warranty repair question."
      region="uk"
      manufacturer="Dyson"
      extraNavItems={[{ name: "Warranty UK", slug: "warranty" }, { name: "Parts", slug: "parts-support" }]}
    >
      <DysonStructuredData
        title="Dyson warranty UK: how long it lasts, coverage, and claims"
        description="Independent Dyson warranty UK guide covering warranty length, lifetime-warranty myths, vacuum, Airwrap, and hair dryer coverage, claim basics, and expiration context."
        path="/dyson/warranty/uk"
        region="uk"
      />

      <QuickAnswer
        title="Dyson warranty UK: short answer"
        bullets={[
          "Dyson does not have a lifetime warranty in the UK; Dyson uses limited guarantee or warranty terms.",
          "Many Dyson UK cordless vacuums, hair-care tools, and air-treatment products are commonly treated as 2-year guarantee products.",
          "For Dyson vacuum warranty UK searches, the key distinction is cordless versus corded: corded vacuums can have longer coverage than cordless vacuums.",
        ]}
      >
        <p>
          Dyson warranty length in the UK depends on the exact product category,
          model, purchase date, and sale condition. Dyson does not offer a
          lifetime warranty; coverage is limited and product-specific. If you
          are checking a vacuum, Airwrap, hair dryer, purifier, accessory, or
          refurbished product, confirm the exact category before starting a
          claim through Dyson UK support. If your term has already ended, the
          next question is usually{" "}
          <Link href="/dyson/warranty-expired/uk">
            what happens after Dyson warranty expiration
          </Link>
          . If the product is already faulty, compare{" "}
          <Link href="/dyson/repair-options/uk">after-warranty service options</Link>,{" "}
          <Link href="/dyson/cost-ranges/uk">repair cost context</Link>, and{" "}
          <Link href="/dyson/replace-vs-repair/uk">whether repair is still worth it</Link>.
        </p>
      </QuickAnswer>

      <DysonWarrantyFaq region="uk" />

      <h3>How long Dyson warranty usually lasts in the UK</h3>
      <PolicyTable headers={warrantyRows.headers} rows={warrantyRows.rows} />

      <section className="editorial-note">
        <strong>Why this page is different from Dyson support.</strong>
        <p>
          Dyson support is the official place to confirm your guarantee, register
          a machine, or begin a claim. This page is an independent interpretation
          layer: it separates broad warranty-length searches from claim
          eligibility, then routes you to expiration, repair, cost, or
          replacement guidance when the official warranty answer is not the whole
          decision.
        </p>
      </section>

      <h3>When a Dyson warranty claim makes sense</h3>
      <PolicyTable headers={claimRows.headers} rows={claimRows.rows} />

      <section className="grid-2">
        <ActionChecklist
          title="Before treating this as a warranty claim"
          items={[
            "Find the exact model and product category; cordless vacuum, corded vacuum, hair care, air treatment, accessories, and spares should not be lumped together.",
            "Check whether the product was sold new, refurbished, as a spare, or through another sale condition that may affect the term.",
            "Separate covered-defect questions from wear, maintenance, filters, consumables, accidental damage, or a paid repair decision.",
          ]}
        />

        <RelatedLinks
          title="Next Dyson UK pages"
          links={[
            {
              href: "/dyson/warranty-expired/uk",
              label: "What happens after Dyson warranty expires",
            },
            {
              href: "/dyson/repair-options/uk",
              label: "Dyson after-warranty service options",
            },
            {
              href: "/dyson/cost-ranges/uk",
              label: "Dyson repair cost after warranty",
            },
            {
              href: "/dyson/common-problems/uk",
              label: "Common Dyson problems after warranty",
            },
            {
              href: "/dyson/replace-vs-repair/uk",
              label: "Repair or replace a Dyson after warranty",
            },
          ]}
        />
      </section>

      <Sources
        items={[
          { label: "Dyson UK Support", href: "https://www.dyson.co.uk/support" },
          { label: "Dyson UK Spare Parts", href: "https://www.dyson.co.uk/support/journey/spare-parts" },
        ]}
      />
    </ManufacturerPage>
  );
}
