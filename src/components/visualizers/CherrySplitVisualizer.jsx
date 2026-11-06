// /src/components/visualizers/CherrySplitVisualizer.jsx
import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Interactive Node Tree for Grade 1 Sakuranbo Keisan (さくらんぼ計算 / 10-Bonds)
 * Also supports ten-frame dot tray visualization.
 */
export default function CherrySplitVisualizer({
  a = 8,
  b = 6,
  operation = "+",
  mode = "cherry" // "cherry" | "ten_frame"
}) {
  const { t } = useLanguage();
  const [showSplit, setShowSplit] = useState(true);

  if (mode === "ten_frame") {
    const countA = Math.min(20, Math.max(0, Number(a) || 0));
    const countB = Math.min(20, Math.max(0, Number(b) || 0));
    return (
      <div className="flex flex-col items-center gap-3 py-2">
        <div className="flex flex-wrap justify-center gap-4">
          {/* Frame 1 */}
          <div className="grid grid-cols-5 gap-1.5 p-2.5 rounded-2xl bg-amber-50 dark:bg-slate-800 border-2 border-amber-300 dark:border-slate-600">
            {Array.from({ length: 10 }).map((_, i) => {
              const filledByA = i < countA;
              const filledByB = !filledByA && operation === "+" && i < countA + countB;
              return (
                <div
                  key={i}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    filledByA
                      ? "bg-rose-500 border-rose-600 text-white shadow-sm"
                      : filledByB
                      ? "bg-sky-500 border-sky-600 text-white shadow-sm"
                      : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                  }`}
                >
                  {(filledByA || filledByB) && <span className="w-2.5 h-2.5 rounded-full bg-white/80" />}
                </div>
              );
            })}
          </div>

          {/* Frame 2 if sum > 10 */}
          {countA + countB > 10 && operation === "+" && (
            <div className="grid grid-cols-5 gap-1.5 p-2.5 rounded-2xl bg-amber-50 dark:bg-slate-800 border-2 border-amber-300 dark:border-slate-600">
              {Array.from({ length: 10 }).map((_, i) => {
                const idx = i + 10;
                const filledByB = idx < countA + countB;
                return (
                  <div
                    key={i}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center ${
                      filledByB
                        ? "bg-sky-500 border-sky-600 text-white shadow-sm"
                        : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                    }`}
                  >
                    {filledByB && <span className="w-2.5 h-2.5 rounded-full bg-white/80" />}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
          {t({
            en: "10-Frame Tray: Fill up 10 first to see the answer fast!",
            ja: "10のまとまりをつくって数えよう！"
          })}
        </div>
      </div>
    );
  }

  // Sakuranbo Keisan (Cherry Split) for e.g. 8 + 6 or 13 - 8
  const isAddition = operation === "+";
  const split1 = isAddition ? Math.max(0, 10 - a) : 10;
  const split2 = isAddition ? Math.max(0, b - split1) : Math.max(0, a - 10);

  return (
    <div className="flex flex-col items-center py-2 select-none">
      <svg
        viewBox="0 0 280 155"
        className="w-full max-w-[280px] h-auto text-slate-800 dark:text-slate-100"
      >
        {/* Bridge to make 10 */}
        <rect
          x="22"
          y="14"
          width="115"
          height="46"
          rx="12"
          className="fill-amber-100/70 dark:fill-amber-900/30 stroke-amber-400 dark:stroke-amber-500"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <text
          x="80"
          y="11"
          textAnchor="middle"
          className="fill-amber-600 dark:fill-amber-400 text-[10px] font-black"
        >
          {t({ en: "Make 10!", ja: "10をつくる！" })}
        </text>

        {/* Main Equation */}
        <text x="48" y="45" textAnchor="middle" className="fill-current text-2xl font-black">
          {a}
        </text>
        <text x="95" y="45" textAnchor="middle" className="fill-current text-xl font-black">
          {operation}
        </text>
        <text x="145" y="45" textAnchor="middle" className="fill-current text-2xl font-black">
          {b}
        </text>
        <text x="195" y="45" textAnchor="middle" className="fill-current text-xl font-black">
          =
        </text>
        <text
          x="235"
          y="45"
          textAnchor="middle"
          className="fill-amber-600 dark:fill-sky-400 text-2xl font-black"
        >
          ?
        </text>

        {/* Cherry Stems */}
        {isAddition ? (
          <>
            <line
              x1="145"
              y1="56"
              x2="115"
              y2="98"
              className="stroke-rose-500 dark:stroke-rose-400"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="145"
              y1="56"
              x2="175"
              y2="98"
              className="stroke-rose-500 dark:stroke-rose-400"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Cherry Left Circle */}
            <circle
              cx="112"
              cy="115"
              r="20"
              onClick={() => setShowSplit(!showSplit)}
              className="fill-rose-100 dark:fill-rose-950 stroke-rose-500 dark:stroke-rose-400 cursor-pointer"
              strokeWidth="3"
            />
            <text
              x="112"
              y="121"
              textAnchor="middle"
              className="fill-rose-700 dark:fill-rose-300 text-base font-black pointer-events-none"
            >
              {showSplit ? split1 : "?"}
            </text>

            {/* Cherry Right Circle */}
            <circle
              cx="178"
              cy="115"
              r="20"
              onClick={() => setShowSplit(!showSplit)}
              className="fill-rose-100 dark:fill-rose-950 stroke-rose-500 dark:stroke-rose-400 cursor-pointer"
              strokeWidth="3"
            />
            <text
              x="178"
              y="121"
              textAnchor="middle"
              className="fill-rose-700 dark:fill-rose-300 text-base font-black pointer-events-none"
            >
              {showSplit ? split2 : "?"}
            </text>
          </>
        ) : (
          <>
            <line
              x1="48"
              y1="56"
              x2="28"
              y2="98"
              className="stroke-rose-500 dark:stroke-rose-400"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="48"
              y1="56"
              x2="74"
              y2="98"
              className="stroke-rose-500 dark:stroke-rose-400"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="26"
              cy="115"
              r="20"
              onClick={() => setShowSplit(!showSplit)}
              className="fill-rose-100 dark:fill-rose-950 stroke-rose-500 dark:stroke-rose-400 cursor-pointer"
              strokeWidth="3"
            />
            <text
              x="26"
              y="121"
              textAnchor="middle"
              className="fill-rose-700 dark:fill-rose-300 text-base font-black pointer-events-none"
            >
              {showSplit ? split1 : "?"}
            </text>

            <circle
              cx="76"
              cy="115"
              r="20"
              onClick={() => setShowSplit(!showSplit)}
              className="fill-rose-100 dark:fill-rose-950 stroke-rose-500 dark:stroke-rose-400 cursor-pointer"
              strokeWidth="3"
            />
            <text
              x="76"
              y="121"
              textAnchor="middle"
              className="fill-rose-700 dark:fill-rose-300 text-base font-black pointer-events-none"
            >
              {showSplit ? split2 : "?"}
            </text>
          </>
        )}
      </svg>
      <button
        type="button"
        onClick={() => setShowSplit(!showSplit)}
        className="text-xs font-extrabold text-rose-600 dark:text-rose-400 underline"
      >
        {showSplit
          ? t({ en: "🍒 Hide Cherry Hint", ja: "🍒 さくらんぼの数字をかくす" })
          : t({ en: "🍒 Show Cherry Split Hint", ja: "🍒 さくらんぼのヒントを見る" })}
      </button>
    </div>
  );
}
