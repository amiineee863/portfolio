import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="wordmark" href="#home">{profile.shortName}</a>
      <span>Designed & built with React.</span>
      <a href="#home">Back to top ↑</a>
      <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
    </footer>
  );
}