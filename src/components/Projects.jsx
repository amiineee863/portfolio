import { ArrowUpRight, Github, Globe } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile, projects } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Projects() {
  const { t } = useLang();

  return (
    <section className="section-shell content-section" id="projects">
      <SectionHeading
        eyebrow={t({ en: "Selected work", fr: "Sélection de travaux" })}
        title={t({ en: "Projects", fr: "Projets" })}
        description={t({
          en: "Full-stack applications with a React interface and a back-end payment engine, all with an API, a database, automated tests and CI. Code and documentation are on GitHub.",
          fr: "Des applications full-stack avec une interface React et un moteur de paiement back-end, tous avec une API, une base de données, des tests automatisés et une CI. Le code et la documentation sont sur GitHub.",
        })}
      />
      <div className="project-list">
        {projects.map(project => (
          <article className="project-card" key={project.number}>
            <div className="project-body">
              <div className="project-topline">
                <span className="project-number">{project.number}</span>
                <span>{t(project.type)}</span>
                <span className="project-status">{project.year}</span>
              </div>
              <h3>{project.name}</h3>
              <p className="project-description">{t(project.description)}</p>
              <ul className="project-points">
                {t(project.points).map(point => <li key={point}>{point}</li>)}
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
                    <Globe size={15} /> {t({ en: "Live demo", fr: "Démo en ligne" })} <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
            <a
              className="project-visual"
              href={project.demo || project.links[project.links.length - 1].url}
              target="_blank"
              rel="noreferrer"
              aria-label={project.demo
                ? `${project.name} ${t({ en: "live demo", fr: "démo en ligne" })}`
                : `${project.name} ${t({ en: "on GitHub", fr: "sur GitHub" })}`}
            >
              {project.image ? (
                <img src={project.image} alt={project.imageAlt ? t(project.imageAlt) : `${t({ en: "Screenshot of", fr: "Capture d'écran de" })} ${project.name}`} loading="lazy" />
              ) : (
                <span className="project-placeholder">
                  <span className="project-mark">{project.mark}</span>
                  <span>{t({ en: "Screenshot coming soon", fr: "Capture d'écran à venir" })}</span>
                </span>
              )}
            </a>
          </article>
        ))}
      </div>
      <a className="more-link" href={profile.github} target="_blank" rel="noreferrer">
        {t({ en: "More on GitHub", fr: "Plus sur GitHub" })} <ArrowUpRight size={15} />
      </a>
    </section>
  );
}
