import Link from "next/link";
import { DysonStructuredData } from "../../components/DysonStructuredData";
import { DysonSymptomLinks } from "../../components/DysonSymptomPage";
import { DysonWarrantyFaq } from "../../components/DysonWarrantyFaq";
import { ManufacturerPage } from "../../components/ManufacturerPage";
import { Sources } from "../../components/Sources";

export const metadata = {
  title: "Dyson Warranty: How Long It Lasts, Claims, and After-Warranty Repair",
  description:
    "Independent guide to Dyson warranty length, lifetime-warranty myths, vacuum coverage, warranty claims, and what repair or service looks like after expiration.",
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

export default function DysonHubPage() {
  return (
    <ManufacturerPage
      title="Dyson warranty length, claims, and repair after expiration"
      intro="Start here if you are trying to decode a broad Dyson warranty search: how long coverage usually lasts, why there is no lifetime warranty, what a warranty claim can cover, and what changes once repair becomes your cost."
      region="Global"
      manufacturer="Dyson"
    >
      <DysonStructuredData
        title="Dyson warranty length, claims, and repair after expiration"
        description="Independent Dyson warranty guide covering warranty length, lifetime-warranty myths, claims, vacuum coverage, after-warranty service, and repair-versus-replacement next steps."
        path="/dyson"
        pageType="CollectionPage"
      />
      <section className="surface-card">
        <h3>Dyson warranty: the fast answer</h3>
        <p>
          Dyson does not have a lifetime warranty. Most Dyson warranty answers
          start with the product category: many cordless vacuums and hair-care
          products are commonly treated as 2-year warranty products, while
          corded vacuums can have longer coverage. After expiration, the
          question usually changes from &quot;am I covered?&quot; to whether this is a
          paid parts issue, an after-warranty service case, a repair-cost
          problem, or a replacement decision.
        </p>
        <div className="topic-list" style={{ marginTop: "14px" }}>
          <Link href="/dyson/warranty-expired/usa">
            How long is Dyson warranty? USA warranty and claims
          </Link>
          <Link href="/dyson/warranty/uk">
            Dyson warranty UK: how long it lasts
          </Link>
          <Link href="/dyson/warranty-expired/uk">
            What happens after Dyson warranty expires in the UK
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
            <Link href="/dyson/out-of-warranty">
              Dyson out of warranty: what changes now
            </Link>
            <Link href="/dyson/warranty-expired/usa">
              How long is Dyson warranty? USA warranty and claims
            </Link>
            <Link href="/dyson/warranty/uk">
              Dyson warranty UK: how long it lasts
            </Link>
            <Link href="/dyson/warranty-expired/uk">
              What happens after Dyson warranty expires in the UK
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
                  <Link href="/dyson/warranty/uk">
                    Dyson warranty UK: how long it lasts
                  </Link>
                )}
                {subPages.map((page) => (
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
