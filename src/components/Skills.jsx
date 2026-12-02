import SectionHeading from "./SectionHeading";
import { languages, skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section className="section-shell content-section skills-section" id="skills">
      <SectionHeading eyebrow="Tools of the trade" title="Skills" description="Technologies I use in my projects and internships." />
      <div className="skills-grid">
        {skills.map(group => (
          <div className="skill-group" key={group.category}>
            <h3>{group.category}</h3>
            <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
          </div>
        ))}
        <div className="skill-group">
          <h3>Languages</h3>
          <div className="tag-list">{languages.map(item => <span className="tag" key={item}>{item}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
