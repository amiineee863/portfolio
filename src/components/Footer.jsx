import { profile } from "../data/portfolio";
import { useLang } from "../i18n";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="site-footer section-shell">
      <a className="wordmark" href="#home">{profile.shortName}</a>
      <span>{t({ en: "Designed & built with React.", fr: "Conçu et développé avec React." })}</span>
      <a href="#home">{t({ en: "Back to top ↑", fr: "Retour en haut ↑" })}</a>
      <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
    </footer>
  );
}
