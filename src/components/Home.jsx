import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Home() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="hero-kicker">Hi, I'm</p>
        <h1>{profile.firstName}<br />{profile.lastName}</h1>
        <p className="hero-intro">{profile.headline}</p>
        <div className="hero-actions">
          <a className="button button-dark" href={profile.resume} download>
            <Download size={16} /> Download CV
          </a>
          <a className="button button-outline" href="#projects">
            View projects <ArrowDownRight size={16} />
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
