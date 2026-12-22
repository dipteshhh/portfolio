import Image from "next/image";
import Link from "next/link";
import { PROJECTS_DATA } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="portfolio-section section-rule" aria-labelledby="software-title">
      <header className="section-heading">
        <p className="eyebrow">Engineering and applied AI</p>
        <h2 id="software-title">Software Projects</h2>
        <p>Case studies from client work, academic projects and independent builds.</p>
      </header>
      <div className="software-grid">
        {PROJECTS_DATA.map((project) => (
          <article key={project.slug} className="portfolio-panel project-card">
            {project.imageSrc && <div className="project-image">
              <Image src={project.imageSrc} alt={project.imageAlt ?? ""} fill sizes="(max-width: 620px) 95vw, (max-width: 1000px) 46vw, 365px" />
            </div>}
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="project-tags" aria-label="Selected technologies">
                {project.techStack.slice(0, 3).map((tech) => <li className="chip" key={tech}>{tech}</li>)}
              </ul>
              <Link className="text-link case-link" href={`/projects/${project.slug}`} aria-label={`View case study for ${project.title}`}>
                View Case Study <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
