import Link from "next/link";
import LifecycleExplorer from "./LifecycleExplorer";
import { microsoftAdCredential, profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="hero-region" id="hero" aria-labelledby="home-title">
      <div className="portfolio-shell">
        <div className="hero-grid">
          <div className="hero-intro">
            <p className="eyebrow hero-name">{profile.name}</p>
            <h1 id="home-title">Identity &amp; Access<br className="hero-break" /> Management<span>.</span></h1>
            <p className="hero-summary">
              University of Toledo computer science graduate. I build identity lifecycle workflows in SailPoint IdentityIQ, administer Active Directory in the lab, and help users troubleshoot technical issues.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#labs">Explore technical labs <span aria-hidden="true">↓</span></a>
              <Link className="button button-secondary" href="/resume">View résumé</Link>
              <a className="button button-secondary" href={profile.resumePdf} download>Download résumé (PDF)</a>
            </div>
            <a className="hero-credential" href={microsoftAdCredential.href}>
              <span className="eyebrow">Microsoft Applied Skills · APL-1008</span>
              <strong>{microsoftAdCredential.title} <span aria-hidden="true">↗</span></strong>
            </a>
          </div>
          <aside className="hero-aside" aria-label="Professional focus">
            <p className="eyebrow"><span className="signal-dot" /> {profile.location}</p>
            <ul>
              <li>Identity &amp; Access Management</li>
              <li>IT Infrastructure &amp; Technical Support</li>
              <li>Software Engineering &amp; Applied AI</li>
            </ul>
            <div className="link-row">
              <a className="text-link" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </aside>
        </div>
        <LifecycleExplorer />
      </div>
    </section>
  );
}
