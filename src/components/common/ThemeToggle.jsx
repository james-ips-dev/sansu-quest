// /src/components/common/ThemeToggle.jsx
import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useSound } from "../../context/SoundContext";

export default function ThemeToggle({ className = "" }) {
  const { isDark, toggleTheme } = useTheme();
  const { playClick } = useSound();

  return (
    <button
      type="button"
      onClick={() => {
        playClick();
        toggleTheme();
      }}
      title={isDark ? "Switch to Sunny Classroom (Light Mode)" : "Switch to Starlight Arcade (Dark Mode)"}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700 text-slate-700 dark:text-sky-300 hover:scale-105 active:scale-95 transition-all ${className}`}
    >
      {isDark ? (
        <>
          <Moon className="w-4 h-4 text-sky-400 fill-sky-400/20" />
          <span className="text-xs font-bold hidden sm:inline">🌙</span>
        </>
      ) : (
        <>
          <Sun className="w-4 h-4 text-amber-500 fill-amber-500/20" />
          <span className="text-xs font-bold hidden sm:inline">☀️</span>
        </>
      )}
    </button>
  );
}
