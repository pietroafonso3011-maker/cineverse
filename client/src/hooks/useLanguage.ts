import { useState, useEffect } from "react";
import { translations, Language } from "@/locales/translations";

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    // Check localStorage first
    const saved = localStorage.getItem("cineverse-language");
    if (saved === "pt-BR" || saved === "en") {
      return saved;
    }
    // Check browser language
    const browserLang = navigator.language;
    if (browserLang.startsWith("pt")) {
      return "pt-BR";
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("cineverse-language", language);
    // Set HTML lang attribute
    document.documentElement.lang = language;
  }, [language]);

  const t = (path: string): string => {
    const keys = path.split(".");
    let value: any = translations[language];
    
    for (const key of keys) {
      value = value?.[key];
    }
    
    return value || path;
  };

  const toggleLanguage = () => {
    setLanguage(language === "pt-BR" ? "en" : "pt-BR");
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "pt-BR" ? "pt-BR" : "en-US";
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;
      
      window.speechSynthesis.speak(utterance);
    }
  };

  return {
    language,
    setLanguage,
    toggleLanguage,
    t,
    speak,
  };
}
