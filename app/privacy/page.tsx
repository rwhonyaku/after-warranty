export const metadata = {
  title: "Privacy | After-Warranty.com",
  description:
    "Basic privacy information for After-Warranty.com, including how the site may handle technical data and what this site does not currently ask readers to submit.",
};

export default function PrivacyPage() {
  return (
    <>
      <header className="section-heading utility-heading">
        <h1>Privacy</h1>
        <p>How After-Warranty.com handles calculator usage, analytics, and technical information.</p>
      </header>

      <section className="section-stack">
        <article className="info-section utility-box">
          <h2>What this site is for</h2>
          <p>
            After-Warranty.com publishes consumer-reference content about
            post-warranty support, repair costs, and replace-versus-repair
            decisions. It is not a storefront, account platform, or
            repair-booking service.
          </p>
        </article>

        <article className="info-section utility-box">
          <h2>Calculator use</h2>
          <p>
            Calculator inputs and results stay in your browser. When a
            calculation succeeds, the site records a completion with the guide
            identifier and groups completions by week.
          </p>
        </article>

        <article className="info-section utility-box">
          <h2>Analytics, logs, and third-party services</h2>
          <p>
            Our hosting provider may process technical information such as
            page requests and browser details. The site loads Google Tag
            Manager. Google Analytics, when enabled through it, may use
            cookies and collect page views, referring pages, and device
            information. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from websites that use its services</a>.
          </p>
        </article>

        <article className="info-section utility-box">
          <h2>External links</h2>
          <p>
            This site links to manufacturer and support sources for verification
            and context. Once a reader leaves After-Warranty.com, the privacy
            and data practices of the external site apply instead.
          </p>
        </article>

      </section>
    </>
  );
}
