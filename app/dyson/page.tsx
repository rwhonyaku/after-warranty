import Link from "next/link";
import { DysonStructuredData } from "../../components/DysonStructuredData";
import { DysonSymptomLinks } from "../../components/DysonSymptomPage";
import { DysonWarrantyFaq } from "../../components/DysonWarrantyFaq";
import { ManufacturerPage } from "../../components/ManufacturerPage";
import { PolicyTable } from "../../components/PolicyTable";
import { Sources } from "../../components/Sources";

export const metadata = {
  title: "Dyson Warranty: Lifetime Coverage, Length, Claims, and Repair",
  description:
    "Does Dyson have a lifetime warranty? Independent guide to Dyson warranty length, vacuum coverage, claims, UK guarantee wording, and repair after expiration.",
  alternates: {
    canonical: "/dyson",
  },
};

const regions = [
  { name: "USA", code: "usa" },
  { name: "UK", code: "uk" },
  { name: "Canada", code: "canada" },
  { name: "Australia", code: "australia" },
];

const subPages = [
  { name: "Warranty status and terms", slug: "warranty-expired" },
  { name: "Common problems", slug: "common-problems" },
  { name: "Repair options", slug: "repair-options" },
  { name: "Cost ranges", slug: "cost-ranges" },
  { name: "Replace vs. repair", slug: "replace-vs-repair" },
  { name: "Parts and support", slug: "parts-support" },
];

const warrantyAnswerRows = {
  headers: ["Dyson warranty question", "Fast answer", "Best next page"],
  rows: [
    [
      "Does Dyson have a lifetime warranty?",
      "No. Dyson uses limited warranty or guarantee terms; expected product life is not the same as lifetime coverage.",
      "Use the UK warranty/guarantee page if you are in the UK, or the USA warranty page if your claim is US-based.",
    ],
    [
      "How long is Dyson warranty?",
      "It depends on product category, region, and sale condition. Many cordless vacuums, hair-care tools, and air-treatment products are commonly 2-year products; corded vacuums can be longer.",
      "Start with the exact product category before treating a broad Dyson warranty answer as final.",
    ],
    [
      "Dyson warranty claim",
      "A claim usually depends on product type, purchase date, proof of purchase, sale condition, and whether the issue looks like a covered defect rather than wear, damage, or maintenance.",
      "If the term has ended, move to after-warranty repair options, repair costs, or replacement guidance.",
    ],
    [
      "Dyson vacuum warranty",
      "The important split is cordless versus corded. A Dyson vacuum warranty search is too broad unless you know which type and model you own.",
      "Use the regional warranty page, then move to parts or repair if the fault is already outside coverage.",
    ],
  ],
};

