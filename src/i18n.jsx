import { createContext, useContext } from "react";

export const LangContext = createContext("en");

const isLocalized = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value) && "en" in value && "fr" in value;

// Returns a translator: t({ en, fr }) picks the current language, plain values pass through.
export function useLang() {
  const lang = useContext(LangContext);
  const t = (value) => (isLocalized(value) ? value[lang] : value);
  return { lang, t };
}
