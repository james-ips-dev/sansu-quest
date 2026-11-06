// /src/components/dictionary/VisualGalleryG4ToG6.jsx
import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { FractionPieSVG } from "./VisualGalleryG1ToG3";
import DoubleNumberLineVisualizer from "../visualizers/DoubleNumberLineVisualizer";

/**
 * Renders rich multi-example visual galleries for every Grade 4, Grade 5, and Grade 6 module.
 */
export default function VisualGalleryG4ToG6({ moduleId }) {
  const { t } = useLanguage();

  switch (moduleId) {
    // =========================================================================
    // GRADE 4
    // =========================================================================
    case "G4_HUGE_NUMBERS_ROUNDING":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Shishagonyu Rounding Hill */}
          <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">
              {t({ en: "Shishagonyū Hill (0–4 Down, 5–9 Up)", ja: "四捨五入の坂道（0〜4は切り捨て、5〜9は切り上げ）" })}
            </span>
            <svg viewBox="0 0 220 95" className="w-48 h-auto text-slate-800 dark:text-slate-100 font-mono">
              <path d="M 15 80 Q 110 10 205 80" fill="none" stroke="currentColor" strokeWidth="3" />
              <text x="55" y="42" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-xs font-black">0 1 2 3 4 ↙</text>
              <text x="165" y="42" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-xs font-black">↗ 5 6 7 8 9</text>
              <text x="35" y="90" textAnchor="middle" className="fill-sky-600 text-[10px] font-black">→ 0 (切り捨て)</text>
              <text x="185" y="90" textAnchor="middle" className="fill-rose-600 text-[10px] font-black">→ +1 (切り上げ)</text>
            </svg>
          </div>
          {/* Number Line Example */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">
              {t({ en: "34,620 → Nearest 1,000 is 35,000", ja: "34,620 → 百の位が「6」なので 35,000" })}
            </span>
            <svg viewBox="0 0 240 80" className="w-52 h-auto text-slate-800 dark:text-slate-100 font-mono">
              <line x1="20" y1="45" x2="220" y2="45" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="30" cy="45" r="4" fill="currentColor" />
              <text x="35" y="68" textAnchor="middle" className="fill-current text-[10px] font-black">34,000</text>
              <circle cx="150" cy="45" r="5" className="fill-amber-500" />
              <text x="150" y="28" textAnchor="middle" className="fill-amber-600 text-[11px] font-black">34,620</text>
              <circle cx="210" cy="45" r="5" className="fill-emerald-500" />
              <text x="205" y="68" textAnchor="middle" className="fill-emerald-600 text-[10px] font-black">35,000</text>
            </svg>
          </div>
        </div>
      );

    case "G4_LONG_DIVISION_2DIGIT":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">
              {t({ en: "Stepped Long Division: 87 ÷ 21 = 4 R 3", ja: "2けたでわる筆算： 87 ÷ 21 ＝ 4 あまり 3" })}
            </span>
            <svg viewBox="0 0 200 120" className="w-44 h-auto font-mono text-slate-800 dark:text-slate-100">
              <text x="128" y="22" textAnchor="middle" className="fill-amber-600 dark:fill-sky-400 text-lg font-black">4</text>
              <line x1="75" y1="30" x2="155" y2="30" stroke="currentColor" strokeWidth="2.5" />
              <path d="M 75 30 Q 83 45 72 62" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <text x="64" y="54" textAnchor="end" className="fill-current text-lg font-black">21</text>
              <text x="95" y="54" textAnchor="middle" className="fill-current text-lg font-black">8</text>
              <text x="128" y="54" textAnchor="middle" className="fill-current text-lg font-black">7</text>
              <text x="95" y="80" textAnchor="middle" className="fill-rose-500 text-lg font-black">8</text>
              <text x="128" y="80" textAnchor="middle" className="fill-rose-500 text-lg font-black">4</text>
              <line x1="80" y1="88" x2="145" y2="88" stroke="currentColor" strokeWidth="2" />
              <text x="128" y="110" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-lg font-black">3</text>
            </svg>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 space-y-1 text-xs font-black">
            <div className="text-amber-700 dark:text-amber-300">① たてる (Estimate): 87 ÷ 21 → 4</div>
            <div className="text-rose-600 dark:text-rose-400">② かける (Multiply): 21 × 4 = 84</div>
            <div className="text-emerald-600 dark:text-emerald-400">③ ひく (Subtract): 87 − 84 = 3</div>
            <div className="text-sky-600 dark:text-sky-400">④ あまり確認: 3 &lt; 21 ✓</div>
          </div>
        </div>
      );

    case "G4_ORDER_OF_OPERATIONS":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Step Tree */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">
              {t({ en: "Multiply Before Subtracting: 20 − 3 × 5 = 5", ja: "かけ算が先： 20 − 3 × 5 ＝ 5" })}
            </span>
            <svg viewBox="0 0 240 100" className="w-48 h-auto font-mono text-slate-800 dark:text-slate-100">
              <text x="45" y="25" textAnchor="middle" className="fill-current text-base font-black">20 −</text>
              <text x="135" y="25" textAnchor="middle" className="fill-rose-500 text-base font-black">3 × 5</text>
              <polyline points="105,32 105,46 165,46 165,32" fill="none" className="stroke-rose-500" strokeWidth="2" />
              <text x="135" y="64" textAnchor="middle" className="fill-rose-500 text-sm font-black">① 15</text>
              <text x="95" y="90" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-sm font-black">② 20 − 15 = 5</text>
            </svg>
          </div>
          {/* Distributive Law Dot Grid */}
          <div className="p-3 rounded-2xl bg-amber-50/50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">
              {t({ en: "Parentheses First: (4 + 2) × 3 = 6 × 3 = 18", ja: "かっこが先： (4 + 2) × 3 ＝ 6 × 3 ＝ 18" })}
            </span>
            <div className="space-y-1 p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              {Array.from({ length: 3 }).map((_, r) => (
                <div key={r} className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {Array.from({ length: 4 }).map((__, c) => (
                      <span key={c} className="w-3.5 h-3.5 rounded-full bg-rose-500" />
                    ))}
                  </div>
                  <span className="text-[10px] font-black">+</span>
                  <div className="flex gap-1">
                    {Array.from({ length: 2 }).map((__, c) => (
                      <span key={c} className="w-3.5 h-3.5 rounded-full bg-sky-500" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "G4_DECIMALS_MIXED_FRACTIONS":
      return (
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-full">
          <div className="text-xs font-black text-center mb-2">
            {t({
              en: "Mixed Number (帯分数) 1 and 3/4 = Improper Fraction (仮分数) 7/4",
              ja: "帯分数「1と3/4」＝ 1（4/4）＋ 3/4 ＝ 仮分数「7/4」"
            })}
          </div>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <FractionPieSVG num={4} den={4} color="#f59e0b" label="1 (4/4)" />
            <span className="text-xl font-black">+</span>
            <FractionPieSVG num={3} den={4} color="#f59e0b" label="3/4" />
            <span className="text-xl font-black">=</span>
            <div className="px-3 py-2 rounded-2xl bg-emerald-100 dark:bg-emerald-950 border-2 border-emerald-500 font-mono font-black text-base text-emerald-800 dark:text-emerald-200">
              (1 × 4 + 3) / 4 = 7/4
            </div>
          </div>
        </div>
      );

    case "G4_ANGLES_QUADS_CUBE_NETS":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {/* Straight Line Angle 180 */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Straight Line = 180° (180° − 65° = 115°)", ja: "一直線の角＝180°（180° − 65° ＝ 115°）" })}</span>
            <svg viewBox="0 0 200 85" className="w-44 h-auto text-slate-800 dark:text-slate-100">
              <line x1="20" y1="70" x2="180" y2="70" stroke="currentColor" strokeWidth="3" />
              <line x1="100" y1="70" x2="145" y2="15" className="stroke-rose-500" strokeWidth="3" />
              <path d="M 128 70 A 28 28 0 0 0 118 48" fill="none" className="stroke-rose-500" strokeWidth="2" />
              <path d="M 115 44 A 30 30 0 0 0 70 70" fill="none" className="stroke-sky-500" strokeWidth="2" />
              <text x="142" y="60" className="fill-rose-600 text-xs font-black">65°</text>
              <text x="62" y="48" className="fill-sky-600 text-xs font-black">115°</text>
            </svg>
          </div>
          {/* 3D Cube Net (Tenkaizu) */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "3D Cube Net (展開図 — 6 Squares)", ja: "立方体の展開図（6つの正方形）" })}</span>
            <svg viewBox="0 0 180 95" className="w-40 h-auto">
              {[
                { x: 45, y: 32, c: "fill-amber-400/30" },
                { x: 70, y: 32, c: "fill-sky-400/40" },
                { x: 95, y: 32, c: "fill-amber-400/30" },
                { x: 120, y: 32, c: "fill-sky-400/40" },
                { x: 70, y: 7, c: "fill-emerald-400/40" },
                { x: 70, y: 57, c: "fill-emerald-400/40" }
              ].map((sq, i) => (
                <rect key={i} x={sq.x} y={sq.y} width="25" height="25" className={`${sq.c} stroke-slate-700 dark:stroke-slate-200`} strokeWidth="2" />
              ))}
            </svg>
          </div>
        </div>
      );

    case "G4_AREA_UNITS":
      return (
        <div className="p-3 rounded-2xl bg-sky-50/50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 w-full flex flex-col items-center space-y-2">
          <div className="text-xs font-black text-center">
            {t({
              en: "Area Grid: 4 cm × 6 cm = 24 Unit Squares (24 cm²)",
              ja: "面積のマス目図：たて4cm × よこ6cm ＝ 1cm²が 24こ分（24cm²）"
            })}
          </div>
          <div className="grid grid-cols-6 gap-1 p-2 bg-white dark:bg-slate-900 rounded-xl border-2 border-sky-500">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded bg-sky-500/20 border border-sky-500 flex items-center justify-center text-[9px] font-mono font-bold text-sky-800 dark:text-sky-200"
              >
                {i + 1}
              </div>
            ))}
          </div>
          <div className="text-xs font-mono font-black">
            1 m² = 10,000 cm²  |  1 a = 100 m²  |  1 ha = 10,000 m²
          </div>
        </div>
      );

    case "G4_LINE_GRAPHS_2X2_TABLES":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* True SVG Line Graph */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Line Graph (折れ線グラフ)", ja: "折れ線グラフ（気温の変化）" })}</span>
            <svg viewBox="0 0 220 95" className="w-48 h-auto text-slate-800 dark:text-slate-100">
              <line x1="30" y1="15" x2="30" y2="75" stroke="currentColor" strokeWidth="2" />
              <line x1="30" y1="75" x2="200" y2="75" stroke="currentColor" strokeWidth="2" />
              <polyline points="45,65 95,45 145,22 185,35" fill="none" className="stroke-amber-500" strokeWidth="3" />
              {[
                { x: 45, y: 65, v: "14°" },
                { x: 95, y: 45, v: "18°" },
                { x: 145, y: 22, v: "23°" },
                { x: 185, y: 35, v: "20°" }
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="4" className="fill-rose-500" />
                  <text x={pt.x} y={pt.y - 7} textAnchor="middle" className="fill-current text-[9px] font-black">{pt.v}</text>
                </g>
              ))}
            </svg>
          </div>
          {/* 2x2 Contingency Table */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-black text-center mb-1">{t({ en: "2×2 Table (二次元表)", ja: "二次元表（たて・よこの合計）" })}</div>
            <table className="w-full text-[11px] font-mono font-black text-center border-collapse">
              <thead>
                <tr className="bg-slate-200 dark:bg-slate-700">
                  <th className="border border-slate-300 dark:border-slate-600 p-1"></th>
                  <th className="border border-slate-300 dark:border-slate-600 p-1">Dog🐕</th>
                  <th className="border border-slate-300 dark:border-slate-600 p-1">No Dog</th>
                  <th className="border border-slate-300 dark:border-slate-600 p-1">計</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-300 dark:border-slate-600 p-1">Cat🐈</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1 text-emerald-600">5</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1">7</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1">12</td>
                </tr>
                <tr>
                  <td className="border border-slate-300 dark:border-slate-600 p-1">No Cat</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1">9</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1">4</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1">13</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      );

    // =========================================================================
    // GRADE 5
    // =========================================================================
    case "G5_NUMBER_THEORY_GCD_LCM":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Even vs Odd Circles */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center space-y-2">
            <span className="text-xs font-black">{t({ en: "Even (6 = 3 pairs) vs Odd (7 = 3 pairs + 1)", ja: "偶数（2こずつペアになる）と奇数（1こあまる）" })}</span>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="grid grid-cols-3 gap-1 p-1.5 bg-emerald-50 dark:bg-slate-900 rounded-lg border border-emerald-400">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span key={i} className="w-4 h-4 rounded-full bg-emerald-500 block" />
                  ))}
                </div>
                <span className="text-[10px] font-black mt-1">6 = Even (偶数)</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 p-1.5 bg-rose-50 dark:bg-slate-900 rounded-lg border border-rose-400">
                  <div className="grid grid-cols-3 gap-1">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <span key={i} className="w-4 h-4 rounded-full bg-sky-500 block" />
                    ))}
                  </div>
                  <span className="w-4 h-4 rounded-full bg-rose-500 block" />
                </div>
                <span className="text-[10px] font-black mt-1">7 = Odd (奇数)</span>
              </div>
            </div>
          </div>

          {/* Sudare-zan Ladder */}
          <div className="p-3 rounded-2xl bg-amber-50/50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Sudare-zan for 12 & 18", ja: "すだれ算（12と18の最大公約数・最小公倍数）" })}</span>
            <svg viewBox="0 0 260 95" className="w-52 h-auto font-mono text-slate-800 dark:text-slate-100">
              <text x="35" y="26" textAnchor="end" className="fill-rose-500 text-sm font-black">2</text>
              <path d="M 42 10 L 42 32 L 145 32" fill="none" stroke="currentColor" strokeWidth="2" />
              <text x="72" y="26" textAnchor="middle" className="fill-current text-sm font-black">12</text>
              <text x="118" y="26" textAnchor="middle" className="fill-current text-sm font-black">18</text>

              <text x="35" y="54" textAnchor="end" className="fill-rose-500 text-sm font-black">3</text>
              <path d="M 42 36 L 42 60 L 145 60" fill="none" stroke="currentColor" strokeWidth="2" />
              <text x="72" y="54" textAnchor="middle" className="fill-current text-sm font-black">6</text>
              <text x="118" y="54" textAnchor="middle" className="fill-current text-sm font-black">9</text>

              <text x="72" y="82" textAnchor="middle" className="fill-sky-500 text-sm font-black">2</text>
              <text x="118" y="82" textAnchor="middle" className="fill-sky-500 text-sm font-black">3</text>

              <text x="155" y="40" className="fill-rose-600 text-[11px] font-black">GCD=2×3=6</text>
              <text x="155" y="72" className="fill-sky-600 text-[11px] font-black">LCM=6×2×3=36</text>
            </svg>
          </div>
        </div>
      );

    case "G5_DECIMAL_MULT_DIV":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-1 font-mono">
            <div className="text-xs font-sans font-black text-amber-600">{t({ en: "Decimal Multiplication: 2.4 × 1.5", ja: "小数のかけ算： 2.4 × 1.5 = 3.6" })}</div>
            <div className="text-sm font-black">2.4 (1 place) × 1.5 (1 place)</div>
            <div className="text-xs font-bold text-slate-500">24 × 15 = 360 → Shift 2 places left</div>
            <div className="text-base font-black text-emerald-600">3.60 → 3.6</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-1 font-mono">
            <div className="text-xs font-sans font-black text-sky-600">{t({ en: "Decimal Division: 7.2 ÷ 1.2", ja: "小数のわり算： 7.2 ÷ 1.2 = 6" })}</div>
            <div className="text-sm font-black">(7.2 × 10) ÷ (1.2 × 10)</div>
            <div className="text-base font-black text-emerald-600">= 72 ÷ 12 = 6</div>
          </div>
        </div>
      );

    case "G5_UNLIKE_FRACTIONS":
      return (
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-full">
          <div className="text-xs font-black text-center mb-2">
            {t({
              en: "Common Denominator (通分 / Tsūbun) Pie Charts: 1/2 + 1/3 = 3/6 + 2/6 = 5/6",
              ja: "通分（つうぶん）の円グラフ： 1/2（3/6）＋ 1/3（2/6）＝ 5/6"
            })}
          </div>
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
            <FractionPieSVG num={1} den={2} size={68} color="#f59e0b" label="1/2" />
            <span className="font-black text-xs text-slate-400">→</span>
            <FractionPieSVG num={3} den={6} size={74} color="#f59e0b" label="3/6" />
            <span className="text-lg font-black">+</span>
            <FractionPieSVG num={2} den={6} size={74} color="#38bdf8" label="2/6 (1/3)" />
            <span className="text-lg font-black">=</span>
            <FractionPieSVG num={5} den={6} size={78} color="#10b981" label="5/6" />
          </div>
        </div>
      );

    case "G5_POLYGON_AREA_CIRCLE":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full">
          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
            <span className="text-[11px] font-black">{t({ en: "Triangle = Half of Parallelogram", ja: "三角形 ＝ 底辺×高さ÷2" })}</span>
            <svg viewBox="0 0 120 75" className="w-28 h-16 mt-1">
              <polygon points="15,65 85,65 105,15 35,15" className="fill-slate-300/30 stroke-slate-400" strokeWidth="1.5" strokeDasharray="3 2" />
              <polygon points="15,65 85,65 35,15" className="fill-emerald-500/30 stroke-emerald-500" strokeWidth="2.5" />
            </svg>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
            <span className="text-[11px] font-black">{t({ en: "Trapezoid = (Top+Bot)×H÷2", ja: "台形 ＝ (上底＋下底)×高さ÷2" })}</span>
            <svg viewBox="0 0 120 75" className="w-28 h-16 mt-1">
              <polygon points="20,65 100,65 80,15 40,15" className="fill-amber-500/30 stroke-amber-500" strokeWidth="2.5" />
            </svg>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
            <span className="text-[11px] font-black">{t({ en: "Circumference = d × 3.14", ja: "円周 ＝ 直径 × 3.14" })}</span>
            <svg viewBox="0 0 120 75" className="w-28 h-16 mt-1">
              <circle cx="60" cy="38" r="24" className="fill-sky-500/25 stroke-sky-500" strokeWidth="3" />
              <line x1="36" y1="38" x2="84" y2="38" className="stroke-rose-500" strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      );

    case "G5_VOLUME_AND_UNIT_RATES":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "3D Volume = L × W × H (cm³)", ja: "直方体の体積 ＝ たて×よこ×高さ" })}</span>
            <svg viewBox="0 0 180 90" className="w-40 h-auto text-slate-800 dark:text-slate-100">
              <rect x="25" y="28" width="85" height="48" className="fill-sky-500/25 stroke-sky-500" strokeWidth="2.5" />
              <polyline points="25,28 55,10 140,10 140,58 110,76" fill="none" className="stroke-sky-500" strokeWidth="2.5" />
              <line x1="110" y1="28" x2="140" y2="10" className="stroke-sky-500" strokeWidth="2.5" />
              <text x="68" y="88" textAnchor="middle" className="fill-current text-[10px] font-black">5cm × 4cm × 3cm = 60cm³</text>
            </svg>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50/50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Per-1 Unit Rate: 30 kids ÷ 6 mats = 5 kids/mat", ja: "単位量あたり： 30人 ÷ 6枚 ＝ 1枚あたり 5人" })}</span>
            <div className="grid grid-cols-3 gap-1.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="px-2 py-1 rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-500 text-[10px] font-black">
                  5人
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "G5_RATIOS_PERCENTAGES_WARIAI":
      return (
        <div className="w-full">
          <DoubleNumberLineVisualizer
            topUnit={{ en: "Yen (¥)", ja: "円" }}
            bottomUnit={{ en: "Ratio (Wariai)", ja: "割合" }}
            baseValue={1500}
            comparedValue={300}
            ratioValue={0.2}
          />
        </div>
      );

    case "G5_AVERAGES_PIE_BAND_GRAPHS":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Pie Chart */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Pie Chart (円グラフ) & Band Graph (帯グラフ)", ja: "割合を表す円グラフと帯グラフ" })}</span>
            <div className="flex items-center gap-4">
              <FractionPieSVG num={2} den={4} size={72} color="#10b981" label="50% (半分)" />
              <div className="w-36 space-y-1">
                <div className="w-full h-7 rounded-lg overflow-hidden flex border border-slate-400 text-[10px] font-black text-white">
                  <div className="w-1/2 bg-emerald-500 flex items-center justify-center">50%</div>
                  <div className="w-3/10 bg-amber-500 flex items-center justify-center">30%</div>
                  <div className="w-1/5 bg-sky-500 flex items-center justify-center">20%</div>
                </div>
                <div className="text-[10px] font-bold text-center text-slate-500">0% ─── 50% ─── 100%</div>
              </div>
            </div>
          </div>
          {/* Leveling Average */}
          <div className="p-3 rounded-2xl bg-amber-50/50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 text-center space-y-1">
            <div className="text-xs font-black">{t({ en: "Average (平均): Leveling Unequal Bars", ja: "平均（へいきん）：高さを同じにならす" })}</div>
            <div className="font-mono font-black text-sm">(10 + 14 + 18) ÷ 3 = 42 ÷ 3 = 14</div>
          </div>
        </div>
      );

    // =========================================================================
    // GRADE 6
    // =========================================================================
    case "G6_FRACTION_MULT_DIV":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Area Grid for Fraction Multiplication 2/3 x 3/4 */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Area Grid: 2/3 × 3/4 = 6/12 = 1/2", ja: "分数のかけ算の図： 2/3 × 3/4 = 6/12 = 1/2" })}</span>
            <div className="grid grid-cols-4 gap-1 p-1.5 bg-white dark:bg-slate-900 rounded-xl border-2 border-slate-400">
              {Array.from({ length: 12 }).map((_, idx) => {
                const r = Math.floor(idx / 4);
                const c = idx % 4;
                const active = r < 2 && c < 3;
                return (
                  <div
                    key={idx}
                    className={`w-6 h-5 rounded ${
                      active ? "bg-emerald-500" : "bg-slate-100 dark:bg-slate-800"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Reciprocal Division Flip */}
          <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Division: Flip Divisor to Reciprocal (逆数)", ja: "分数のわり算：わる数を逆数（上下逆）にして×" })}</span>
            <div className="font-mono font-black text-base">
              2/3 <span className="text-rose-500">÷ 4/9</span> = 2/3 <span className="text-emerald-600">× 9/4</span> = 3/2
            </div>
          </div>
        </div>
      );

    case "G6_SYMMETRY_CIRCLE_PRISM_SCALE":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Line Symmetry (線対称) & Circle Area", ja: "線対称（折り目の軸）と 円の面積 (r×r×3.14)" })}</span>
            <svg viewBox="0 0 200 80" className="w-44 h-auto text-slate-800 dark:text-slate-100">
              <polygon points="55,10 15,68 95,68" className="fill-violet-500/25 stroke-violet-500" strokeWidth="2.5" />
              <line x1="55" y1="4" x2="55" y2="76" className="stroke-rose-500" strokeWidth="2" strokeDasharray="4 2" />
              <circle cx="150" cy="42" r="28" className="fill-amber-500/25 stroke-amber-500" strokeWidth="2.5" />
              <line x1="150" y1="42" x2="178" y2="42" className="stroke-rose-500" strokeWidth="2.5" />
              <text x="164" y="36" textAnchor="middle" className="fill-current text-[9px] font-black">r</text>
            </svg>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Prism / Cylinder Volume = Base Area × Height", ja: "角柱・円柱の体積 ＝ 底面積 × 高さ" })}</span>
            <svg viewBox="0 0 160 80" className="w-36 h-auto text-slate-800 dark:text-slate-100">
              <ellipse cx="80" cy="20" rx="34" ry="10" className="fill-sky-500/35 stroke-sky-500" strokeWidth="2.5" />
              <path d="M 46 20 L 46 60 A 34 10 0 0 0 114 60 L 114 20" className="fill-sky-500/15 stroke-sky-500" strokeWidth="2.5" />
              <text x="80" y="23" textAnchor="middle" className="fill-current text-[9px] font-black">底面積</text>
            </svg>
          </div>
        </div>
      );

    case "G6_ALGEBRA_PROPORTION_SPEED":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Mihaji Circle */}
          <div className="p-3 rounded-2xl bg-amber-50/50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Mihaji (み・は・じ) Speed-Distance-Time Wheel", ja: "速さの「み・は・じ」の輪" })}</span>
            <svg viewBox="0 0 180 105" className="w-36 h-auto text-slate-800 dark:text-slate-100">
              <circle cx="90" cy="52" r="44" className="fill-white dark:fill-slate-900 stroke-amber-500" strokeWidth="3.5" />
              <line x1="46" y1="52" x2="134" y2="52" stroke="currentColor" strokeWidth="2.5" />
              <line x1="90" y1="52" x2="90" y2="96" stroke="currentColor" strokeWidth="2.5" />
              <text x="90" y="36" textAnchor="middle" className="fill-rose-600 text-xs font-black">道のり (Dist)</text>
              <text x="66" y="75" textAnchor="middle" className="fill-sky-600 text-[11px] font-black">速さ</text>
              <text x="114" y="75" textAnchor="middle" className="fill-emerald-600 text-[11px] font-black">時間</text>
            </svg>
          </div>
          {/* Equivalent Ratio Bar */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-2">
            <div className="text-xs font-black">{t({ en: "Equivalent Ratios: 2 : 3 = 6 : 9 (×3)", ja: "等しい比： 2 : 3 ＝ 6 : 9 （両方を3倍）" })}</div>
            <div className="flex justify-center gap-1 font-mono text-xs font-black">
              <span className="px-3 py-1 rounded bg-sky-500 text-white">2 (6)</span>
              <span>:</span>
              <span className="px-4 py-1 rounded bg-amber-500 text-white">3 (9)</span>
            </div>
          </div>
        </div>
      );

    case "G6_STATS_AND_COMBINATORICS":
    default:
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Jushizu Tree Diagram */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Tree Diagram (樹形図 / Jushizu)", ja: "樹形図（じゅけいず）：落ちや重なりなく調べる" })}</span>
            <svg viewBox="0 0 220 95" className="w-44 h-auto font-mono text-slate-800 dark:text-slate-100">
              <circle cx="35" cy="48" r="13" className="fill-amber-100 dark:fill-amber-950 stroke-amber-500" strokeWidth="2" />
              <text x="35" y="52" textAnchor="middle" className="fill-current text-xs font-black">A</text>
              <line x1="48" y1="42" x2="98" y2="24" stroke="currentColor" strokeWidth="2" />
              <line x1="48" y1="54" x2="98" y2="72" stroke="currentColor" strokeWidth="2" />
              <circle cx="110" cy="22" r="12" className="fill-sky-100 dark:fill-sky-950 stroke-sky-500" strokeWidth="2" />
              <text x="110" y="26" textAnchor="middle" className="fill-current text-xs font-black">B</text>
              <circle cx="110" cy="74" r="12" className="fill-sky-100 dark:fill-sky-950 stroke-sky-500" strokeWidth="2" />
              <text x="110" y="78" textAnchor="middle" className="fill-current text-xs font-black">C</text>
              <line x1="122" y1="22" x2="165" y2="22" stroke="currentColor" strokeWidth="2" />
              <line x1="122" y1="74" x2="165" y2="74" stroke="currentColor" strokeWidth="2" />
              <circle cx="178" cy="22" r="12" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-500" strokeWidth="2" />
              <text x="178" y="26" textAnchor="middle" className="fill-current text-xs font-black">C</text>
              <circle cx="178" cy="74" r="12" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-500" strokeWidth="2" />
              <text x="178" y="78" textAnchor="middle" className="fill-current text-xs font-black">B</text>
            </svg>
          </div>
          {/* Histogram */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Histogram (ヒストグラム /柱状グラフ)", ja: "ヒストグラム（データのちらばり）" })}</span>
            <div className="flex items-end h-16 border-b-2 border-slate-400 px-3">
              <div className="w-7 h-6 bg-indigo-400 border border-white" />
              <div className="w-7 h-11 bg-indigo-500 border border-white" />
              <div className="w-7 h-16 bg-indigo-600 border border-white" />
              <div className="w-7 h-9 bg-indigo-500 border border-white" />
              <div className="w-7 h-4 bg-indigo-400 border border-white" />
            </div>
          </div>
        </div>
      );
  }
}
