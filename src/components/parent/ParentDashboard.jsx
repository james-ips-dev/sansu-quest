// /src/components/parent/ParentDashboard.jsx
import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  BarChart3,
  Sliders,
  Users,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Target
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useSound } from "../../context/SoundContext";
import { fetchChildProgress, getLocalMistakes } from "../../engine/RewardEngine";
import { ModuleRegistry } from "../../engine/ModuleRegistry";
import ChildAccountManager from "./ChildAccountManager";
import OverrideControlPanel from "./OverrideControlPanel";
import { uiStrings } from "../../i18n/uiStrings";

export default function ParentDashboard() {
  const { t } = useLanguage();
  const { userProfile, familyChildren, activeChildForParent, setActiveChildForParent } = useAuth();
  const { playClick } = useSound();

  const [subTab, setSubTab] = useState("analytics"); // "analytics" | "overrides" | "children"
  const [progressMap, setProgressMap] = useState({});
  const [mistakes, setMistakes] = useState([]);

  const targetChild = activeChildForParent || familyChildren[0] || userProfile;

  useEffect(() => {
    async function load() {
      if (!targetChild?.uid) return;
      const prog = await fetchChildProgress(targetChild.uid);
      setProgressMap(prog);
      setMistakes(getLocalMistakes(targetChild.uid));
    }
    load();
  }, [targetChild?.uid]);

  const progressEntries = Object.values(progressMap);
  const totalAttempts = progressEntries.reduce((s, p) => s + (p.attempts || 0), 0);
  const totalCorrect = progressEntries.reduce((s, p) => s + (p.correct || 0), 0);
  const overallAccuracy =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 100;

  // Calculate mastery by Domain A, B, C, D
  const domainStats = ["A", "B", "C", "D"].map((dom) => {
    const domMods = ModuleRegistry.getAll().filter((m) => m.domain === dom);
    const domProg = domMods.map((m) => progressMap[m.id]).filter(Boolean);
    const att = domProg.reduce((s, p) => s + (p.attempts || 0), 0);
    const cor = domProg.reduce((s, p) => s + (p.correct || 0), 0);
    const acc = att > 0 ? Math.round((cor / att) * 100) : 0;
    return {
      domain: dom,
      label: uiStrings.domains[dom],
      attempts: att,
      accuracy: acc
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-black mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>{t({ en: "PARENT ADMIN & ANALYTICS HUB", ja: "保護者管理ダッシュボード＆難易度カスタム" })}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            {t({
              en: `Monitoring: ${targetChild?.displayName || "Student"}`,
              ja: `学習レポート： ${targetChild?.displayName || "お子様"}`
            })}
          </h1>
          <p className="text-xs sm:text-sm text-white/90 font-bold mt-1">
            {t({
              en: "Inspect domain accuracy, review missed word problems, and customize module difficulty overrides.",
              ja: "領域別の正答率やまちがいノートを確認し、九九（12×12）や筆算のけた数などを自由に調整できます。"
            })}
          </p>
        </div>

        {/* Child Switcher Pills if multiple children */}
        {familyChildren.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            {familyChildren.map((c) => (
              <button
                key={c.uid}
                type="button"
                onClick={() => {
                  playClick();
                  setActiveChildForParent(c);
                }}
                className={`px-3.5 py-2 rounded-2xl text-xs font-black flex items-center gap-1.5 transition-all ${
                  targetChild?.uid === c.uid
                    ? "bg-white text-emerald-700 shadow-md"
                    : "bg-black/25 text-white hover:bg-black/35"
                }`}
              >
                <span>{c.avatar || "🦁"}</span>
                <span>{c.displayName}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            playClick();
            setSubTab("analytics");
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all ${
            subTab === "analytics"
              ? "bg-emerald-600 text-white shadow-md"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>{t({ en: "KPIs, Domain Mastery & Mistake Inspector", ja: "学習成績・領域グラフ・まちがい分析" })}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playClick();
            setSubTab("overrides");
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all ${
            subTab === "overrides"
              ? "bg-emerald-600 text-white shadow-md"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>{t({ en: "Preset Override Control Panel", ja: "問題設定オーバーライド（12×12・けた数調整）" })}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playClick();
            setSubTab("children");
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all ${
            subTab === "children"
              ? "bg-emerald-600 text-white shadow-md"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{t({ en: "Child Accounts & Family Code", ja: "キッズアカウント管理＆ファミリーコード" })}</span>
        </button>
      </div>

      {subTab === "analytics" && (
        <div className="space-y-6">
          {/* 4 At-a-Glance KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-black text-slate-500 dark:text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{t({ en: "Problems Solved", ja: "解いた問題数" })}</span>
              </div>
              <div className="text-3xl font-black text-slate-900 dark:text-white mt-2">
                {totalAttempts}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-black text-slate-500 dark:text-slate-400">
                <Target className="w-4 h-4 text-sky-500" />
                <span>{t({ en: "Overall Accuracy", ja: "全体の正答率" })}</span>
              </div>
              <div className="text-3xl font-black text-sky-600 dark:text-sky-400 mt-2">
                {overallAccuracy}%
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-black text-slate-500 dark:text-slate-400">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>{t({ en: "Active Streak", ja: "連続学習ストリーク" })}</span>
              </div>
              <div className="text-3xl font-black text-orange-600 dark:text-orange-400 mt-2">
                {targetChild?.streakDays || 1} {t({ en: "days", ja: "日" })}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-black text-slate-500 dark:text-slate-400">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <span>{t({ en: "Open Mistakes", ja: "未解決のまちがい" })}</span>
              </div>
              <div className="text-3xl font-black text-rose-600 dark:text-rose-400 mt-2">
                {mistakes.filter((m) => !m.resolved).length}
              </div>
            </div>
          </div>

          {/* Domain Mastery Breakdown (A, B, C, D) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              {t({
                en: "Curriculum Domain Mastery (MEXT Domains A–D)",
                ja: "領域別マスター状況（A:数と計算 ／ B:図形 ／ C:測定・変化と関係 ／ D:データの活用）"
              })}
            </h3>
            <div className="space-y-3">
              {domainStats.map((d) => (
                <div key={d.domain} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span>{t(d.label)}</span>
                    <span>
                      {d.attempts > 0
                        ? `${d.accuracy}% (${d.attempts} ${t({ en: "questions", ja: "問" })})`
                        : t({ en: "Not started yet", ja: "未プレイ" })}
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
                      style={{ width: `${d.attempts > 0 ? Math.max(8, d.accuracy) : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mistake Inspector */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              {t({
                en: "Mistake Inspector (Exact Missed Prompts & Child Inputs)",
                ja: "まちがいインスペクター（お子様が間違えた問題と入力内容）"
              })}
            </h3>

            {mistakes.length === 0 ? (
              <p className="text-xs font-bold text-slate-400 py-4">
                {t({
                  en: "No missed problems recorded yet.",
                  ja: "まだ記録されたまちがいデータはありません。"
                })}
              </p>
            ) : (
              <div className="space-y-2.5">
                {mistakes.slice(0, 12).map((m) => (
                  <div
                    key={m.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                          G{m.grade} • {m.moduleId}
                        </span>
                        <span
                          className={`text-[10px] font-black ${
                            m.resolved ? "text-emerald-600" : "text-amber-600"
                          }`}
                        >
                          {m.resolved
                            ? t({ en: "✓ Redeemed", ja: "✓ 復習クリア済" })
                            : t({ en: "Needs Review", ja: "未解決" })}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {t(m.problemSnapshot?.promptText)}
                      </p>
                    </div>
                    <div className="text-xs font-mono font-bold shrink-0 space-y-0.5 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div className="text-rose-600 dark:text-rose-400">
                        {t({ en: "Child entered:", ja: "お子様の入力:" })}{" "}
                        {JSON.stringify(m.childWrongAnswer)}
                      </div>
                      <div className="text-emerald-600 dark:text-emerald-400">
                        {t({ en: "Expected:", ja: "正解:" })}{" "}
                        {JSON.stringify(m.correctAnswer)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {subTab === "overrides" && <OverrideControlPanel />}
      {subTab === "children" && <ChildAccountManager />}
    </div>
  );
}
