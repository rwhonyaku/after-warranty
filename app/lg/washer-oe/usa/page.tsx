import type { Metadata } from "next";
import Link from "next/link";
import { ManufacturerPage } from "../../../../components/ManufacturerPage";
import { Sources } from "../../../../components/Sources";
import { WasherQuoteComparison } from "../../../../components/WasherQuoteComparison";

const lgSupport = "https://www.lg.com/us/support/help-library/if-your-front-load-washer-is-not-draining-and-shows-an-oe-error-code-CT10000012-20155469526265";

export const metadata: Metadata = {
  title: "LG Front-Load Washer OE Error: Drain Checks and Repair Decisions",
  description: "Find out what OE means on an LG front-load washer, what to check before paying for service, and how long a quoted repair needs to last.",
  alternates: { canonical: "/lg/washer-oe/usa" },
};

export default function LgWasherOePage() {
  return (
    <ManufacturerPage
      title="LG front-load washer OE error: when to check the drain or call for service"
      intro="OE means your LG front-load washer could not drain properly. Before paying for a pump, check whether the drain hose or filter is restricting flow."
      region="usa"
      compactHeader
      manufacturer="LG"
    >
      <nav className="topic-list" aria-label="Skip to your next step">
        <a href="#drain-checks">Still checking the fault?</a>
        <a href="#repair-quote">Already have a repair quote?</a>
      </nav>
      <section className="info-section" id="drain-checks">
        <h2>What to check before calling for service</h2>
        <ul>
          <li><strong>Visible drain hose:</strong> With the washer off, look for a kink or pinch where you can see the hose without moving the washer. If the problem began after installation, ask the installer to verify hose placement against your model manual.</li>
          <li><strong>Drain filter:</strong> If your manual shows a user-accessible filter, let hot water cool and follow the model’s instructions for draining any remaining water before opening the filter.</li>
          <li><strong>OE keeps returning:</strong> Contact LG or a technician after the model’s checks. Note when the code appears and whether there is still water in the drum.</li>
        </ul>
      </section>
      <section className="info-section">
        <h2>What to ask before approving a pump replacement</h2>
        <p>
          Ask how the technician ruled out a restriction before quoting a pump,
          whether the quote includes labor and the diagnostic fee, and what
          happens if OE returns after the repair. Check coverage before
          authorizing paid service.
        </p>
        <p>
          A confirmed drain fault on an otherwise reliable washer is easier to
          justify repairing. If the washer also has recurring leaks or other
          unresolved faults, ask whether the quoted repair is likely to buy
          enough usable time to reach the break-even point below.
        </p>
        <p>
          See <Link href="/lg/repair-options/usa">LG repair options</Link> or
          {" "}<Link href="/lg/replace-vs-repair/usa">compare repair and replacement tradeoffs</Link>.
        </p>
      </section>
      <WasherQuoteComparison guide="lg-oe" />
      <Sources items={[
        { label: "LG USA front-load washer OE guidance", href: lgSupport },
        { label: "LG WM8900HBA owner’s manual (model example)", href: "https://media.us.lg.com/m/5d59f3a38d45344c/original/WM8900HBA-Owners-Manual-Fnl-eng.pdf#page=43" },
      ]} />
    </ManufacturerPage>
  );
}
