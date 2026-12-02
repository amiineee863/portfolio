import { GraduationCap, Layers, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolio";

export default function About() {
  return (
    <section className="section-shell content-section" id="about">
      <SectionHeading eyebrow="A little introduction" title="About me" />
      <div className="about-layout">
        <div className="about-main">
          <h3>Full-stack developer,<br />studying in Lille.</h3>
          <p>{profile.intro}</p>
          <p>I mostly work with Spring Boot, Django and React, and I'm currently learning DevOps. I'm looking for an internship where I can work on a real product with an experienced team.</p>
        </div>
        <div className="about-aside">
          <div className="about-point"><GraduationCap /><div><strong>Studying</strong><span>M1 MIAGE, Université de Lille</span></div></div>
          <div className="about-point"><Layers /><div><strong>Stack</strong><span>Spring Boot, Django, React</span></div></div>
          <div className="about-point"><Wrench /><div><strong>Learning</strong><span>DevOps: Docker, CI/CD, deployment</span></div></div>
          <div className="availability-note"><span className="availability-dot" /> {profile.availability}</div>
        </div>
      </div>
    </section>
  );
}
