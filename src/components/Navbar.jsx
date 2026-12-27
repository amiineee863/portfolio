import { useState } from "react";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../data/portfolio";
import { useLang } from "../i18n";

const links = [
  [{ en: "About", fr: "À propos" }, "#about"],
  [{ en: "Experience", fr: "Expérience" }, "#experience"],
  [{ en: "Projects", fr: "Projets" }, "#projects"],
  [{ en: "Skills", fr: "Compétences" }, "#skills"],
  [{ en: "Education", fr: "Formation" }, "#education"],
  ["Contact", "#contact"],
];

export default function Navbar({ theme, onToggleTheme, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, t } = useLang();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label={t({ en: "Back to home", fr: "Retour à l'accueil" })}>
        {profile.shortName}
      </a>

      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label={t({ en: "Main navigation", fr: "Navigation principale" })}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={closeMenu}>{t(label)}</a>
        ))}
        <a className="nav-resume-mobile" href={profile.resume} target="_blank" rel="noreferrer" onClick={closeMenu}>
          <FileText size={15} /> {t({ en: "View CV", fr: "Voir le CV" })}
        </a>
      </nav>

      <div className="header-actions">
        <a className="resume-button" href={profile.resume} target="_blank" rel="noreferrer">
          <FileText size={14} /> CV
        </a>
        <button
          className={`theme-toggle lang-toggle ${lang === "fr" ? "is-on" : ""}`}
          onClick={onToggleLang}
          aria-label={lang === "en" ? "Passer en français" : "Switch to English"}
        >
          <span className="lang-label">{lang.toUpperCase()}</span>
          <span className="toggle-track"><span className="toggle-thumb" /></span>
        </button>
        <button
          className={`theme-toggle ${theme === "dark" ? "is-on" : ""}`}
          onClick={onToggleTheme}
          aria-label={theme === "light"
            ? t({ en: "Switch to dark theme", fr: "Passer au thème sombre" })
            : t({ en: "Switch to light theme", fr: "Passer au thème clair" })}
        >
          {theme === "light" ? <Sun size={17} /> : <Moon size={17} />}
          <span className="toggle-track"><span className="toggle-thumb" /></span>
        </button>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={t({ en: "Toggle navigation", fr: "Afficher la navigation" })} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
