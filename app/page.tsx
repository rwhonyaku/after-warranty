import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";

const brandCoverage = [
  {
    name: "Dyson",
    href: "/dyson",
    summary:
      "Warranty end points, repair options, cost ranges, and repair-versus-replacement context.",
  },
  {
    name: "Miele",
    href: "/miele",
    summary: "Service pathways and cost context for premium appliance ownership.",
  },
  {
    name: "Samsung",
    href: "/samsung",
    summary: "Support pathways, common issues, and post-warranty decision context.",
  },
  {
    name: "LG",
    href: "/lg",
    summary: "Repair tradeoffs, issue framing, and support context after coverage ends.",
  },
  {
    name: "Bosch",
    href: "/bosch",
    summary: "Repair logistics and common ownership questions after warranty expiration.",
  },
  {
    name: "GE Appliances",
    href: "/ge-appliances",
    summary: "Support pathways, repair costs, and replace-versus-repair context for major household appliances.",
  },
  {
    name: "Haier",
    href: "/haier",
    summary: "Post-warranty repair value, service-path questions, and cost pressure after coverage ends.",
  },
  {
    name: "Hotpoint",
    href: "/hotpoint",
    summary: "Routine repair versus bigger service-bill context for high-volume home appliances.",
  },
  {
    name: "KitchenAid",
    href: "/kitchenaid",
    summary: "Repair cost, service handling, and replace-versus-repair context for KitchenAid ownership after warranty.",
  },
  {
    name: "Maytag",
    href: "/maytag",
    summary: "Repair durability questions, service-path tradeoffs, and broader cost context after coverage ends.",
  },
  {
    name: "Whirlpool",
    href: "/whirlpool",
    summary: "High-volume service and replacement decisions for major appliances.",
  },
  {
    name: "Shark",
    href: "/shark",
    summary: "Parts, battery, and repair-versus-replacement context for post-warranty Shark ownership.",
  },
];

export const metadata = {
  title: "After-Warranty.com | Appliance Problems and Repair Decisions",
  description:
    "Find guidance for washer error codes and vacuum problems, compare repair and replacement, and check warranty and service options by brand.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <section className="section-heading overview-heading">
        <h1>Appliance stopped working? Find your next step.</h1>
        <p className="lede">
          Start with the error code or symptom. Find out what you can check,
          when to call for service, and whether a repair is worth paying for.
        </p>

        <div className="hero-actions">
          <Link href="#find-your-problem" className="button-link">
            Find your problem
          </Link>
          <Link href="#browse-by-brand" className="button-link--secondary">
            Browse warranty and support
          </Link>
        </div>
      </section>

      <section id="find-your-problem" className="info-section home-section">
        <h2>Find your problem</h2>
        <div className="topic-list">
          <Link href="/samsung/washer-5c-5e/usa">Samsung washer won’t drain (5C or 5E)</Link>
          <Link href="/samsung/washer-4c-4e/usa">Samsung washer won’t fill (4C or 4E)</Link>
          <Link href="/lg/washer-oe/usa">LG front-load washer won’t drain (OE)</Link>
          <Link href="/dyson/battery-not-holding-charge/usa">Dyson battery won’t hold a charge</Link>
          <Link href="/dyson/keeps-pulsing/usa">Dyson vacuum keeps pulsing</Link>
          <Link href="/dyson/wont-turn-on/usa">Dyson vacuum won’t turn on</Link>
        </div>
      </section>

      <section id="browse-by-brand" className="section-stack home-section">
        <div className="section-heading">
          <div className="eyebrow">Current brand coverage</div>
          <h2>Browse by brand</h2>
          <p>
            Find warranty information, service options, and repair guidance for your brand.
          </p>
        </div>

        <div className="brand-grid">
          {brandCoverage.map((brand) => (
            <article key={brand.name} className="brand-card">
              <div className="brand-card__top">
                <div className="brand-card__title">{brand.name}</div>
                <p>{brand.summary}</p>
              </div>
              <div className="brand-card__links">
                <Link href={brand.href}>Open {brand.name}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AdSlot />
    </>
  );
}
