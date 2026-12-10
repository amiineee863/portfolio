import { MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experiences } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Experience() {
  const { t } = useLang();

  return (
    <section className="section-shell content-section" id="experience">
      <SectionHeading
        eyebrow={t({ en: "Where I've contributed", fr: "Là où j'ai contribué" })}
        title={t({ en: "Experience", fr: "Expérience" })}
        description={t({
          en: "Internships across software development, databases and IT operations.",
          fr: "Des stages en développement logiciel, bases de données et exploitation informatique.",
        })}
      />
      <div className="experience-list">
        {experiences.map((item, index) => (
          <article className="experience-item" key={item.company}>
            <div className="experience-index">{String(index + 1).padStart(2, "0")}</div>
            <div className="experience-company">
              <h3>{item.company}</h3>
              <span>{item.companyFull}</span>
              <span>{t(item.period)}</span>
              <span className="experience-location"><MapPin size={11} /> {t(item.location)}</span>
            </div>
            <div className="experience-detail">
              <h4>{t(item.role)}</h4>
              <p>{t(item.description)}</p>
              <div className="tag-list">{item.tags.map(tag => <span className="tag" key={t(tag)}>{t(tag)}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
