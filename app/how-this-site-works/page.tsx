import Link from "next/link";
import { PolicyTable } from "@/components/PolicyTable";

export const metadata = {
  title: "How This Site Works | After-Warranty.com",
  description:
    "How After-Warranty.com handles sources, cost ranges, support pathways, and page scope.",
};

export default function HowThisSiteWorksPage() {
  const methodData = {
    headers: ["What you are reading", "How to use it", "Important limit"],
    rows: [
      ["Problem pages", "Use them to understand common issue categories and what they may imply.", "They are not diagnostics."],
      ["Cost ranges", "Use them for context before spending money or booking service.", "They are not quotes."],
      ["Repair options", "Use them to compare official and independent pathways.", "Availability varies by model and region."],
      ["Warranty pages", "Use them to see what coverage usually ends and what may still remain.", "Terms can change over time."],
    ],
  };

  return (
    <>
      <header className="section-heading utility-heading">
        <h1>How this site works</h1>
        <p>
          Start with your appliance&apos;s symptom or error code. Check what
          you can safely rule out, then compare repair and replacement if you
          have a quote.
        </p>
      </header>

      <PolicyTable headers={methodData.headers} rows={methodData.rows} />

      <section className="grid-2">
        <article className="info-section utility-box">
          <h2>Where our guidance comes from</h2>
          <p>
            After-Warranty.com is independent of appliance manufacturers.
            Guides link to manufacturer sources for model-specific checks,
            warranty terms, and service information.
          </p>
        </article>

        <article className="info-section utility-box">
          <h2>What to verify before paying</h2>
          <ul>
            <li>Model-specific warranty terms.</li>
            <li>Current repair pricing.</li>
            <li>Local service availability.</li>
          </ul>
        </article>
      </section>

      <section className="meta-note">
        <strong>Need the legal version?</strong>
        <p>
          Read the <Link href="/disclaimer">disclaimer</Link> for the site&apos;s
          scope and limits in more formal terms.
        </p>
      </section>
    </>
  );
}

