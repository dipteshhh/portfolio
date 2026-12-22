import Link from "next/link";
import { experience } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="portfolio-section section-rule" aria-labelledby="experience-title">
      <header className="section-heading">
        <p className="eyebrow">Support, internship and university work</p>
        <h2 id="experience-title">Experience</h2>
      </header>
      <div className="experience-list">
        {experience.map((entry) => (
          <article className="experience-row" key={entry.kind}>
            <div><p className="eyebrow">{entry.period}</p><p className="experience-org">{entry.organization}</p></div>
            <div>
              <h3>{entry.kind}</h3>
              <p>{entry.description}</p>
              {entry.href && entry.href !== "/#research" && <Link className="text-link" href={entry.href}>View client case study <span aria-hidden="true">→</span></Link>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
