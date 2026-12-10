import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { LangContext } from "./i18n";
import "./App.css";

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("elamine-theme");
    if (saved) return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("elamine-lang");
    if (saved === "en" || saved === "fr") return saved;
    return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("elamine-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("elamine-lang", lang);
  }, [lang]);

  return (
    <LangContext.Provider value={lang}>
      <div className="app">
        <div className="page-wrap">
          <Navbar
            theme={theme}
            onToggleTheme={() => setTheme(current => current === "light" ? "dark" : "light")}
            onToggleLang={() => setLang(current => current === "en" ? "fr" : "en")}
          />
          <main>
            <Home />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </LangContext.Provider>
  );
}
