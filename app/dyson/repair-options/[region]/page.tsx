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
    title: `Dyson After-Warranty Service and Repair Options in ${regionLabel}`,
    description:
      `Independent guide to Dyson after-warranty service in ${regionLabel}: warranty claim limits, official support, independent repair, parts replacement, and cost tradeoffs.`,
    alternates: {
      canonical: `/dyson/repair-options/${region}`,
    },
  };
}

export default function DysonRepairOptionsPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = React.use(params);

  if (!allowedRegions.includes(region)) {
    notFound();
  }
  const pageTitle = `Dyson after-warranty service and repair options (${region.toUpperCase()})`;
  const pageDescription = `Independent guide to Dyson after-warranty service in ${region.toUpperCase()}, including warranty claim limits, official support, independent repair, parts replacement, and cost tradeoffs.`;
  const warrantyStatusHref =
    region === "uk" ? "/dyson/warranty/uk" : `/dyson/warranty-expired/${region}`;
  const warrantyStatusLabel =
    region === "uk"
      ? "Dyson warranty UK length and claim basics"
      : "Dyson warranty length and claim basics";

  const repairPathways = {
    headers: ["Pathway", "What usually happens", "What changes the decision"],
    rows: [
      ["Official Dyson service", "Handled through Dyson support and its repair process", "This route matters most when the fault may involve service-only parts, larger assemblies, or model-specific handling."],
      ["Authorized third-party providers", "Third-party service working within Dyson's wider support network", "The main questions are whether the provider is available for the product line and what repair scope they actually handle."],
      ["Independent repair shops", "Outside Dyson's own support channel", "This can suit faults that are narrower than a full factory-style repair, but parts access and repair scope are not the same as official service."],
      ["Owner-managed part replacement", "The owner sources a part and handles replacement directly", "This only fits when the fault is already narrowed down to a clear user-replaceable item."],
    ],
  };

  const serviceAvailability = {
    headers: ["Service format", "Where it shows up", "What changes once that format is involved"],
    rows: [
      ["Carry-in service", "Where there is a physical service location or intake point", "It can reduce shipping and coordination, but it still depends on the product line and the local service footprint."],
      ["Mail-in service", "Common where support is centralized", "Transit, packaging, delays, and handling become part of the total repair process, not just the repair itself."],
      ["Engineer or in-home formats", "Only on some products or in some markets", "What matters here is not convenience alone, but whether the service format changes the amount of coordination, waiting, or follow-up involved."],
    ],
  };

  return (
    <ManufacturerPage
      title={pageTitle}
      intro="If the warranty no longer answers the question, the next step is choosing the right repair path: official Dyson service, support-led handling, independent repair, or a parts-first fix."
      region={region}
      manufacturer="Dyson"
      extraNavItems={[{ name: "Parts", slug: "parts-support" }]}
    >
      <DysonStructuredData
        title={pageTitle}
        description={pageDescription}
        path={`/dyson/repair-options/${region}`}
        region={region}
      />
      <QuickAnswer
        title="After-warranty service: short answer"
        bullets={[
          "A Dyson warranty claim is different from after-warranty service: once coverage is expired, the same issue may become a paid repair or paid parts question.",
          "Official service matters most when the issue may involve internal assemblies, support-only parts access, or model-specific handling.",
          "Independent repair or parts replacement can make sense when the fault is clearly narrower than a full service case.",
        ]}
      >
        <p>
          Most people searching for after warranty service are trying to work
          out whether the machine still belongs with Dyson support, a local
          repair route, a replacement part, or a replacement decision. If you
          still need to confirm warranty status first, start with{" "}
          <Link href={warrantyStatusHref}>{warrantyStatusLabel}</Link>. If the
          issue sounds more like a part than a full repair,{" "}
          <Link href={`/dyson/parts-support/${region}`}>
            parts and support options
          </Link>{" "}
          may be the better next stop.
        </p>
      </QuickAnswer>

      <DysonWarrantyFaq region={region} />

      {region === "usa" && (
        <DysonSymptomLinks title="Symptom pages that often lead to repair options" />
      )}

      <h3>Why different repair routes solve different versions of the problem</h3>
      <PolicyTable headers={repairPathways.headers} rows={repairPathways.rows} />

      <h3>Where service format changes the decision</h3>
      <PolicyTable headers={serviceAvailability.headers} rows={serviceAvailability.rows} />

      <section className="editorial-note">
        <strong>Why this matters before comparing quotes.</strong>
        <p>
          The mistake is comparing quotes before working out what kind of repair
          is actually being quoted. A local fix, a service-led repair, and a
          parts-only replacement can look similar at first, but they are not
          solving the same problem. Official service may price the job as a
          larger assembly or full machine servicing, while an independent
          repair may be trying to fix a narrower fault. Parts access can also
          change the size of the repair itself. That is why the &quot;same repair&quot;
          often is not actually the same repair. That is also why{" "}
          <Link href={`/dyson/cost-ranges/${region}`}>cost ranges</Link> and{" "}
          <Link href={`/dyson/replace-vs-repair/${region}`}>
            when repair stops making sense
          </Link>{" "}
          are closely tied to this page.
        </p>
      </section>

      <section className="grid-2">
        <ActionChecklist
          title="What makes the repair-path choice harder than it sounds"
          items={[
            "Start with the likely repair type: replacement part, uncertain symptom, or internal fault.",
            "Read cost ranges alongside this page if the issue already points toward formal service or a larger assembly.",
            "Use parts support if the real question is still about finding the right part rather than booking a repair.",
          ]}
        />

        <RelatedLinks
          title="Next pages once the route starts affecting cost or replacement pressure"
          links={[
            {
              href: warrantyStatusHref,
              label: warrantyStatusLabel,
            },
            {
              href: `/dyson/cost-ranges/${region}`,
              label: "Dyson repair costs after warranty",
            },
            {
              href: `/dyson/common-problems/${region}`,
              label: "Common Dyson problems after warranty",
            },
            {
              href: `/dyson/replace-vs-repair/${region}`,
              label: "Are Dyson repairs worth it after warranty?",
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
          { label: `Dyson Service Information (${region.toUpperCase()})`, href: "https://www.dyson.com/support/repairs-and-servicing-information" },
          { label: "Dyson Spare Parts and Guides", href: "https://www.dyson.com/spare-parts" },
          { label: "Dyson Warranty Terms", href: "https://www.dyson.com/inside-dyson/terms/the-dyson-limited-warranty" },
        ]}
      />
    </ManufacturerPage>
  );
}
