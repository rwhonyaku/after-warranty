export const metadata = {
  title: "About | After-Warranty.com",
  description:
    "About After-Warranty.com, an independent website covering post-warranty repair options, cost context, and support pathways.",
};

export default function AboutPage() {
  return (
    <>
      <header className="section-heading utility-heading">
        <h1>About After-Warranty.com</h1>
        <p>Independent guidance for appliance owners deciding what to check, when to call for service, and whether a repair is worth paying for.</p>
      </header>

      <section className="section-stack">
        <article className="info-section utility-box">
          <h2>What we do</h2>
          <p>
            We organize brand-specific information around the questions people
            usually have after purchase: what support still exists, what repair
            options are realistic, and when replacement may make more sense.
          </p>
        </article>

        <article className="info-section utility-box">
          <h2>What we do not do</h2>
          <ul>
            <li>We do not act as a manufacturer, repair shop, or diagnostic service.</li>
            <li>We do not provide binding quotes, legal advice, or safety-critical instructions.</li>
            <li>We do not claim hands-on experience we do not have.</li>
          </ul>
        </article>

        <article className="info-section utility-box">
          <h2>How pages are built</h2>
          <p>
            Pages are grounded in official support and warranty materials where
            possible, then edited into plain-English guidance that is easier to
            scan and use.
          </p>
        </article>
      </section>
    </>
  );
}
