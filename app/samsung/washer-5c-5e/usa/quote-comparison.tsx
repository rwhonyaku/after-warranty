"use client";

import { useState } from "react";
import styles from "./quote-comparison.module.css";

export function QuoteComparison() {
  const [comparison, setComparison] = useState("");

  return (
    <section className="info-section">
      <h2>Compare your repair quote</h2>
      <form onSubmit={(event) => {
        event.preventDefault();
        const amounts = new FormData(event.currentTarget);
        const repair = Number(amounts.get("repair"));
        const replacement = Number(amounts.get("replacement"));
        const percent = repair / replacement * 100;
        if (repair < 0 || replacement <= 0 || !Number.isFinite(percent)) return;
        setComparison(`The repair quote is ${new Intl.NumberFormat("en-US", {
          maximumFractionDigits: 1,
        }).format(percent)}% of the installed replacement cost.`);
      }} onInput={() => setComparison("")}>
        <p><label>Full repair quote (USD) <input className={styles.input} name="repair" type="number" min="0" step="0.01" required /></label></p>
        <p><label>Replacement including delivery and installation (USD) <input className={styles.input} name="replacement" type="number" min="0.01" step="0.01" required /></label></p>
        <button className={styles.button} type="submit">Compare costs</button>
      </form>
      <p role="status">{comparison}</p>
    </section>
  );
}
