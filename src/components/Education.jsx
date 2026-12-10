import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Education() {
  const { t } = useLang();

  return (
    <section className="section-shell content-section" id="education">
      <SectionHeading
        eyebrow={t({ en: "The learning path", fr: "Le parcours" })}
        title={t({ en: "Education", fr: "Formation" })}
        description={t({
          en: "The academic experiences that shaped my foundations in computer science.",
          fr: "Les expériences académiques qui ont construit mes bases en informatique.",
        })}
      />
      <div className="timeline">
        {education.map((item, index) => (
          <article className="timeline-item" key={index}>
            <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
            <p className="timeline-period">{t(item.period)}</p>
            <div className="timeline-content">
              <h3>{t(item.title)}</h3>
              <p>{t(item.organization)}</p>
              <span>{t(item.detail)}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
