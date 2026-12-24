import { GraduationCap, Layers, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolio";
import { useLang } from "../i18n";

export default function About() {
  const { lang, t } = useLang();

  return (
    <section className="section-shell content-section" id="about">
      <SectionHeading
        eyebrow={t({ en: "A little introduction", fr: "Une petite présentation" })}
        title={t({ en: "About me", fr: "À propos de moi" })}
      />
      <div className="about-layout">
        <div className="about-main">
          {lang === "fr"
            ? <h3>Ingénieur logiciel,<br />étudiant à Lille.</h3>
            : <h3>Software engineer,<br />studying in Lille.</h3>}
          <p>{t(profile.intro)}</p>
          <p>{t({
            en: "What I enjoy most is understanding a real problem and building the application that solves it, from the first requirements to deployment. I work across the back end, the front end and the data, I pick up a new technology when the problem calls for it, and I'm currently learning DevOps and the cloud. I'm looking for an internship where I can build useful things with an experienced team.",
            fr: "Ce que j'aime le plus, c'est comprendre un vrai problème et construire l'application qui le résout, du recueil des besoins jusqu'au déploiement. Je travaille aussi bien sur le back-end que sur le front-end et les données, j'apprends une nouvelle technologie quand le problème le demande, et je me forme actuellement au DevOps et au cloud. Je recherche un stage où construire des choses utiles avec une équipe expérimentée.",
          })}</p>
        </div>
        <div className="about-aside">
          <div className="about-point"><GraduationCap /><div><strong>{t({ en: "Studying", fr: "Études" })}</strong><span>M1 MIAGE, Université de Lille</span></div></div>
          <div className="about-point"><Layers /><div><strong>{t({ en: "What I do", fr: "Ce que je fais" })}</strong><span>{t({ en: "Back end, front end, data", fr: "Back-end, front-end, données" })}</span></div></div>
          <div className="about-point"><Wrench /><div><strong>{t({ en: "Learning", fr: "En apprentissage" })}</strong><span>{t({ en: "DevOps & cloud: Docker, CI/CD, deployment", fr: "DevOps et cloud : Docker, CI/CD, déploiement" })}</span></div></div>
          <div className="availability-note"><span className="availability-dot" /> {t(profile.availability)}</div>
        </div>
      </div>
    </section>
  );
}
