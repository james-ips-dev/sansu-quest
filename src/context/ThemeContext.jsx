// /src/context/ThemeContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db, auth } from "../config/firebase";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem("sansu_theme");
      if (saved === "dark" || saved === "light") return saved;
      return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("sansu_theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const setTheme = useCallback(async (newTheme) => {
    const valid = newTheme === "dark" ? "dark" : "light";
    setThemeState(valid);
    if (auth?.currentUser?.uid) {
      try {
        await updateDoc(doc(db, "users", auth.currentUser.uid), {
          preferredTheme: valid
        });
      } catch {
        // non-blocking
      }
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === "dark", setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
