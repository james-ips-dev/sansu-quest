// /src/components/visualizers/FractionBarVisualizer.jsx
import React from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Interactive Visual Fraction Bars (分数バー) for Grades 2–6
 */
export default function FractionBarVisualizer({
  numerator = 3,
  denominator = 5,
  secondNumerator = null,
  secondDenominator = null
}) {
  const { t } = useLanguage();
  const den1 = Math.min(16, Math.max(2, Number(denominator) || 4));
  const num1 = Math.min(den1, Math.max(0, Number(numerator) || 1));

  const renderBar = (num, den, colorClass, label) => (
    <div className="w-full space-y-1">
      <div className="flex items-center justify-between text-xs font-extrabold text-slate-600 dark:text-slate-300">
        <span>{label}</span>
        <span className="font-mono">
          {num} / {den}
        </span>
      </div>
      <div
        className="grid gap-1 p-1.5 rounded-xl bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
        style={{ gridTemplateColumns: `repeat(${den}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: den }).map((_, idx) => (
          <div
            key={idx}
            className={`h-8 rounded-lg transition-all ${
              idx < num
                ? colorClass
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
            }`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-md mx-auto py-2 px-3 flex flex-col gap-3 select-none">
      {renderBar(
        num1,
        den1,
        "bg-gradient-to-r from-amber-400 to-orange-500 dark:from-sky-400 dark:to-sky-500 shadow-sm",
        t({ en: "Fraction A", ja: "分数 A" })
      )}

      {secondNumerator !== null &&
        secondDenominator !== null &&
        renderBar(
          Math.min(Number(secondDenominator) || 4, Number(secondNumerator) || 1),
          Math.min(16, Math.max(2, Number(secondDenominator) || 4)),
          "bg-gradient-to-r from-emerald-400 to-teal-500 shadow-sm",
          t({ en: "Fraction B", ja: "分数 B" })
        )}
    </div>
  );
}
