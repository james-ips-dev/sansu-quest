// /src/components/dictionary/WorkedExamplePlayer.jsx
import React, { useState, useEffect } from "react";
import { Play, ChevronRight, RotateCcw, AlertOctagon, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import ConceptVisualDiagram from "./ConceptVisualDiagram";

export default function WorkedExamplePlayer({ dictionary, moduleDef = null }) {
  const { t } = useLanguage();
  const steps = dictionary?.steps || [];
  const workedExample = dictionary?.workedExample || null;
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  useEffect(() => {
    setActiveStepIdx(0);
  }, [moduleDef?.id, dictionary]);

  if (!dictionary) return null;

  return (
    <div className="space-y-4">
      {/* Golden Rule Callout */}
      {dictionary.goldenRule && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-100/90 to-yellow-100/90 dark:from-sky-950/80 dark:to-indigo-950/80 border-2 border-amber-400 dark:border-sky-500/70 shadow-sm">
          <div className="text-xs font-black uppercase tracking-wider text-amber-700 dark:text-sky-300 mb-1">
            {t({ en: "🌟 Golden Rule", ja: "🌟 たいせつなきまり（公式・ルール）" })}
          </div>
          <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {t(dictionary.goldenRule)}
          </div>
        </div>
      )}

      {/* Visual Concept Representation (Zukai / 図解) */}
      <ConceptVisualDiagram moduleDef={moduleDef} dictionary={dictionary} />

      {/* Interactive Step-by-Step Walkthrough */}
      {steps.length > 0 && (
        <div className="bg-slate-50 dark:bg-slate-800/70 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-black text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Play className="w-4 h-4 text-amber-500 fill-amber-500" />
              {t({ en: "Step-by-Step Solution Guide", ja: "ステップごとの解き方ガイド" })}
            </h4>
            <div className="flex items-center gap-1">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`w-7 h-7 rounded-full text-xs font-black transition-all ${
                    idx === activeStepIdx
                      ? "bg-amber-500 dark:bg-sky-500 text-white scale-110 shadow"
                      : idx < activeStepIdx
                      ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 min-h-[96px] flex flex-col justify-between">
            <div>
              <div className="text-sm sm:text-base font-black text-amber-600 dark:text-sky-400 mb-1">
                {t(steps[activeStepIdx]?.title)}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-semibold">
                {t(steps[activeStepIdx]?.text)}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              {activeStepIdx < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveStepIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 dark:bg-sky-500 text-white text-xs font-black hover:opacity-90"
                >
                  <span>{t({ en: "Next Step", ja: "つぎのステップ" })}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveStepIdx(0)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-black"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t({ en: "Replay Steps", ja: "最初から見る" })}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Worked Example & Common Mistake Callout */}
      {workedExample && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800">
            <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700 dark:text-emerald-300 mb-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {t({ en: "Worked Example", ja: "れいだい（お手本）" })}
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
              {t(workedExample.problem)}
            </p>
            <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 font-mono font-black text-sm text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
              {t(workedExample.correctEquation)}
            </div>
          </div>

          {workedExample.commonMistake && (
            <div className="p-4 rounded-2xl bg-rose-50/90 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800">
              <div className="flex items-center gap-1.5 text-xs font-black text-rose-700 dark:text-rose-300 mb-1.5">
                <AlertOctagon className="w-4 h-4" />
                {t({ en: "Common Trap to Avoid!", ja: "よくあるまちがい・注意！" })}
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 leading-relaxed">
                {t(workedExample.commonMistake)}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
