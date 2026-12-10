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
            ? <h3>Développeur full-stack,<br />étudiant à Lille.</h3>
            : <h3>Full-stack developer,<br />studying in Lille.</h3>}
          <p>{t(profile.intro)}</p>
          <p>{t({
            en: "I mostly work with Spring Boot, Django and React, and I'm currently learning DevOps. I'm looking for an internship where I can work on a real product with an experienced team.",
            fr: "Je travaille principalement avec Spring Boot, Django et React, et j'apprends actuellement le DevOps. Je recherche un stage où je pourrai travailler sur un vrai produit avec une équipe expérimentée.",
          })}</p>
        </div>
        <div className="about-aside">
          <div className="about-point"><GraduationCap /><div><strong>{t({ en: "Studying", fr: "Études" })}</strong><span>M1 MIAGE, Université de Lille</span></div></div>
          <div className="about-point"><Layers /><div><strong>Stack</strong><span>Spring Boot, Django, React</span></div></div>
          <div className="about-point"><Wrench /><div><strong>{t({ en: "Learning", fr: "En apprentissage" })}</strong><span>{t({ en: "DevOps: Docker, CI/CD, deployment", fr: "DevOps : Docker, CI/CD, déploiement" })}</span></div></div>
          <div className="availability-note"><span className="availability-dot" /> {t(profile.availability)}</div>
        </div>
      </div>
    </section>
  );
}
