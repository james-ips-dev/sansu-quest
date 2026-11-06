// /src/components/common/LanguageToggle.jsx
import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { useSound } from "../../context/SoundContext";

export default function LanguageToggle({ className = "" }) {
  const { lang, setLang } = useLanguage();
  const { playClick } = useSound();

  const handleSwitch = (target) => {
    if (target !== lang) {
      playClick();
      setLang(target);
    }
  };

  return (
    <div
      className={`inline-flex items-center rounded-full p-0.5 bg-slate-200/80 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700 select-none ${className}`}
      role="group"
      aria-label="Language Switcher"
    >
      <button
        type="button"
        onClick={() => handleSwitch("en")}
        className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition-all ${
          lang === "en"
            ? "bg-amber-500 text-white shadow-sm"
            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleSwitch("ja")}
        className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition-all ${
          lang === "ja"
            ? "bg-amber-500 text-white shadow-sm"
            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
        }`}
      >
        日本語
      </button>
    </div>
  );
}
