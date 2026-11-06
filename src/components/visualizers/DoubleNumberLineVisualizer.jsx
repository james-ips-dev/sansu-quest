// /src/components/visualizers/DoubleNumberLineVisualizer.jsx
import React from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Synchronized Dual-Axis Number Line (数直線 / Sū-chōsen)
 * Aligns Base/Compared Quantities (Top Axis) with Ratios/Percentages/Units (Bottom Axis)
 */
export default function DoubleNumberLineVisualizer({
  topUnit = { en: "Price (¥)", ja: "ねだん（円）" },
  bottomUnit = { en: "Ratio (Wariai)", ja: "割合（倍）" },
  baseValue = 1200,
  comparedValue = "?",
  ratioValue = 0.8
}) {
  const { t } = useLanguage();
  const r = Number(ratioValue) || 0.8;
  const markerX = Math.min(310, Math.max(80, Math.round(50 + r * 200)));

  return (
    <div className="w-full max-w-xl mx-auto py-2 px-2 select-none">
      <svg
        viewBox="0 0 400 130"
        className="w-full h-auto text-slate-800 dark:text-slate-100"
      >
        {/* Top Number Line (Quantity) */}
        <line
          x1="35"
          y1="38"
          x2="355"
          y2="38"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <text x="362" y="42" className="fill-current text-[11px] font-black">
          {t(topUnit)}
        </text>

        {/* Bottom Number Line (Ratio / Multiplier) */}
        <line
          x1="35"
          y1="88"
          x2="355"
          y2="88"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <text x="362" y="92" className="fill-current text-[11px] font-black">
          {t(bottomUnit)}
        </text>

        {/* Origin Tick (0) */}
        <line x1="50" y1="30" x2="50" y2="96" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
        <text x="50" y="24" textAnchor="middle" className="fill-current text-xs font-black">0</text>
        <text x="50" y="112" textAnchor="middle" className="fill-current text-xs font-black">0</text>

        {/* Base Tick (1 = Base Amount) */}
        <line x1="250" y1="28" x2="250" y2="98" className="stroke-sky-500" strokeWidth="2.5" />
        <text x="250" y="22" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-sm font-black">
          {baseValue}
        </text>
        <text x="250" y="114" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-sm font-black">
          1 (100%)
        </text>

        {/* Compared Tick (Ratio r) */}
        <line x1={markerX} y1="28" x2={markerX} y2="98" className="stroke-amber-500" strokeWidth="3" />
        <rect
          x={markerX - 28}
          y="4"
          width="56"
          height="22"
          rx="6"
          className="fill-amber-100 dark:fill-amber-950 stroke-amber-500"
          strokeWidth="2"
        />
        <text
          x={markerX}
          y="19"
          textAnchor="middle"
          className="fill-amber-700 dark:fill-amber-300 text-xs font-black"
        >
          {comparedValue}
        </text>
        <text
          x={markerX}
          y="114"
          textAnchor="middle"
          className="fill-amber-600 dark:fill-amber-400 text-sm font-black"
        >
          {r}
        </text>
      </svg>
    </div>
  );
}
