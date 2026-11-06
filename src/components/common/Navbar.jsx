// /src/components/common/Navbar.jsx
import React from "react";
import {
  Map,
  Sparkles,
  BookOpen,
  AlertTriangle,
  ShieldCheck,
  Volume2,
  VolumeX,
  LogOut,
  Flame,
  Coins,
  Star
} from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useSound } from "../../context/SoundContext";
import { uiStrings } from "../../i18n/uiStrings";

export default function Navbar({
  activeTab,
  setActiveTab,
  onOpenDictionary,
  inActiveProblem = false,
  onExitProblem = null
}) {
  const { t } = useLanguage();
  const { userProfile, logout } = useAuth();
  const { soundEnabled, toggleSound, playClick } = useSound();

  const handleNav = (tab) => {
    playClick();
    if (inActiveProblem && onExitProblem) {
      onExitProblem();
    }
    setActiveTab(tab);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => handleNav(userProfile?.role === "parent" ? "parent" : "map")}
            className="flex items-center gap-2 text-left group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 dark:from-sky-400 dark:to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-md group-hover:scale-105 transition-transform">
              算
            </div>
            <div className="leading-tight">
              <span className="block font-black text-sm sm:text-base tracking-tight bg-gradient-to-r from-amber-600 to-orange-600 dark:from-sky-400 dark:to-indigo-300 bg-clip-text text-transparent">
                {t(uiStrings.appName)}
              </span>
              {userProfile && (
                <span className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 truncate max-w-[110px] sm:max-w-[160px]">
                  {userProfile.avatar || "🌟"} {userProfile.displayName}
                </span>
              )}
            </div>
          </button>
        </div>

        {/* Center Navigation Links (when logged in & not locked in drill) */}
        {userProfile && !inActiveProblem && (
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/70 dark:border-slate-700/70">
            <button
              type="button"
              onClick={() => handleNav("map")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                activeTab === "map"
                  ? "bg-white dark:bg-slate-900 text-amber-600 dark:text-sky-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Map className="w-4 h-4" />
              {t(uiStrings.nav.worldMap)}
            </button>

            <button
              type="button"
              onClick={() => handleNav("stickers")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                activeTab === "stickers"
                  ? "bg-white dark:bg-slate-900 text-amber-600 dark:text-sky-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              {t(uiStrings.nav.stickerBook)}
            </button>

            <button
              type="button"
              onClick={() => handleNav("mistakes")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                activeTab === "mistakes"
                  ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              {t(uiStrings.nav.mistakes)}
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                onOpenDictionary();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold text-indigo-600 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-all"
            >
              <BookOpen className="w-4 h-4" />
              {t(uiStrings.nav.dictionary)}
            </button>

            <button
              type="button"
              onClick={() => handleNav("parent")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                activeTab === "parent"
                  ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              {t(uiStrings.nav.parentHub)}
            </button>
          </nav>
        )}

        {/* Right Controls: Stats + Persistent [EN | 日本語] & [☀️ | 🌙] */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {userProfile && (
            <div className="hidden sm:flex items-center gap-1.5 mr-1">
              <div
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/60 border border-amber-300/60 dark:border-amber-700/60 text-amber-800 dark:text-amber-300 text-xs font-extrabold"
                title="Total XP Points"
              >
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{userProfile.points || 0}</span>
              </div>
              <div
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-100/80 dark:bg-yellow-950/60 border border-yellow-300/60 dark:border-yellow-700/60 text-yellow-800 dark:text-yellow-300 text-xs font-extrabold"
                title="Sticker Coins"
              >
                <Coins className="w-3.5 h-3.5 text-yellow-500" />
                <span>{userProfile.coins || 0}</span>
              </div>
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full bg-orange-100/80 dark:bg-orange-950/60 border border-orange-300/60 dark:border-orange-700/60 text-orange-700 dark:text-orange-300 text-xs font-extrabold"
                title="Daily Streak"
              >
                <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                <span>{userProfile.streakDays || 1}</span>
              </div>
            </div>
          )}

          {/* Persistent Bilingual Toggle */}
          <LanguageToggle />

          {/* Persistent Light/Dark Mode Toggle */}
          <ThemeToggle />

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? t(uiStrings.nav.soundOn) : t(uiStrings.nav.soundOff)}
            className="p-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:scale-105 transition-transform"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-500" />}
          </button>

          {userProfile && !inActiveProblem && (
            <button
              type="button"
              onClick={() => {
                playClick();
                logout();
              }}
              title={t(uiStrings.nav.logout)}
              className="p-1.5 rounded-full bg-rose-100 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:scale-105 transition-transform"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Bottom-style Secondary Nav Bar when not in active problem */}
      {userProfile && !inActiveProblem && (
        <div className="flex md:hidden items-center justify-around px-2 py-1.5 bg-slate-50/90 dark:bg-slate-900/95 border-t border-slate-200/60 dark:border-slate-800 text-[11px] font-extrabold">
          <button
            type="button"
            onClick={() => handleNav("map")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg ${
              activeTab === "map"
                ? "bg-amber-500 text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>{t(uiStrings.nav.worldMap)}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav("stickers")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg ${
              activeTab === "stickers"
                ? "bg-amber-500 text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t(uiStrings.nav.stickerBook)}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav("mistakes")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg ${
              activeTab === "mistakes"
                ? "bg-rose-500 text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{t(uiStrings.nav.mistakes)}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              onOpenDictionary();
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-indigo-600 dark:text-indigo-400"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t(uiStrings.nav.dictionary)}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav("parent")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg ${
              activeTab === "parent"
                ? "bg-emerald-600 text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t(uiStrings.nav.parentHub)}</span>
          </button>
        </div>
      )}
    </header>
  );
}
