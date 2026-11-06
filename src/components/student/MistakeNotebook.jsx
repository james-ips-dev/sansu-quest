// /src/components/student/MistakeNotebook.jsx
import React, { useState, useEffect } from "react";
import { AlertTriangle, CheckCircle2, Play, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useSound } from "../../context/SoundContext";
import {
  getLocalMistakes,
  resolveMistake,
  recordModuleSession
} from "../../engine/RewardEngine";
import { ModuleRegistry } from "../../engine/ModuleRegistry";
import ProblemRunner from "../../engine/ProblemRunner";

/**
 * Machigai Nōto (まちがいノート) — Redemption Review Mode
 * Fixing a previously missed problem awards +20 Bonus Points!
 */
export default function MistakeNotebook({ onOpenDictionary }) {
  const { t } = useLanguage();
  const { userProfile, activeChildForParent, updateProfileData } = useAuth();
  const { playClick } = useSound();

  const targetUser =
    userProfile?.role === "parent" && activeChildForParent
      ? activeChildForParent
      : userProfile;

  const [mistakes, setMistakes] = useState([]);
  const [activeMistake, setActiveMistake] = useState(null);

  useEffect(() => {
    if (!targetUser?.uid) return;
    setMistakes(getLocalMistakes(targetUser.uid));
  }, [targetUser?.uid]);

  const unresolved = mistakes.filter((m) => !m.resolved);
  const resolvedList = mistakes.filter((m) => m.resolved);

  if (activeMistake) {
    const mod =
      ModuleRegistry.getById(activeMistake.moduleId) ||
      ModuleRegistry.getAll()[0];

    return (
      <ProblemRunner
        moduleDef={mod}
        customMistakeProblem={activeMistake.problemSnapshot}
        onExit={() => setActiveMistake(null)}
        onOpenDictionary={onOpenDictionary}
        onMistakeResolved={async () => {
          const updated = await resolveMistake(targetUser.uid, activeMistake.id);
          setMistakes(updated);
          await recordModuleSession({
            childUid: targetUser.uid,
            moduleId: mod.id,
            grade: mod.grade,
            attemptsCount: 1,
            correctCount: 1,
            bestStreak: 1,
            isMistakeRedemption: true
          });
          await updateProfileData(
            {
              points: (targetUser.points || 0) + 20,
              coins: (targetUser.coins || 0) + 3
            },
            targetUser.uid
          );
        }}
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      <div className="rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-black mb-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{t({ en: "MACHIGAI NŌTO", ja: "まちがいノート（復習モード）" })}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            {t({
              en: "Mistake Notebook — Fix & Earn +20 Bonus Points!",
              ja: "まちがいノート — 解きなおして＋20ボーナスポイント！"
            })}
          </h1>
          <p className="text-xs sm:text-sm text-white/90 font-bold mt-1">
            {t({
              en: "Every mistake is a treasure that helps your brain grow stronger!",
              ja: "まちがえた問題は、できるようになるための宝物！もういちどチャレンジしよう！"
            })}
          </p>
        </div>
      </div>

      {unresolved.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white">
            {t({
              en: "All Clean! Zero Unresolved Mistakes!",
              ja: "まちがいノートは空っぽです！すべてクリア！"
            })}
          </h3>
          <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
            {t({
              en: "Any problem you miss during quests will automatically appear here for +20 pt review.",
              ja: "クエスト中にまちがえた問題があると、ここに自動で記録されます。"
            })}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <h2 className="text-base font-black text-slate-800 dark:text-slate-200">
            {t({
              en: `Unresolved Problems (${unresolved.length})`,
              ja: `復習まちの問題 (${unresolved.length}問)`
            })}
          </h2>
          {unresolved.map((m) => {
            const mod = ModuleRegistry.getById(m.moduleId);
            return (
              <div
                key={m.id}
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-rose-200 dark:border-rose-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                      G{m.grade} • {mod ? t(mod.title) : m.moduleId}
                    </span>
                    <span className="text-xs font-black text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> +20 XP
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {t(m.problemSnapshot?.promptText)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setActiveMistake(m);
                  }}
                  className="shrink-0 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow hover:scale-105 transition-transform"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t({ en: "Redeem (+20 pts)", ja: "リベンジする (+20pt)" })}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {resolvedList.length > 0 && (
        <div className="pt-4 space-y-2 opacity-75">
          <h3 className="text-xs font-black uppercase text-slate-500">
            {t({ en: "Recently Conquered Mistakes", ja: "クリアした復習問題" })}
          </h3>
          {resolvedList.slice(0, 5).map((m) => (
            <div
              key={m.id}
              className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 flex items-center justify-between text-xs font-bold"
            >
              <span className="truncate max-w-xl">{t(m.problemSnapshot?.promptText)}</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-black shrink-0 ml-2">
                ✓ +20 XP
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
