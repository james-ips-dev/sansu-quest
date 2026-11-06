// /src/components/visualizers/TapeDiagramVisualizer.jsx
import React from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Renders either:
 * 1) Japanese Tape Diagram (テープ図 / Tape-zu) showing Whole vs Parts
 * 2) Equal Grouping Plates / Visual Arrays (1つ分の数 × いくつ分)
 */
export default function TapeDiagramVisualizer({
  mode = "tape", // "tape" | "groups"
  totalLabel = "?",
  partALabel = "24",
  partBLabel = "18",
  groupSize = 4,
  numGroups = 3,
  itemEmoji = "🐙"
}) {
  const { t } = useLanguage();

  if (mode === "groups") {
    const safeGroups = Math.min(12, Math.max(1, Number(numGroups) || 3));
    const safeSize = Math.min(12, Math.max(1, Number(groupSize) || 4));
    return (
      <div className="flex flex-col items-center py-2">
        <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl">
          {Array.from({ length: safeGroups }).map((_, gIdx) => (
            <div
              key={gIdx}
              className="p-2.5 rounded-2xl bg-amber-50/90 dark:bg-slate-800 border-2 border-amber-300 dark:border-slate-600 shadow-sm flex flex-col items-center min-w-[72px]"
            >
              <div className="grid grid-cols-3 gap-1 place-items-center mb-1">
                {Array.from({ length: safeSize }).map((__, iIdx) => (
                  <span key={iIdx} className="text-base sm:text-lg leading-none">
                    {itemEmoji}
                  </span>
                ))}
              </div>
              <span className="text-[10px] font-black text-amber-700 dark:text-sky-300 bg-white/80 dark:bg-slate-900 px-2 py-0.5 rounded-full">
                {safeSize} / {t({ en: "group", ja: "1つ分" })}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 text-xs font-extrabold text-slate-600 dark:text-slate-300">
          {t({
            en: `${safeSize} in each group × ${safeGroups} groups`,
            ja: `1つ分の数（${safeSize}） × いくつ分（${safeGroups}）`
          })}
        </div>
      </div>
    );
  }

  // Standard Japanese Tape-zu (テープ図)
  const numA = parseFloat(partALabel) || 50;
  const numB = parseFloat(partBLabel) || 50;
  const ratioA = Math.min(75, Math.max(25, Math.round((numA / (numA + numB)) * 100)));

  return (
    <div className="w-full max-w-lg mx-auto py-3 px-2 select-none">
      <svg
        viewBox="0 0 400 115"
        className="w-full h-auto text-slate-800 dark:text-slate-100"
      >
        {/* Top Bracket: Total (ぜんぶの数) */}
        <path
          d="M 20 32 Q 20 18 35 18 L 185 18 Q 200 18 200 8 Q 200 18 215 18 L 365 18 Q 380 18 380 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <text
          x="200"
          y="33"
          textAnchor="middle"
          className="fill-amber-600 dark:fill-sky-400 text-sm font-black"
        >
          {t({ en: "Total", ja: "ぜんぶ" })}: {t(totalLabel)}
        </text>

        {/* Tape Bar */}
        <rect
          x="20"
          y="42"
          width={(360 * ratioA) / 100}
          height="42"
          rx="6"
          className="fill-sky-100 dark:fill-sky-900/60 stroke-sky-500 dark:stroke-sky-400"
          strokeWidth="2.5"
        />
        <text
          x={20 + (360 * ratioA) / 200}
          y="68"
          textAnchor="middle"
          className="fill-sky-900 dark:fill-sky-100 text-sm font-black"
        >
          {t(partALabel)}
        </text>

        <rect
          x={20 + (360 * ratioA) / 100}
          y="42"
          width={(360 * (100 - ratioA)) / 100}
          height="42"
          rx="6"
          className="fill-amber-100 dark:fill-amber-900/60 stroke-amber-500 dark:stroke-amber-400"
          strokeWidth="2.5"
        />
        <text
          x={20 + (360 * ratioA) / 100 + (360 * (100 - ratioA)) / 200}
          y="68"
          textAnchor="middle"
          className="fill-amber-900 dark:fill-amber-100 text-sm font-black"
        >
          {t(partBLabel)}
        </text>
      </svg>
    </div>
  );
}
