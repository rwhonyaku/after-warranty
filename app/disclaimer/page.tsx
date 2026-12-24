export const metadata = {
  title: "Disclaimer | After-Warranty.com",
  description:
    "Important scope and liability information for After-Warranty.com.",
};

export default function DisclaimerPage() {
  return (
    <>
      <header className="section-heading utility-heading">
        <h1>Disclaimer</h1>
        <p>Use these guides to understand your options and confirm model-specific details with the manufacturer or a qualified service provider.</p>
      </header>

      <section className="section-stack">
        <article className="info-section utility-box">
          <h2>Not professional advice</h2>
          <p>
            Site content is informational only. It is not legal, financial,
            safety, or repair advice, and it should not be the only basis for a
            repair or replacement decision.
          </p>
        </article>

        <article className="info-section utility-box">
          <h2>Calculator estimates</h2>
          <p>
            The calculator compares upfront cost per year using your numbers.
            It cannot predict appliance lifespan and excludes future repairs
            and running costs.
          </p>
        </article>

        <article className="info-section utility-box">
          <h2>No manufacturer affiliation</h2>
          <p>
            After-Warranty.com is not affiliated with the manufacturers named on
            this site. Brand names and trademarks belong to their respective
            owners.
          </p>
        </article>

        <article className="info-section utility-box">
          <h2>Verify current details</h2>
          <p>
            Coverage terms, pricing, parts availability, and service options can
            change. Readers should confirm current details directly with official
            manufacturer or local service sources.
          </p>
        </article>
      </section>
    </>
  );
}
