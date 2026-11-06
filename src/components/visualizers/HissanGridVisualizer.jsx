// /src/components/visualizers/HissanGridVisualizer.jsx
import React, { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Authentic Japanese Vertical Calculation Grid (Hissan / 筆算)
 * Supports:
 * - Vertical Addition / Subtraction / Multiplication with interactive Carry/Borrowメモ boxes (くり上がり・くり下がり)
 * - Long Division bracket (わり算の筆算)
 */
export default function HissanGridVisualizer({
  topNumber = 248,
  bottomNumber = 175,
  operator = "+",
  mode = "vertical" // "vertical" | "division"
}) {
  const { t } = useLanguage();
  const [carries, setCarries] = useState({});
  const [slashedCols, setSlashedCols] = useState({});

  useEffect(() => {
    setCarries({});
    setSlashedCols({});
  }, [topNumber, bottomNumber, operator]);

  if (mode === "division" || operator === "÷") {
    const dividendStr = String(topNumber);
    const divisorStr = String(bottomNumber);
    return (
      <div className="flex flex-col items-center py-2 select-none">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 shadow-inner">
          <svg
            viewBox="0 0 240 120"
            className="w-60 h-auto text-slate-800 dark:text-slate-100 font-mono"
          >
            {/* Quotient placeholder on top */}
            <text
              x="135"
              y="26"
              textAnchor="middle"
              className="fill-amber-600 dark:fill-sky-400 text-lg font-black"
            >
              ?
            </text>
            {/* Horizontal top bar of Japanese division bracket */}
            <line
              x1="88"
              y1="36"
              x2="195"
              y2="36"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Curved left parenthesis of Japanese division bracket */}
            <path
              d="M 88 36 Q 98 58 84 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Divisor on left */}
            <text x="68" y="66" textAnchor="end" className="fill-current text-2xl font-black">
              {divisorStr}
            </text>
            {/* Dividend inside */}
            <text
              x="105"
              y="66"
              textAnchor="start"
              letterSpacing="8"
              className="fill-current text-2xl font-black"
            >
              {dividendStr}
            </text>
          </svg>
        </div>
        <span className="mt-1.5 text-xs font-extrabold text-slate-500 dark:text-slate-400">
          {t({
            en: "Use the Scratchpad pen to work through the division steps!",
            ja: "メモペンを使って「たてる・かける・ひく・おろす」の筆算をしよう！"
          })}
        </span>
      </div>
    );
  }

  const topStr = String(topNumber);
  const botStr = String(bottomNumber);
  const cols = Math.max(topStr.length, botStr.length) + 1;
  const topDigits = topStr.padStart(cols, " ").split("");
  const botDigits = botStr.padStart(cols, " ").split("");

  const cycleCarry = (colIdx) => {
    setCarries((prev) => {
      const current = prev[colIdx] || 0;
      const next = (current + 1) % 10;
      return { ...prev, [colIdx]: next };
    });
  };

  const toggleSlash = (colIdx) => {
    setSlashedCols((prev) => ({ ...prev, [colIdx]: !prev[colIdx] }));
  };

  return (
    <div className="flex flex-col items-center py-2 select-none">
      <div className="inline-block p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 shadow-inner">
        {/* Carry / Borrow Helper Row */}
        <div
          className="grid gap-1.5 mb-1"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(38px, 46px))` }}
        >
          {Array.from({ length: cols }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => cycleCarry(idx)}
              title={t({ en: "Tap to toggle carry/borrow memo", ja: "タップしてくり上がり・くり下がりメモ" })}
              className={`h-7 rounded-lg border border-dashed text-xs font-mono font-black flex items-center justify-center transition-colors ${
                carries[idx]
                  ? "border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300"
                  : "border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-600 hover:border-amber-400"
              }`}
            >
              {carries[idx] ? carries[idx] : "·"}
            </button>
          ))}
        </div>

        {/* Top Operand Row (Tap to slash for borrowing) */}
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(38px, 46px))` }}
        >
          {topDigits.map((d, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => d !== " " && toggleSlash(idx)}
              className="relative h-11 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 font-mono font-black text-2xl text-slate-800 dark:text-slate-100 flex items-center justify-center"
            >
              <span>{d}</span>
              {slashedCols[idx] && (
                <span className="absolute w-8 h-0.5 bg-rose-500 -rotate-45 rounded-full pointer-events-none" />
              )}
            </button>
          ))}
        </div>

        {/* Bottom Operand Row with Operator */}
        <div
          className="grid gap-1.5 mt-1.5 pb-2 border-b-4 border-slate-800 dark:border-slate-200"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(38px, 46px))` }}
        >
          {botDigits.map((d, idx) => (
            <div
              key={idx}
              className="h-11 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 font-mono font-black text-2xl text-slate-800 dark:text-slate-100 flex items-center justify-center"
            >
              {idx === 0 && d === " " ? (
                <span className="text-amber-600 dark:text-sky-400">{operator}</span>
              ) : (
                d
              )}
            </div>
          ))}
        </div>

        {/* Answer Placeholder Row */}
        <div className="mt-2 h-10 rounded-xl bg-amber-50/70 dark:bg-sky-950/40 border border-amber-300 dark:border-sky-800 flex items-center justify-center font-mono font-black text-lg text-amber-600 dark:text-sky-400">
          {t({ en: "Calculate from Right (Ones) to Left!", ja: "一の位（右）から順番に計算しよう！" })}
        </div>
      </div>
      <span className="mt-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
        {t({
          en: "Tip: Tap top boxes for carry numbers, or tap a digit to cross it out for borrowing!",
          ja: "ヒント：上の小さいわくをタップすると「くり上がり」メモ、数字をタップすると「くり下がり」斜線が引けます"
        })}
      </span>
    </div>
  );
}
