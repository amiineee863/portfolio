import { ArrowUpRight, Github, Globe } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile, projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="section-shell content-section" id="projects">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects"
        description="Complete applications, each with an API, a database, a React interface, automated tests, Docker and CI. Code and documentation are on GitHub."
      />
      <div className="project-list">
        {projects.map(project => (
          <article className="project-card" key={project.number}>
            <div className="project-body">
              <div className="project-topline">
                <span className="project-number">{project.number}</span>
                <span>{project.type}</span>
                <span className="project-status">{project.year}</span>
              </div>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-points">
                {project.points.map(point => <li key={point}>{point}</li>)}
              </ul>
              <div className="tag-list">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                {project.links.map(link => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                    <Github size={15} /> {link.label} <ArrowUpRight size={14} />
                  </a>
                ))}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <Globe size={15} /> Live demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
            <a
              className="project-visual"
              href={project.demo || project.links[project.links.length - 1].url}
              target="_blank"
              rel="noreferrer"
              aria-label={project.demo ? `${project.name} live demo` : `${project.name} on GitHub`}
            >
              {project.image ? (
                <img src={project.image} alt={`${project.name} screenshot`} loading="lazy" />
              ) : (
                <span className="project-placeholder">
                  <span className="project-mark">{project.mark}</span>
                  <span>Screenshot coming soon</span>
                </span>
              )}
            </a>
          </article>
        ))}
      </div>
      <a className="more-link" href={profile.github} target="_blank" rel="noreferrer">
        More on GitHub <ArrowUpRight size={15} />
      </a>
    </section>
  );
}
