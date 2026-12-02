import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section className="section-shell content-section" id="education">
      <SectionHeading eyebrow="The learning path" title="Education" description="The academic experiences that shaped my foundations in computer science." />
      <div className="timeline">
        {education.map((item, index) => (
          <article className="timeline-item" key={item.title}>
            <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
            <p className="timeline-period">{item.period}</p>
            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.organization}</p>
              <span>{item.detail}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}