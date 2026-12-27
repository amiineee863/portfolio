import { useState } from "react";
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Contact() {
  const { lang, t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(lang === "fr" ? `Contact portfolio de ${form.name}` : `Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${lang === "fr" ? "De" : "From"}: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section-shell content-section contact-section" id="contact">
      <SectionHeading
        eyebrow={t({ en: "Get in touch", fr: "Prenons contact" })}
        title="Contact"
        description={t({
          en: "Have an opportunity, a question or just want to connect? My inbox is open.",
          fr: "Une opportunité, une question ou simplement envie d'échanger ? Ma boîte mail est ouverte.",
        })}
      />
      <div className="contact-layout">
        <div className="contact-copy">
          {lang === "fr"
            ? <h3>Construisons<br />quelque chose d'utile.</h3>
            : <h3>Let's make<br />something useful.</h3>}
          <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}<ArrowUpRight size={15} /></a>
          <a className="contact-social" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
          <a className="contact-social" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
          <a className="button button-outline contact-resume cv-button" href={profile.resume} target="_blank" rel="noreferrer"><FileText size={16} /> {t({ en: "View my CV (PDF)", fr: "Voir mon CV (PDF)" })}</a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>{t({ en: "Name", fr: "Nom" })}<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder={t({ en: "Your name", fr: "Votre nom" })} /></label>
          <label>Email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder={t({ en: "you@example.com", fr: "vous@exemple.com" })} /></label>
          <label>Message<textarea required rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder={t({ en: "Tell me a little about it...", fr: "Dites-m'en un peu plus..." })} /></label>
          <button className="button button-dark" type="submit">{t({ en: "Send message", fr: "Envoyer le message" })} <ArrowUpRight size={16} /></button>
          <p className="form-note">{t({
            en: "This opens your email application with the message prepared.",
            fr: "Cela ouvre votre application de messagerie avec le message préparé.",
          })}</p>
        </form>
      </div>
    </section>
  );
}