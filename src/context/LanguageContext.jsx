// /src/context/LanguageContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db, auth } from "../config/firebase";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem("sansu_lang");
      return saved === "en" || saved === "ja" ? saved : "ja";
    } catch {
      return "ja";
    }
  });

  const setLang = useCallback(async (newLang) => {
    const valid = newLang === "en" ? "en" : "ja";
    setLangState(valid);
    try {
      localStorage.setItem("sansu_lang", valid);
      document.documentElement.lang = valid;
    } catch {
      // ignore storage errors
    }
    if (auth?.currentUser?.uid) {
      try {
        await updateDoc(doc(db, "users", auth.currentUser.uid), {
          preferredLang: valid
        });
      } catch {
        // non-blocking firestore sync
      }
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "ja" : "en");
  }, [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Bilingual resolver: accepts string, number, or { en, ja } object
  const t = useCallback(
    (val) => {
      if (val === null || val === undefined) return "";
      if (typeof val === "string" || typeof val === "number") return String(val);
      if (typeof val === "object") {
        if (val[lang] !== undefined) return val[lang];
        if (val.en !== undefined) return val.en;
        if (val.ja !== undefined) return val.ja;
      }
      return String(val);
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
