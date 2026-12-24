import type { Metadata } from "next";
import Link from "next/link";
import { ManufacturerPage } from "../../../../components/ManufacturerPage";
import { Sources } from "../../../../components/Sources";
import { WasherQuoteComparison } from "../../../../components/WasherQuoteComparison";

export const metadata: Metadata = {
  title: "Samsung Washer 4C or 4E Error: Won’t Fill With Water",
  description: "Find out what Samsung washer codes 4C and 4E mean, what to check before calling for service, and how long a paid repair needs to last.",
  alternates: { canonical: "/samsung/washer-4c-4e/usa" },
};

export default function SamsungWasherFillPage() {
  return (
    <ManufacturerPage
      title="Samsung washer 4C or 4E: what to check when it won’t fill"
      intro="On Samsung washers that use these codes, 4C and 4E mean the washer is having trouble filling. Check the water supply and hose setup before paying for a replacement inlet valve."
      region="usa"
      compactHeader
      manufacturer="Samsung"
    >
      <nav className="topic-list" aria-label="Skip to your next step">
        <a href="#fill-checks">Still checking the fault?</a>
        <a href="#repair-quote">Already have a repair quote?</a>
      </nav>
      <section className="info-section" id="fill-checks">
        <h2>Check the water supply and hose setup</h2>
        <ul>
          <li><strong>Supply:</strong> Confirm both water taps are fully open and the visible hot and cold hoses are connected to the correct inlets. Look for kinks or pinches where you can see them without moving the washer.</li>
          <li><strong>Installation:</strong> If the problem started after a move or installation, ask the installer to verify the drain hose position against your model manual. Water can run out as the washer fills if the drain hose is set up incorrectly.</li>
          <li><strong>Inlet screens:</strong> Debris can restrict flow. Use your model manual for any owner-accessible screen checks, including shutting off both water supplies before disconnecting hoses.</li>
        </ul>
        <p>
          Double-check the display. <Link href="/samsung/washer-5c-5e/usa">5C and 5E are drain errors</Link>
          {" "}on Samsung washers that use those codes. Check your model manual if the display reads 4C2 or 4E2.
        </p>
      </section>
      <section className="info-section">
        <h2>What to ask before approving a repair</h2>
        <p>
          If the code returns after the checks for your model, note when the
          fill stops and whether it happens on one cycle or several. Ask the
          technician what ruled out the water supply and installation, what
          supports the proposed repair, and whether the quote includes labor
          and the diagnostic fee.
        </p>
        <p>
          A confirmed fill fault on an otherwise reliable washer is easier
          to justify repairing. If the cause is still uncertain or the washer
          has other unresolved faults, ask whether the quoted work is likely to
          buy as much useful time as the calculator shows below. Check coverage
          before authorizing paid work.
        </p>
        <p>
          See <Link href="/samsung/repair-options/usa">Samsung repair options</Link> or
          {" "}<Link href="/samsung/replace-vs-repair/usa">compare repair and replacement tradeoffs</Link>.
        </p>
      </section>
      <WasherQuoteComparison guide="samsung-4c-4e" />
      <Sources items={[
        { label: "Samsung US washer error codes", href: "https://www.samsung.com/us/support/troubleshoot/TSG10000997/" },
        { label: "Samsung US washer water-fill guidance", href: "https://www.samsung.com/us/support/troubleshoot/TSG10007295/" },
      ]} />
    </ManufacturerPage>
  );
}
