import type { Metadata } from "next";
import Link from "next/link";
import { credentials, education, experience, profile } from "@/data/profile";
import { iamLinks } from "@/data/iam";

export const metadata: Metadata = { title: "Résumé | Diptesh Shahi Thakuri" };

export default function ResumePage() {
  return (
    <main id="main-content" className="portfolio-shell resume-page">
      <div className="link-row resume-actions">
        <Link href="/#hero" className="text-link">← Back to portfolio</Link>
        <a href={profile.resumePdf} download className="button button-primary">Download résumé (PDF)</a>
      </div>
      <h1>{profile.name}</h1>
      <p>{profile.location} · <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a></p>
      <div className="link-row resume-links">
        <a className="text-link" href={profile.github}>GitHub</a>
        <a className="text-link" href={profile.linkedin}>LinkedIn</a>
      </div>
      <p>Computer science graduate focused on identity lifecycle automation, directory services and technical support.</p>
      <section aria-labelledby="resume-experience">
        <h2 id="resume-experience">Experience</h2>
        {experience.map((entry) => <article key={entry.kind}>
          <h3>{entry.kind} · {entry.organization}</h3>
          <p>{entry.period}</p><p>{entry.description}</p>
        </article>)}
      </section>
      <section aria-labelledby="resume-labs">
        <h2 id="resume-labs">Technical Labs</h2>
        <p><a className="text-link" href={iamLinks.repository}>Enterprise IAM Lifecycle Lab</a> · SailPoint IdentityIQ, HR aggregation and correlation, Oracle provisioning and reconciliation.</p>
        <p><a className="text-link" href={iamLinks.ad}>Northstar Active Directory</a> · Windows Server, AD DS, DNS, delegated administration, Group Policy and replication recovery.</p>
        <p><a className="text-link" href={iamLinks.ldaps}>Directory integration</a> · Connected AD to IdentityIQ over LDAPS, imported eight accounts and four groups, and identified residual access after offboarding.</p>
      </section>
      <section aria-labelledby="resume-credentials">
        <h2 id="resume-credentials">Education, Credentials &amp; Training</h2>
        <h3>{education.degree} · {education.school}</h3>
        <p>{education.honors}</p>
        {credentials.map((credential) => <p key={credential.title}><a className="text-link" href={credential.href}>{credential.title}</a> · {credential.detail}</p>)}
        <p>SailPoint Identity Security Cloud · Instructor-led training, Nov – Dec 2026</p>
      </section>
    </main>
  );
}