export default function DysonHubPage() {
  return (
    <ManufacturerPage
      title="Dyson warranty: lifetime coverage, length, claims, and repair"
      intro="Start here for broad Dyson warranty searches: Dyson does not have a lifetime warranty, warranty length depends on product category and region, and an expired term usually turns the question into paid parts, service, repair cost, or replacement."
      region="Global"
      manufacturer="Dyson"
    >
      <DysonStructuredData
        title="Dyson warranty: lifetime coverage, length, claims, and repair"
        description="Independent Dyson warranty guide covering lifetime-warranty myths, warranty length, claims, vacuum coverage, UK guarantee wording, after-warranty service, and repair-versus-replacement next steps."
        path="/dyson"
        pageType="CollectionPage"
      />
      <section className="surface-card">
        <h3>Dyson warranty: the fast answer</h3>
        <p>
          Dyson does not have a lifetime warranty. Most Dyson warranty and
          guarantee answers start with the product category: cordless vacuums,
          corded vacuums, hair-care tools, air-treatment products, accessories,
          and refurbished products should not be assumed to share the same
          term. If the product is still inside its stated term, the next
          question is whether the issue looks like a covered defect. If the
          term has expired, the next question is paid parts, after-warranty
          service, repair cost, or replacement.
        </p>
        <div className="topic-list" style={{ marginTop: "14px" }}>
          <Link href="/dyson/warranty/uk">
            Dyson warranty UK: length, coverage, and claims
          </Link>
          <Link href="/dyson/warranty-expired/uk">
            Dyson warranty expired UK: repair and next steps
          </Link>
          <Link href="/dyson/warranty-expired/usa">
            How long is Dyson warranty? USA warranty and claims
          </Link>
          <Link href="/dyson/common-problems/usa">
            Dyson common problems after warranty
          </Link>
          <Link href="/dyson/cost-ranges/usa">
            Dyson repair cost ranges after warranty
          </Link>
          <Link href="/dyson/repair-options/usa">
            Dyson after warranty service and repair options
          </Link>
          <Link href="/dyson/replace-vs-repair/usa">
            Are Dyson repairs worth it after warranty?
          </Link>
        </div>
      </section>

      <h3>Quick answers for common Dyson warranty searches</h3>
      <PolicyTable
        headers={warrantyAnswerRows.headers}
        rows={warrantyAnswerRows.rows}
      />

      <DysonWarrantyFaq />

      <section className="section-stack">
        <div className="section-heading">
          <div className="eyebrow">How to use this section</div>
          <h2>Most Dyson post-warranty confusion falls into four buckets.</h2>
          <p>
            Most Dyson post-warranty searches come down to a small set of
            decisions: whether coverage has ended, whether the fault points to a
            simple part or a larger repair, what service path still exists, and
            whether the machine is worth further spend.
          </p>
        </div>

        <div className="grid-3">
          <article className="surface-card">
            <h3>Warranty expired and not sure what changes?</h3>
            <p>
              Start with the warranty page if the main confusion is whether the
              issue still belongs in a support conversation or has become an
              out-of-pocket repair question.
            </p>
          </article>

          <article className="surface-card">
            <h3>Trying to price a repair?</h3>
            <p>
              Read cost ranges with repair options. Price alone is not enough
              if the likely fix depends on service-only parts or bundled
              assemblies.
            </p>
          </article>

          <article className="surface-card">
            <h3>Deciding whether to replace it?</h3>
            <p>
              Use replace-vs-repair after identifying the likely fault. The
              decision changes once the issue looks bigger than a routine part
              swap.
            </p>
          </article>
        </div>
      </section>

      <section className="grid-2">
        <article className="info-section">
          <h3>Start here if the main problem is coverage, cost, or service access</h3>
          <div className="topic-list">
            <Link href="/dyson/warranty/uk">
              Dyson warranty UK: length, coverage, and claims
            </Link>
            <Link href="/dyson/warranty-expired/uk">
              Dyson warranty expired UK: repair and next steps
            </Link>
            <Link href="/dyson/out-of-warranty">
              Dyson out of warranty: what changes now
            </Link>
            <Link href="/dyson/warranty-expired/usa">
              How long is Dyson warranty? USA warranty and claims
            </Link>
            <Link href="/dyson/cost-ranges/usa">
              Dyson repair cost ranges after warranty
            </Link>
            <Link href="/dyson/repair-options/usa">
              Dyson after warranty service and repair options
            </Link>
            <Link href="/dyson/parts-support/usa">
              Dyson parts and support options
            </Link>
          </div>
        </article>

        <article className="info-section">
          <h3>Use these when the first answer still leaves a harder decision</h3>
          <div className="topic-list">
            <Link href="/dyson/common-problems/usa">
              Common Dyson problems after warranty
            </Link>
            <Link href="/dyson/replace-vs-repair/usa">
              Are Dyson repairs worth it after warranty?
            </Link>
            <Link href="/dyson/repair-options/usa">
              Dyson repair after warranty
            </Link>
            <Link href="/dyson/parts-support/usa">
              Dyson spare parts and support help
            </Link>
          </div>
        </article>
      </section>

      <section className="surface-card">
        <h3>Start with the symptom if the machine is already acting up</h3>
        <p>
          If the warranty question has already turned into a machine problem,
          these pages help separate smaller upkeep or parts issues from repairs
          that may involve the main body, power path, or a bigger
          repair-versus-replacement decision.
        </p>
        <div style={{ marginTop: "14px" }}>
          <DysonSymptomLinks title="Dyson symptom pages after warranty" />
        </div>
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <div className="eyebrow">Regional entry points</div>
          <h2>Live Dyson coverage by region</h2>
          <p>
            Choose the region most relevant to your support, pricing, and
            service-path context. Regional pages are only useful when support
            handling or product terms actually change.
          </p>
        </div>

        <div className="region-grid">
          {regions.map((region) => (
            <article key={region.code} className="region-card">
              <div className="region-card__top">
                <span className="region-card__label">{region.name}</span>
                <div className="region-card__title">
                  Dyson in {region.name}
                </div>
                <p>
                  Open the post-warranty page that matches the decision you are
                  actually trying to make.
                </p>
              </div>

              <div className="topic-list">
                {region.code === "uk" && (
                  <>
                    <Link href="/dyson/warranty/uk">
                      Dyson warranty UK: length, coverage, and claims
                    </Link>
                    <Link href="/dyson/warranty-expired/uk">
                      Dyson warranty expired UK: repair and next steps
                    </Link>
                  </>
                )}
                {subPages
                  .filter((page) => region.code !== "uk" || page.slug !== "warranty-expired")
                  .map((page) => (
                  <Link
                    key={`${region.code}-${page.slug}`}
                    href={`/dyson/${page.slug}/${region.code}`}
                  >
                    {page.name}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-note">
        <strong>What makes Dyson different.</strong>
        <p>
          Dyson questions often stop being about the original symptom and turn
          into <Link href="/dyson/parts-support/usa">parts access</Link>,{" "}
          <Link href="/dyson/repair-options/usa">service handling</Link>, or
          whether the quoted fix is tied to a larger assembly. That is why this
          section is organized
          around post-warranty decisions rather than generic product copy.
        </p>
      </section>

      <section className="editorial-note">
        <strong>How this Dyson guide is assembled.</strong>
        <p>
          The factual base is official Dyson warranty, support, parts, and
          repair information. The added value here is the independent consumer
          interpretation: separating warranty length from warranty claims,
          separating warranty claims from paid service, and routing owners to
          cost or replace-versus-repair guidance when the official support page
          no longer answers the practical decision.
        </p>
      </section>

      <Sources
        items={[
          { label: "Dyson Limited Warranty Terms", href: "https://www.dyson.com/inside-dyson/terms/the-dyson-limited-warranty" },
          { label: "Dyson Global Support", href: "https://www.dyson.com/support" },
          { label: "Dyson Spare Parts", href: "https://www.dyson.com/spare-parts" },
        ]}
      />
    </ManufacturerPage>
  );
}
