import { useState } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section-shell content-section contact-section" id="contact">
      <SectionHeading eyebrow="Get in touch" title="Contact" description="Have an opportunity, a question or just want to connect? My inbox is open." />
      <div className="contact-layout">
        <div className="contact-copy">
          <h3>Let's make<br />something useful.</h3>
          <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}<ArrowUpRight size={15} /></a>
          <a className="contact-social" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
          <a className="contact-social" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
          <a className="button button-outline contact-resume" href={profile.resume} download><Download size={16} /> Download my CV (PDF)</a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
          <label>Email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
          <label>Message<textarea required rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about it..." /></label>
          <button className="button button-dark" type="submit">Send message <ArrowUpRight size={16} /></button>
          <p className="form-note">This opens your email application with the message prepared.</p>
        </form>
      </div>
    </section>
  );
}