import Link from "next/link";
import LifecycleExplorer from "./LifecycleExplorer";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="hero-region" id="hero" aria-labelledby="home-title">
      <div className="portfolio-shell">
        <div className="hero-grid">
          <div className="hero-intro">
            <p className="eyebrow hero-name">{profile.name}</p>
            <h1 id="home-title">Identity &amp; Access<br className="hero-break" /> Management<span>.</span></h1>
            <p className="hero-summary">
              Computer science graduate building identity lifecycle automation, administering Active Directory in the lab, and supporting users through technical issues.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#labs">Explore technical labs <span aria-hidden="true">↓</span></a>
              <Link className="button button-secondary" href="/resume">View résumé</Link>
            </div>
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
