import type { Metadata } from "next";
import Link from "next/link";
import { ManufacturerPage } from "../../../../components/ManufacturerPage";
import { Sources } from "../../../../components/Sources";
import { WasherQuoteComparison } from "../../../../components/WasherQuoteComparison";

const title = "Samsung Washer 5C or 5E Error: Drain Checks and Repair Costs";
const description = "Find out what Samsung washer codes 5C and 5E mean, when to request service, and how your repair quote compares with a replacement.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/samsung/washer-5c-5e/usa" },
};

export default function SamsungWasherDrainPage() {
  return (
    <ManufacturerPage
      title="Samsung washer 5C or 5E: what to check before paying for repair"
      intro="On Samsung washers that use these codes, 5C and 5E mean water is draining too slowly or not at all. The code alone does not identify a failed part."
      region="usa"
      compactHeader
      manufacturer="Samsung"
    >
      <nav className="topic-list" aria-label="Skip to your next step">
        <a href="#drain-checks">Still checking the fault?</a>
        <a href="#repair-quote">Already have a repair quote?</a>
      </nav>
      <section id="drain-checks" className="info-section">
        <h2>Check the drain path first</h2>
        <p>
          With the washer off, look for a kink in the visible drain hose if you
          can see it without moving the machine. Confirm the code in your model
          manual. If your manual identifies a user-accessible drain filter,
          follow its draining and cleaning instructions before opening it.
          Let hot wash water cool first.
        </p>
        <p>
          If the code returns after the checks in your manual, contact support
          or a repair technician. Record the model number, when the code appears,
          and whether water stays in the drum. Ask what the quote covers and
          whether the diagnostic fee is deducted if you approve the work.
        </p>
      </section>
      <WasherQuoteComparison guide="samsung-5c-5e" />
      <section className="info-section">
        <h2>What changes the decision?</h2>
        <p>
          One confirmed drain fault on an otherwise reliable washer is easier
          to justify repairing. Recurring faults or a quote that leaves the
          cause unresolved make replacement more worth considering. Check
          coverage before authorizing paid work.
        </p>
        <p>
          See the <Link href="/samsung/repair-options/usa">Samsung service options</Link>
          {" "}or compare <Link href="/samsung/replace-vs-repair/usa">repair and replacement tradeoffs</Link>.
        </p>
      </section>
      <Sources items={[
        { label: "Samsung US washer error codes", href: "https://www.samsung.com/us/support/troubleshoot/TSG10000997/" },
        { label: "Samsung Care guide to washer drainage errors", href: "https://www.youtube.com/watch?v=fFz3DNdeJu0" },
      ]} />
    </ManufacturerPage>
  );
}
