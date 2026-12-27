import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { profile } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Home() {
  const { t } = useLang();

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="hero-kicker">{t({ en: "Hi, I'm", fr: "Bonjour, je suis" })}</p>
        <h1>{profile.firstName}<br />{profile.lastName}</h1>
        <p className="hero-intro">{t(profile.headline)}</p>
        <div className="hero-actions">
          <a className="button button-dark cv-button" href={profile.resume} target="_blank" rel="noreferrer">
            <FileText size={16} /> {t({ en: "View CV", fr: "Voir le CV" })}
          </a>
          <a className="button button-outline" href="#projects">
            {t({ en: "View projects", fr: "Voir les projets" })} <ArrowDownRight size={16} />
          </a>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
          <a href={`mailto:${profile.email}`}>Email <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <figure className="hero-photo">
        <img src={profile.photo} alt={`${profile.firstName} ${profile.lastName}`} width="240" height="240" />
        <figcaption><MapPin size={12} /> {profile.location}</figcaption>
      </figure>
    </section>
  );
}
