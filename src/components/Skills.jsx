import SectionHeading from "./SectionHeading";
import { interests, languages, skills } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Skills() {
  const { t } = useLang();

  return (
    <section className="section-shell content-section skills-section" id="skills">
      <SectionHeading
        eyebrow={t({ en: "Tools of the trade", fr: "Les outils du métier" })}
        title={t({ en: "Skills", fr: "Compétences" })}
        description={t({
          en: "Technologies I use in my projects and internships.",
          fr: "Les technologies que j'utilise dans mes projets et mes stages.",
        })}
      />
      <div className="skills-grid">
        {skills.map((group, index) => (
          <div className="skill-group" key={index}>
            <h3>{t(group.category)}</h3>
            <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
          </div>
        ))}
        <div className="skill-group">
          <h3>{t({ en: "Languages", fr: "Langues" })}</h3>
          <div className="tag-list">{languages.map((item, index) => <span className="tag" key={index}>{t(item)}</span>)}</div>
        </div>
        <div className="skill-group">
          <h3>{t({ en: "Interests", fr: "Centres d'intérêt" })}</h3>
          <div className="tag-list">{interests.map((item, index) => <span className="tag" key={index}>{t(item)}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
