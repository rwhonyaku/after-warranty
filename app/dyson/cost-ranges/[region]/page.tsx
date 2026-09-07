import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DysonStructuredData } from "../../../../components/DysonStructuredData";
import { DysonSymptomLinks } from "../../../../components/DysonSymptomPage";
import { DysonWarrantyFaq } from "../../../../components/DysonWarrantyFaq";
import { ManufacturerPage } from "../../../../components/ManufacturerPage";
import { PolicyTable } from "../../../../components/PolicyTable";
import {
  ActionChecklist,
  QuickAnswer,
  RelatedLinks,
} from "../../../../components/ReferenceCallouts";
import { Sources } from "../../../../components/Sources";

const allowedRegions = ["usa", "uk", "canada", "australia"];
const regionLabels: Record<string, string> = {
  usa: "USA",
  uk: "UK",
  canada: "Canada",
  australia: "Australia",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ region: string }>;
}): Promise<Metadata> {
  const { region } = await params;
  const regionLabel = regionLabels[region] ?? region.toUpperCase();

  return {
    title: `Dyson Repair Cost After Warranty in ${regionLabel}: What Changes`,
    description:
      `Independent Dyson repair-cost guide for ${regionLabel}: what happens after warranty, which repairs stay contained, and when replacement starts to make sense.`,
    alternates: {
      canonical: `/dyson/cost-ranges/${region}`,
    },
  };
}

