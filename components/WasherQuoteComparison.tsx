"use client";

import { useState } from "react";
import type { WasherGuideId } from "../lib/washer-guides";
import styles from "./WasherQuoteComparison.module.css";

const yearsFormat = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "year",
  unitDisplay: "long",
  maximumFractionDigits: 2,
});

export function WasherQuoteComparison({ guide }: { guide: WasherGuideId }) {
  const [breakEvenYears, setBreakEvenYears] = useState<number | null>(null);

  return (
    <section id="repair-quote" className="info-section">
      <h2>How long does the repair need to last?</h2>
      <p>
        Divide the repair quote by the installed replacement cost, then multiply
        by the years you expect the replacement to last. For example, a $250
        repair against an $800 replacement expected to last eight years needs
        to buy 2.5 more years of use to match the upfront cost per year.
      </p>
      <form onSubmit={(event) => {
        event.preventDefault();
        const amounts = new FormData(event.currentTarget);
        const repair = Number(amounts.get("repair"));
        const replacement = Number(amounts.get("replacement"));
        const replacementYears = Number(amounts.get("replacementYears"));
        const years = (repair / replacement) * replacementYears;
        if (!event.currentTarget.checkValidity() || years <= 0 || !Number.isFinite(years)) return;
        setBreakEvenYears(years);
        void fetch("/api/washer-quote-completed", {
          method: "POST",
          headers: { "X-Washer-Guide": guide },
          keepalive: true,
          credentials: "omit",
          referrerPolicy: "no-referrer",
        }).catch(() => {});
      }} onInput={() => setBreakEvenYears(null)}>
        <p><label>Full repair quote (USD) <input className={styles.input} name="repair" type="number" min="0.01" step="0.01" required /></label></p>
        <p><label>Replacement including delivery and installation (USD) <input className={styles.input} name="replacement" type="number" min="0.01" step="0.01" required /></label></p>
        <p><label>Your estimate of replacement lifespan (years) <input className={styles.input} name="replacementYears" type="number" min="0.5" step="0.5" required /></label></p>
        <button className={styles.button} type="submit">Find break-even lifespan</button>
      </form>
      <div role="status">
        {breakEvenYears !== null && (
          <p>
            The repair needs to give you <strong>{breakEvenYears < 0.01
              ? "less than 0.01 years"
              : `about ${yearsFormat.format(breakEvenYears)}`}</strong> of
            extra use to match the replacement cost per year. Ask the technician
            whether that is realistic given the confirmed fault and the
            condition of the rest of the washer.
          </p>
        )}
      </div>
      <p>This compares upfront cost per year. Future repairs and running costs are excluded.</p>
    </section>
  );
}
