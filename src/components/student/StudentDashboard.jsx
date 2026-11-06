// /src/components/student/StudentDashboard.jsx
import React, { useState, useEffect } from "react";
import {
  Star,
  Flame,
  Sparkles,
  Play,
  BookOpen,
  AlertTriangle,
  Award,
  Sliders
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useSound } from "../../context/SoundContext";
import { ModuleRegistry } from "../../engine/ModuleRegistry";
import { fetchChildProgress, getLocalMistakes } from "../../engine/RewardEngine";
import { getAllOverridesForChild } from "../../engine/OverrideEngine";
import { uiStrings } from "../../i18n/uiStrings";

export default function StudentDashboard({
  onSelectModule,
  onNavigateTab,
  onOpenDictionary
}) {
  const { t } = useLanguage();
  const { userProfile, updateProfileData } = useAuth();
  const { playClick } = useSound();

  const [selectedGrade, setSelectedGrade] = useState(userProfile?.currentGrade || 2);
  const [selectedDomain, setSelectedDomain] = useState("ALL");
  const [progressMap, setProgressMap] = useState({});
  const [overridesMap, setOverridesMap] = useState({});
  const [unresolvedMistakesCount, setUnresolvedMistakesCount] = useState(0);

  useEffect(() => {
    if (userProfile?.currentGrade) {
      setSelectedGrade(userProfile.currentGrade);
    }
  }, [userProfile?.currentGrade]);

  useEffect(() => {
    async function load() {
      if (!userProfile?.uid) return;
      const prog = await fetchChildProgress(userProfile.uid);
      setProgressMap(prog);
      const ov = await getAllOverridesForChild(userProfile.uid);
      setOverridesMap(ov);
      const mistakes = getLocalMistakes(userProfile.uid).filter((m) => !m.resolved);
      setUnresolvedMistakesCount(mistakes.length);
    }
    load();
  }, [userProfile?.uid]);

  const handleGradeChange = (g) => {
    playClick();
    setSelectedGrade(g);
    updateProfileData({ currentGrade: g });
  };

  const modules = ModuleRegistry.getByGradeAndDomain(selectedGrade, selectedDomain);
  const pinnedIds = userProfile?.pinnedModules || [];
  const pinnedModules = pinnedIds
    .map((id) => ModuleRegistry.getById(id))
    .filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Top Hero Welcome Banner */}
      <div className="rounded-3xl p-5 sm:p-7 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 dark:from-sky-600 dark:via-indigo-600 dark:to-violet-700 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-black">
            <span>{userProfile?.avatar || "🦁"}</span>
            <span>{t(uiStrings.grades[selectedGrade])}</span>
            <span>•</span>
            <span>{t(uiStrings.grades[selectedGrade]?.theme)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            {t({
              en: `Welcome back, ${userProfile?.displayName || "Explorer"}!`,
              ja: `おかえり、${userProfile?.displayName || "チャレンジャー"}！`
            })}
          </h1>
          <p className="text-xs sm:text-sm text-white/90 font-bold">
            {t({
              en: "Choose a math quest below to earn XP, unlock Holographic Stickers, and master Grades 1–6!",
              ja: "クエストをクリアして経験値（XP）とキラキラシールをあつめよう！"
            })}
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              playClick();
              onNavigateTab("stickers");
            }}
            className="px-4 py-2.5 rounded-2xl bg-white text-amber-600 dark:text-indigo-700 font-black text-xs sm:text-sm shadow-md hover:scale-105 transition-transform flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t(uiStrings.nav.stickerBook)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              onNavigateTab("mistakes");
            }}
            className="px-4 py-2.5 rounded-2xl bg-black/25 hover:bg-black/35 text-white border border-white/25 font-black text-xs sm:text-sm flex items-center gap-1.5"
          >
            <AlertTriangle className="w-4 h-4 text-yellow-300" />
            <span>{t(uiStrings.nav.mistakes)}</span>
            {unresolvedMistakesCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">
                {unresolvedMistakesCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Pinned Parent Recommended Missions (2x Points Bounty) */}
      {pinnedModules.length > 0 && (
        <div className="rounded-3xl p-4 sm:p-5 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border-2 border-emerald-400 dark:border-emerald-600 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-black text-sm">
            <Award className="w-5 h-5" />
            <span>
              {t({
                en: "⭐ Today's Recommended Mission (2x Points Bounty!)",
                ja: "⭐ 今日のおすすめミッション（ポイント＆コイン2倍ボーナス！）"
              })}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pinnedModules.map((mod) => (
              <div
                key={mod.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 flex items-center justify-between gap-3 shadow-sm"
              >
                <div>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    G{mod.grade}-{mod.domain} • 2x XP
                  </span>
                  <h3 className="text-base font-black text-slate-900 dark:text-white mt-1">
                    {t(mod.title)}
                  </h3>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {t(mod.subtitle)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    onSelectModule(mod);
                  }}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-1.5 shadow"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t({ en: "Start", ja: "挑戦する" })}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grade 1–6 Selector & Domain Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[1, 2, 3, 4, 5, 6].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => handleGradeChange(g)}
              className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all shrink-0 ${
                selectedGrade === g
                  ? "bg-amber-500 dark:bg-sky-500 text-white shadow-md scale-105"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-400"
              }`}
            >
              {t(uiStrings.grades[g])}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {["ALL", "A", "B", "C", "D"].map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => {
                playClick();
                setSelectedDomain(dom);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all shrink-0 ${
                selectedDomain === dom
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                  : "bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {t(uiStrings.domains[dom])}
            </button>
          ))}
        </div>
      </div>

      {/* Curriculum Module Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((mod) => {
          const prog = progressMap[mod.id] || {};
          const stars = prog.masteryStars || 0;
          const hasOverride = Boolean(overridesMap[mod.id]);

          const domainColor =
            mod.domain === "A"
              ? "from-amber-500 to-orange-500"
              : mod.domain === "B"
              ? "from-emerald-500 to-teal-500"
              : mod.domain === "C"
              ? "from-sky-500 to-indigo-500"
              : "from-purple-500 to-pink-500";

          return (
            <div
              key={mod.id}
              className="group bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-sky-500 shadow-sm hover:shadow-xl transition-all p-5 flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Domain Badge & Mastery Stars */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-black text-white bg-gradient-to-r ${domainColor}`}
                    >
                      G{mod.grade}-{mod.domain}
                    </span>
                    {hasOverride && (
                      <span
                        title="Custom Parent Difficulty Active"
                        className="px-2 py-0.5 rounded-full text-[10px] font-black bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 flex items-center gap-1"
                      >
                        <Sliders className="w-3 h-3" />
                        {t({ en: "Custom", ja: "カスタム設定" })}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= stars
                            ? "text-amber-400 fill-amber-400"
                            : "text-slate-300 dark:text-slate-700"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-lg font-black text-slate-900 dark:text-white leading-snug mb-1">
                  {t(mod.title)}
                </h3>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(mod.subtitle)}
                </p>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    onOpenDictionary(mod.id);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 text-xs font-extrabold flex items-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{t({ en: "Guide", ja: "やり方" })}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    onSelectModule(mod);
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 dark:from-sky-500 dark:to-indigo-600 text-white font-black text-xs sm:text-sm shadow-md hover:opacity-95 flex items-center justify-center gap-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t({ en: "Start Quest", ja: "クエスト開始" })}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
