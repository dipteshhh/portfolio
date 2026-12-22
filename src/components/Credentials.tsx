import { credentials, education } from "@/data/profile";

export default function Credentials() {
  return (
    <section id="credentials" className="portfolio-section section-rule" aria-labelledby="credentials-title">
      <header className="section-heading">
        <h2 id="credentials-title">Credentials &amp; Education</h2>
      </header>
      <div className="credential-grid">
        <article className="portfolio-panel lab-card">
          <p className="eyebrow">Earned credentials</p>
          {credentials.map((credential) => (
            <div className="credential-item" key={credential.title}>
              <h3>{credential.title}</h3>
              <p>{credential.detail}</p>
              {credential.href && <a className="text-link" href={credential.href}>Verify credential <span aria-hidden="true">↗</span></a>}
            </div>
          ))}
        </article>
        <article className="portfolio-panel lab-card">
          <p className="eyebrow">Education</p>
          <h3>{education.degree}</h3>
          <p>{education.school}</p>
          <p>{education.honors}</p>
        </article>
        <article className="portfolio-panel lab-card">
          <p className="eyebrow">Training</p>
          <h3>SailPoint Identity Security Cloud</h3>
          <p>Instructor-led training · Nov – Dec 2026</p>
          <p>Covered aggregation, identity profiles, transforms, access profiles and lifecycle states.</p>
        </article>
      </div>
    </section>
  );
}