export default function DysonCostRangesPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = React.use(params);

  if (!allowedRegions.includes(region)) {
    notFound();
  }
  const pageTitle = `Dyson repair cost after warranty (${region.toUpperCase()})`;
  const pageDescription = `Independent Dyson repair-cost guide for ${region.toUpperCase()}: what happens after warranty, which repairs stay contained, and when replacement starts to make sense.`;
  const warrantyStatusHref =
    region === "uk" ? "/dyson/warranty/uk" : `/dyson/warranty-expired/${region}`;
  const warrantyStatusLabel =
    region === "uk"
      ? "Dyson warranty UK length and claim basics"
      : "Dyson warranty length and claim basics";

  const partsData = {
    headers: ["Fault or part category", "How big the cost can feel", "What makes it grow"],
    rows: [
      ["Battery replacement", "Often lower than a major internal repair, but still meaningful", "The cost depends on the model, battery design, and whether the issue is truly isolated to the battery."],
      ["Cleaner head or attachment replacement", "Can stay manageable when limited to one part, but increases quickly when the component is large or tied to other parts", "Product line and attachment design matter, especially when the head is a large share of the total replacement cost."],
      ["Filter and smaller consumable parts", "Lower-cost than assembly work in many cases", "The total can still stack up if the machine has more than one worn or restricted component."],
      ["Main body or internal assembly faults", "Often where costs move into a range where replacement becomes a serious option", "The quote often includes a full assembly and service, not just one failed part."],
      ["Hair-care or specialty product internals", "More dependent on service handling than public parts pricing", "A direct parts price may not tell the full story if the repair is routed through formal service."],
    ],
  };

  const serviceData = {
    headers: ["Service element", "What it does to the bill", "What changes once it is involved"],
    rows: [
      ["Formal service handling", "Can combine labour, diagnostics, shipping, and replacement assemblies", "The part price is only one part of the total once service, labour, or shipping are included."],
      ["Diagnostics or inspection", "May be included, charged separately, or folded into a repair quote", "This changes how expensive a borderline repair feels before any part is replaced."],
      ["Independent repair", "Can look lighter than a formal service quote on some faults", "That comparison only holds if the repair scope is genuinely the same and parts access is not the limiting factor."],
    ],
  };

  return (
    <ManufacturerPage
      title={pageTitle}
      intro="Once a Dyson warranty claim becomes a paid repair question, the useful answer is not one exact price. It is whether the fault looks like a contained part, formal service, or replacement-level spend."
      region={region}
      manufacturer="Dyson"
      extraNavItems={[{ name: "Parts", slug: "parts-support" }]}
    >
      <DysonStructuredData
        title={pageTitle}
        description={pageDescription}
        path={`/dyson/cost-ranges/${region}`}
        region={region}
      />
      <QuickAnswer
        title="Repair cost after warranty: short answer"
        bullets={[
          "Dyson repair cost after warranty depends mostly on whether the fault is a small part, a larger assembly, or a formal service case.",
          "Battery, charger, filter, and accessory issues are not the same kind of cost decision as main-body or internal faults.",
          "If the repair starts competing with replacement value, move from price-checking to a replace-versus-repair decision.",
        ]}
      >
        <p>
          If you arrived from a Dyson warranty search, first confirm whether
          coverage still applies on the{" "}
          <Link href={warrantyStatusHref}>{warrantyStatusLabel}</Link>. If the
          warranty is expired, compare{" "}
          <Link href={`/dyson/repair-options/${region}`}>
            after-warranty service options
          </Link>{" "}
          before treating any repair cost as a simple one-part price.
        </p>
      </QuickAnswer>

      <DysonWarrantyFaq region={region} />

      {region === "usa" && (
        <DysonSymptomLinks title="Symptom pages that often lead to repair-cost questions" />
      )}

      <h3>Which repair categories stay contained and which ones expand</h3>
      <PolicyTable headers={partsData.headers} rows={partsData.rows} />

      <h3>Where service handling changes the number people expect to pay</h3>
      <PolicyTable headers={serviceData.headers} rows={serviceData.rows} />

      <section className="editorial-note">
        <strong>Why Dyson repair costs are hard to estimate from a search.</strong>
        <p>
          Most repair cost searches assume there is one price for one fault,
          but that is not how these repairs usually work.
        </p>
        <p>
          A &quot;Dyson repair cost&quot; can mean very different situations: replacing
          one external part such as a battery or cleaner head, fixing an
          internal issue that requires disassembly or a full assembly
          replacement, or sending the machine through a formal service process
          that includes inspection, handling, and parts together.
        </p>
        <p>
          That difference is what creates the gap between lower, contained
          costs and much higher totals. The visible symptom is often smaller
          than the repair behind it. What looks like one failed part can turn into a
          larger repair if the problem affects connected components or internal
          assemblies.
        </p>
        <p>
          That is why two people searching for &quot;Dyson repair cost&quot; can end up
          with very different outcomes even when the machines seem to have
          similar issues at the start. Official service may price the job as a
          larger assembly or full service process, while an independent repair
          may be trying to fix a narrower fault. Those are not directly
          comparable approaches. See{" "}
          <Link href={`/dyson/repair-options/${region}`}>
            how different service paths affect total cost
          </Link>
          .
        </p>
      </section>

      <section className="editorial-note">
        <strong>When the decision changes.</strong>
        <p>
          The decision usually changes when the cost is no longer about one
          failed part and starts including a larger assembly, formal service,
          or both. That is usually the point where{" "}
          <Link href={`/dyson/replace-vs-repair/${region}`}>
            replace-vs-repair
          </Link>{" "}
          becomes the more useful question.
        </p>
      </section>

      <section className="grid-2">
        <ActionChecklist
          title="What makes repair cost hard to judge from a search result"
          items={[
            "Identify whether the issue is a single part or a larger assembly before comparing costs.",
            "Separate formal service, local repair, and direct parts pricing instead of treating them like versions of the same quote.",
            "Move to replace-vs-repair once the bill includes more than one part, a larger assembly, or formal service.",
          ]}
        />

        <RelatedLinks
          title="Next pages when cost stops being just a price question"
          links={[
            {
              href: warrantyStatusHref,
              label: warrantyStatusLabel,
            },
            {
              href: `/dyson/repair-options/${region}`,
              label: "Dyson repair warranty and service options",
            },
            {
              href: `/dyson/replace-vs-repair/${region}`,
              label: "Are Dyson repairs worth it after warranty?",
            },
            {
              href: `/dyson/common-problems/${region}`,
              label: "Common Dyson problems after warranty",
            },
            {
              href: `/dyson/parts-support/${region}`,
              label: "Dyson parts and support options",
            },
          ]}
        />
      </section>

      <Sources
        items={[
          { label: `Dyson Spare Parts (${region.toUpperCase()})`, href: "https://www.dyson.com/spare-parts" },
          { label: "Dyson Repairs and Servicing", href: "https://www.dyson.com/support/repairs-and-servicing-information" },
        ]}
      />
    </ManufacturerPage>
  );
}
