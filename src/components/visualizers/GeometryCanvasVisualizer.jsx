// /src/components/visualizers/GeometryCanvasVisualizer.jsx
import React from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Multi-purpose SVG Geometry & Data Visualizer for Grades 1-6:
 * Supports shapes ("rectangle", "triangle", "circle", "angle", "cube_net", "symmetry", "prism", "bar_chart")
 */
export default function GeometryCanvasVisualizer({
  shape = "rectangle",
  width = 8,
  height = 5,
  base = 10,
  radius = 6,
  angle = 60,
  unit = "cm",
  bars = null,
  label = null
}) {
  const { t } = useLanguage();

  if (shape === "bar_chart" && Array.isArray(bars)) {
    const maxVal = Math.max(10, ...bars.map((b) => Number(b.value) || 0));
    return (
      <div className="w-full max-w-md mx-auto py-2 px-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-end justify-around h-36 gap-3 pt-4 pb-2 border-b-2 border-slate-400 dark:border-slate-600">
          {bars.map((b, idx) => {
            const pct = Math.max(8, Math.round((b.value / maxVal) * 100));
            return (
              <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end">
                <span className="text-xs font-black text-amber-600 dark:text-sky-400 mb-1">
                  {b.value}
                </span>
                <div
                  className="w-full max-w-[42px] rounded-t-xl bg-gradient-to-t from-amber-500 to-amber-400 dark:from-sky-500 dark:to-indigo-400 transition-all"
                  style={{ height: `${pct}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-around pt-1.5">
          {bars.map((b, idx) => (
            <span key={idx} className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
              {t(b.label)}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-2 select-none">
      <svg
        viewBox="0 0 280 160"
        className="w-full max-w-[290px] h-auto text-slate-800 dark:text-slate-100 bg-white/80 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800"
      >
        {/* Subtle Background Grid */}
        <defs>
          <pattern id="geoGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.15"
            />
          </pattern>
        </defs>
        <rect width="280" height="160" fill="url(#geoGrid)" />

        {shape === "rectangle" && (
          <>
            <rect
              x="60"
              y="35"
              width="160"
              height="90"
              className="fill-sky-500/20 stroke-sky-600 dark:stroke-sky-400"
              strokeWidth="3"
            />
            {/* Right angle marker */}
            <polyline
              points="60,113 72,113 72,125"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <text x="140" y="26" textAnchor="middle" className="fill-current text-sm font-black">
              {width} {unit}
            </text>
            <text x="230" y="85" textAnchor="start" className="fill-current text-sm font-black">
              {height} {unit}
            </text>
          </>
        )}

        {shape === "triangle" && (
          <>
            <polygon
              points="50,130 230,130 130,30"
              className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400"
              strokeWidth="3"
            />
            <line
              x1="130"
              y1="30"
              x2="130"
              y2="130"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <polyline
              points="130,120 140,120 140,130"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <text x="140" y="148" textAnchor="middle" className="fill-current text-sm font-black">
              {base} {unit}
            </text>
            <text
              x="138"
              y="85"
              textAnchor="start"
              className="fill-amber-600 dark:fill-amber-400 text-xs font-black"
            >
              h = {height} {unit}
            </text>
          </>
        )}

        {shape === "circle" && (
          <>
            <circle
              cx="140"
              cy="80"
              r="55"
              className="fill-violet-500/20 stroke-violet-600 dark:stroke-violet-400"
              strokeWidth="3"
            />
            <circle cx="140" cy="80" r="3.5" fill="currentColor" />
            <line
              x1="140"
              y1="80"
              x2="195"
              y2="80"
              className="stroke-amber-500"
              strokeWidth="3"
            />
            <text
              x="167"
              y="72"
              textAnchor="middle"
              className="fill-amber-600 dark:fill-amber-400 text-xs font-black"
            >
              r = {radius} {unit}
            </text>
          </>
        )}

        {shape === "angle" && (
          <>
            <line
              x1="60"
              y1="125"
              x2="220"
              y2="125"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="60"
              y1="125"
              x2={60 + 130 * Math.cos((angle * Math.PI) / 180)}
              y2={125 - 130 * Math.sin((angle * Math.PI) / 180)}
              className="stroke-amber-500 dark:stroke-sky-400"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 105 125 A 45 45 0 0 0 88 90"
              fill="none"
              className="stroke-rose-500"
              strokeWidth="2.5"
            />
            <text x="122" y="108" className="fill-rose-600 dark:fill-rose-400 text-sm font-black">
              {label || `${angle}°`}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
