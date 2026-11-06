// /src/components/dictionary/VisualGalleryG1ToG3.jsx
import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import AnalogClockVisualizer from "../visualizers/AnalogClockVisualizer";

/**
 * Reusable SVG Pie Chart for Fraction Visualizations
 */
export function FractionPieSVG({ num = 1, den = 4, size = 84, color = "#f59e0b", label = null }) {
  const r = 36;
  const cx = 45;
  const cy = 45;

  const slices = [];
  for (let i = 0; i < den; i++) {
    const startAngle = (i * 360) / den - 90;
    const endAngle = ((i + 1) * 360) / den - 90;
    const rad1 = (startAngle * Math.PI) / 180;
    const rad2 = (endAngle * Math.PI) / 180;
    const x1 = cx + r * Math.cos(rad1);
    const y1 = cy + r * Math.sin(rad1);
    const x2 = cx + r * Math.cos(rad2);
    const y2 = cy + r * Math.sin(rad2);
    const largeArc = 360 / den > 180 ? 1 : 0;

    const d =
      den === 1
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
        : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    slices.push(
      <path
        key={i}
        d={d}
        fill={i < num ? color : "transparent"}
        fillOpacity={i < num ? "0.85" : "0"}
        stroke="currentColor"
        strokeWidth="2"
      />
    );
  }

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 90 90"
        style={{ width: size, height: size }}
        className="text-slate-700 dark:text-slate-200"
      >
        <circle cx={cx} cy={cy} r={r} className="fill-slate-100 dark:fill-slate-800" />
        {slices}
      </svg>
      <span className="text-xs font-mono font-black text-slate-800 dark:text-slate-100 mt-0.5">
        {label || `${num}/${den}`}
      </span>
    </div>
  );
}

/**
 * Renders rich multi-example visual galleries for every Grade 1, Grade 2, and Grade 3 module.
 */
export default function VisualGalleryG1ToG3({ moduleId }) {
  const { t } = useLanguage();

  switch (moduleId) {
    // =========================================================================
    // GRADE 1
    // =========================================================================
    case "G1_NUMBERS_10_BONDS":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {/* Example 1: 7 + 3 = 10 Ten-Frame Circles */}
          <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-slate-800/80 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <div className="text-xs font-black text-amber-700 dark:text-amber-300 mb-2">
              {t({ en: "Example 1: 7 Red + 3 Blue = 10", ja: "れい1：あか7こ ＋ あお3こ ＝ 10" })}
            </div>
            <div className="grid grid-cols-5 gap-1.5 p-2 bg-white dark:bg-slate-900 rounded-xl border-2 border-slate-300 dark:border-slate-600">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-black shadow-sm ${
                    i < 7 ? "bg-rose-500" : "bg-sky-500"
                  }`}
                >
                  {i < 7 ? i + 1 : i - 6}
                </div>
              ))}
            </div>
            <div className="mt-2 font-mono font-black text-sm">
              <span className="text-rose-500">7</span> + <span className="text-sky-500">3</span> = 10
            </div>
          </div>

          {/* Example 2: 6 + 4 = 10 Ten-Frame Circles */}
          <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-slate-800/80 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <div className="text-xs font-black text-amber-700 dark:text-amber-300 mb-2">
              {t({ en: "Example 2: 6 Red + 4 Blue = 10", ja: "れい2：あか6こ ＋ あお4こ ＝ 10" })}
            </div>
            <div className="grid grid-cols-5 gap-1.5 p-2 bg-white dark:bg-slate-900 rounded-xl border-2 border-slate-300 dark:border-slate-600">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-black shadow-sm ${
                    i < 6 ? "bg-rose-500" : "bg-sky-500"
                  }`}
                >
                  {i < 6 ? i + 1 : i - 5}
                </div>
              ))}
            </div>
            <div className="mt-2 font-mono font-black text-sm">
              <span className="text-rose-500">6</span> + <span className="text-sky-500">4</span> = 10
            </div>
          </div>
        </div>
      );

    case "G1_SINGLE_DIGIT_ADD_SUB":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {/* Addition: 5 Red Circles + 3 Blue Circles = 8 Circles */}
          <div className="p-3 rounded-2xl bg-rose-50/60 dark:bg-slate-800/80 border border-rose-200 dark:border-slate-700 flex flex-col items-center">
            <div className="text-xs font-black text-rose-700 dark:text-rose-300 mb-2">
              {t({
                en: "Addition: 5 Red Circles + 3 Blue Circles = 8 Circles",
                ja: "たし算：あか5こ ＋ あお3こ ＝ ぜんぶで8こ"
              })}
            </div>
            <div className="flex items-center gap-2 flex-wrap justify-center py-2">
              <div className="flex gap-1 p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-rose-300">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="w-6 h-6 rounded-full bg-rose-500 text-white text-[11px] font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                ))}
              </div>
              <span className="font-black text-lg">+</span>
              <div className="flex gap-1 p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-sky-300">
                {Array.from({ length: 3 }).map((_, i) => (
                  <span key={i} className="w-6 h-6 rounded-full bg-sky-500 text-white text-[11px] font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                ))}
              </div>
            </div>
            <div className="font-mono font-black text-base mt-1">
              <span className="text-rose-500">5</span> + <span className="text-sky-500">3</span> ={" "}
              <span className="text-emerald-600 dark:text-emerald-400">8</span>
            </div>
          </div>

          {/* Subtraction: 8 Circles - 3 Taken Away = 5 Left */}
          <div className="p-3 rounded-2xl bg-sky-50/60 dark:bg-slate-800/80 border border-sky-200 dark:border-slate-700 flex flex-col items-center">
            <div className="text-xs font-black text-sky-700 dark:text-sky-300 mb-2">
              {t({
                en: "Subtraction: 8 Circles − 3 Crossed Out = 5 Left",
                ja: "ひき算：8こから 3ことると のこりは5こ"
              })}
            </div>
            <div className="flex gap-1 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 my-1">
              {Array.from({ length: 8 }).map((_, i) => {
                const isRemoved = i >= 5;
                return (
                  <span
                    key={i}
                    className={`relative w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center ${
                      isRemoved
                        ? "bg-slate-200 dark:bg-slate-700 text-slate-400 border border-dashed border-rose-400"
                        : "bg-emerald-500 text-white"
                    }`}
                  >
                    {i + 1}
                    {isRemoved && (
                      <span className="absolute w-6 h-0.5 bg-rose-500 -rotate-45" />
                    )}
                  </span>
                );
              })}
            </div>
            <div className="font-mono font-black text-base mt-1">
              8 − <span className="text-rose-500">3</span> ={" "}
              <span className="text-emerald-600 dark:text-emerald-400">5</span>
            </div>
          </div>
        </div>
      );

    case "G1_CHERRY_CALC":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Sakuranbo Node Tree SVG */}
          <div className="p-3 rounded-2xl bg-rose-50/60 dark:bg-slate-800/80 border border-rose-200 dark:border-slate-700 flex flex-col items-center">
            <div className="text-xs font-black text-rose-700 dark:text-rose-300 mb-1">
              {t({ en: "Sakuranbo Cherry Split: 8 + 6 = 14", ja: "さくらんぼ計算の図：8 + 6 = 14" })}
            </div>
            <svg viewBox="0 0 240 125" className="w-52 h-auto text-slate-800 dark:text-slate-100">
              <rect x="20" y="10" width="98" height="38" rx="10" className="fill-amber-100 dark:fill-amber-950/60 stroke-amber-500" strokeWidth="2" strokeDasharray="4 2" />
              <text x="42" y="36" textAnchor="middle" className="fill-current text-xl font-black">8</text>
              <text x="78" y="36" textAnchor="middle" className="fill-current text-lg font-black">+</text>
              <text x="130" y="36" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-xl font-black">6</text>
              <text x="185" y="36" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xl font-black">= 14</text>
              <line x1="125" y1="44" x2="100" y2="80" className="stroke-rose-500" strokeWidth="2.5" />
              <line x1="135" y1="44" x2="160" y2="80" className="stroke-rose-500" strokeWidth="2.5" />
              <circle cx="96" cy="96" r="16" className="fill-amber-100 dark:fill-amber-950 stroke-amber-500" strokeWidth="2.5" />
              <text x="96" y="101" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-sm font-black">2</text>
              <circle cx="164" cy="96" r="16" className="fill-sky-100 dark:fill-sky-950 stroke-sky-500" strokeWidth="2.5" />
              <text x="164" y="101" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-sm font-black">4</text>
            </svg>
          </div>

          {/* 10-Frame Circle Visual showing 8 + 2 = 10 and 4 more = 14 */}
          <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-slate-800/80 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <div className="text-xs font-black text-amber-700 dark:text-amber-300 mb-2">
              {t({ en: "10-Frame: (8 + 2) Makes 10, Plus 4 = 14", ja: "10のまとまり：(8 + 2)で10をつくり、あと4で14" })}
            </div>
            <div className="flex gap-2 items-center">
              <div className="grid grid-cols-5 gap-1 p-1.5 bg-white dark:bg-slate-900 rounded-xl border-2 border-amber-400">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-5 h-5 rounded-full ${
                      i < 8 ? "bg-rose-500" : "bg-amber-400"
                    }`}
                  />
                ))}
              </div>
              <span className="font-black">+</span>
              <div className="grid grid-cols-5 gap-1 p-1.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-700">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-5 h-5 rounded-full ${
                      i < 4 ? "bg-sky-500" : "bg-slate-100 dark:bg-slate-800"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="text-xs font-mono font-black mt-2">
              (8 + 2) + 4 = 10 + 4 = 14
            </div>
          </div>
        </div>
      );

    case "G1_THREE_NUM_ORDINALS":
      return (
        <div className="p-3 rounded-2xl bg-indigo-50/50 dark:bg-slate-800/80 border border-indigo-200 dark:border-slate-700 w-full flex flex-col items-center space-y-2">
          <div className="text-xs font-black text-indigo-700 dark:text-indigo-300">
            {t({
              en: "Queue Diagram: Mina is 5th from the front, and 3 kids are behind her (5 + 3 = 8)",
              ja: "ならび方の図：前から5番目（5人）＋ うしろに3人 ＝ ぜんぶで8人"
            })}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap justify-center py-1">
            <span className="text-[11px] font-black px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700">
              {t({ en: "Front 前 →", ja: "前 →" })}
            </span>
            {Array.from({ length: 8 }).map((_, i) => {
              const isMina = i === 4;
              const isFrontGroup = i <= 4;
              return (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs border-2 ${
                      isMina
                        ? "bg-amber-500 text-white border-amber-600 scale-110 shadow"
                        : isFrontGroup
                        ? "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-400"
                        : "bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border-sky-400"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className="text-[9px] font-bold mt-0.5">
                    {isMina ? "★5th" : isFrontGroup ? "前" : "後"}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="font-mono font-black text-sm">
            <span className="text-rose-600 dark:text-rose-400">5</span> +{" "}
            <span className="text-sky-600 dark:text-sky-400">3</span> = 8
          </div>
        </div>
      );

    case "G1_SHAPES_2D_3D":
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
          {[
            {
              title: { en: "Triangle (3 corners)", ja: "さんかく (かど3つ)" },
              svg: (
                <svg viewBox="0 0 80 70" className="w-16 h-14">
                  <polygon points="40,8 10,62 70,62" className="fill-rose-500/25 stroke-rose-500" strokeWidth="3" />
                  <circle cx="40" cy="8" r="3.5" className="fill-rose-600" />
                  <circle cx="10" cy="62" r="3.5" className="fill-rose-600" />
                  <circle cx="70" cy="62" r="3.5" className="fill-rose-600" />
                </svg>
              )
            },
            {
              title: { en: "Square (4 corners)", ja: "しかく (かど4つ)" },
              svg: (
                <svg viewBox="0 0 80 70" className="w-16 h-14">
                  <rect x="16" y="10" width="48" height="48" className="fill-sky-500/25 stroke-sky-500" strokeWidth="3" />
                </svg>
              )
            },
            {
              title: { en: "Cylinder Can (Rolls 1 way)", ja: "つつの形 (ころがる)" },
              svg: (
                <svg viewBox="0 0 80 70" className="w-16 h-14">
                  <ellipse cx="40" cy="16" rx="22" ry="8" className="fill-amber-400/40 stroke-amber-500" strokeWidth="2.5" />
                  <path d="M 18 16 L 18 52 A 22 8 0 0 0 62 52 L 62 16" className="fill-amber-400/20 stroke-amber-500" strokeWidth="2.5" />
                </svg>
              )
            },
            {
              title: { en: "Sphere Ball (Rolls all ways)", ja: "ボールの形 (球)" },
              svg: (
                <svg viewBox="0 0 80 70" className="w-16 h-14">
                  <circle cx="40" cy="35" r="24" className="fill-emerald-400/30 stroke-emerald-500" strokeWidth="2.5" />
                  <ellipse cx="40" cy="35" rx="24" ry="8" fill="none" className="stroke-emerald-500" strokeWidth="1.5" strokeDasharray="3 2" />
                </svg>
              )
            }
          ].map((item, idx) => (
            <div key={idx} className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
              {item.svg}
              <span className="text-[11px] font-black mt-1">{t(item.title)}</span>
            </div>
          ))}
        </div>
      );

    case "G1_CLOCK_READING":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
          {[
            { h: 3, m: 0, label: { en: "3:00 (Exact Hour)", ja: "3じ ちょうど" } },
            { h: 7, m: 30, label: { en: "7:30 (Half Past)", ja: "7じ 30ぷん (7じはん)" } },
            { h: 10, m: 15, label: { en: "10:15 (3 × 5 = 15 min)", ja: "10じ 15ふん" } }
          ].map((c, idx) => (
            <div key={idx} className="p-2 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
              <div className="scale-75 -my-5">
                <AnalogClockVisualizer hours={c.h} minutes={c.m} />
              </div>
              <span className="text-xs font-black text-amber-600 dark:text-sky-400">
                {t(c.label)}
              </span>
            </div>
          ))}
        </div>
      );

    case "G1_PICTURE_GRAPHS":
      return (
        <div className="p-3 rounded-2xl bg-amber-50/50 dark:bg-slate-800/80 border border-amber-200 dark:border-slate-700 w-full flex flex-col items-center">
          <div className="text-xs font-black mb-2">
            {t({ en: "Picture Graph (えグラフ): Apples (5) vs Oranges (3) → Difference = 2", ja: "えグラフ：りんご(5こ) と みかん(3こ) のちがいは 5 − 3 ＝ 2こ" })}
          </div>
          <div className="flex items-end gap-6 px-6 pt-2 pb-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700">
            {[
              { name: "🍎", count: 5 },
              { name: "🍊", count: 3 },
              { name: "🍌", count: 4 }
            ].map((col, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="flex flex-col-reverse gap-1 pb-1 border-b-2 border-slate-400">
                  {Array.from({ length: col.count }).map((_, i) => (
                    <span key={i} className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-slate-800 flex items-center justify-center text-base">
                      {col.name}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-black mt-1">{col.count}</span>
              </div>
            ))}
          </div>
        </div>
      );

    // =========================================================================
    // GRADE 2
    // =========================================================================
    case "G2_PLACE_VALUE_10000":
      return (
        <div className="w-full space-y-2">
          <div className="grid grid-cols-4 gap-2">
            {[
              { place: { en: "Thousands (千)", ja: "千の位 (1000)" }, count: 2, desc: "2000", color: "bg-amber-500" },
              { place: { en: "Hundreds (百)", ja: "百の位 (100)" }, count: 3, desc: "300", color: "bg-rose-500" },
              { place: { en: "Tens (十)", ja: "十の位 (10)" }, count: 4, desc: "40", color: "bg-sky-500" },
              { place: { en: "Ones (一)", ja: "一の位 (1)" }, count: 5, desc: "5", color: "bg-emerald-500" }
            ].map((col, idx) => (
              <div key={idx} className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
                <span className="text-[10px] font-black text-slate-500 dark:text-slate-400">{t(col.place)}</span>
                <div className="flex flex-wrap justify-center gap-1 my-2 min-h-[32px] items-center">
                  {Array.from({ length: col.count }).map((_, i) => (
                    <span key={i} className={`w-5 h-5 rounded ${col.color} text-white text-[9px] font-black flex items-center justify-center shadow-sm`}>
                      1
                    </span>
                  ))}
                </div>
                <span className="font-mono font-black text-base">{col.count} ({col.desc})</span>
              </div>
            ))}
          </div>
          <div className="text-center font-mono font-black text-sm text-indigo-600 dark:text-sky-400">
            2000 + 300 + 40 + 5 = 2,345
          </div>
        </div>
      );

    case "G2_HISSAN_ADD_SUB":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {/* Addition with Carry */}
          <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black text-amber-700 dark:text-amber-300 mb-1">
              {t({ en: "Addition with Carry (くり上がり): 58 + 36 = 94", ja: "くり上がりの筆算：58 + 36 = 94" })}
            </span>
            <svg viewBox="0 0 160 115" className="w-36 h-auto font-mono text-slate-800 dark:text-slate-100">
              <circle cx="75" cy="14" r="10" className="fill-rose-100 dark:fill-rose-950 stroke-rose-500" strokeWidth="1.5" />
              <text x="75" y="18" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-xs font-black">1</text>
              <text x="75" y="44" textAnchor="middle" className="fill-current text-xl font-black">5</text>
              <text x="115" y="44" textAnchor="middle" className="fill-current text-xl font-black">8</text>
              <text x="40" y="72" textAnchor="middle" className="fill-amber-600 text-xl font-black">+</text>
              <text x="75" y="72" textAnchor="middle" className="fill-current text-xl font-black">3</text>
              <text x="115" y="72" textAnchor="middle" className="fill-current text-xl font-black">6</text>
              <line x1="30" y1="80" x2="135" y2="80" stroke="currentColor" strokeWidth="2.5" />
              <text x="75" y="104" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xl font-black">9</text>
              <text x="115" y="104" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xl font-black">4</text>
            </svg>
          </div>

          {/* Subtraction with Borrow */}
          <div className="p-3 rounded-2xl bg-sky-50/60 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black text-sky-700 dark:text-sky-300 mb-1">
              {t({ en: "Subtraction with Borrow (くり下がり): 52 − 18 = 34", ja: "くり下がりの筆算：52 − 18 = 34" })}
            </span>
            <svg viewBox="0 0 160 115" className="w-36 h-auto font-mono text-slate-800 dark:text-slate-100">
              <text x="75" y="18" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-xs font-black">4</text>
              <text x="115" y="18" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-xs font-black">10</text>
              <text x="75" y="44" textAnchor="middle" className="fill-current text-xl font-black">5</text>
              <line x1="65" y1="48" x2="85" y2="28" className="stroke-rose-500" strokeWidth="2.5" />
              <text x="115" y="44" textAnchor="middle" className="fill-current text-xl font-black">2</text>
              <text x="40" y="72" textAnchor="middle" className="fill-sky-600 text-xl font-black">−</text>
              <text x="75" y="72" textAnchor="middle" className="fill-current text-xl font-black">1</text>
              <text x="115" y="72" textAnchor="middle" className="fill-current text-xl font-black">8</text>
              <line x1="30" y1="80" x2="135" y2="80" stroke="currentColor" strokeWidth="2.5" />
              <text x="75" y="104" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xl font-black">3</text>
              <text x="115" y="104" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xl font-black">4</text>
            </svg>
          </div>
        </div>
      );

    case "G2_MULT_KUKU_12X12":
      return (
        <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-slate-800/90 border border-amber-200 dark:border-slate-700 w-full flex flex-col items-center space-y-2">
          <div className="text-xs sm:text-sm font-black text-amber-800 dark:text-amber-300 text-center">
            {t({
              en: "Multiplication Circle Array: 6 × 3 = 18 (3 rows of 6 circles = 18 circles)",
              ja: "かけ算のドット図：6 × 3 = 18 （1つ分の数 6こ × 3れつ ＝ 18こ）"
            })}
          </div>
          <div className="space-y-1.5 p-3 rounded-2xl bg-white dark:bg-slate-900 border-2 border-amber-400 dark:border-sky-500 shadow-sm">
            {Array.from({ length: 3 }).map((_, rowIdx) => (
              <div key={rowIdx} className="flex items-center gap-2">
                <span className="text-[11px] font-black text-slate-500 w-16 text-right">
                  {t({ en: `Group ${rowIdx + 1}:`, ja: `${rowIdx + 1}れつ目:` })}
                </span>
                <div className="flex gap-1.5 px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700">
                  {Array.from({ length: 6 }).map((__, colIdx) => (
                    <span
                      key={colIdx}
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 dark:from-sky-400 dark:to-indigo-500 text-white text-[10px] font-black flex items-center justify-center shadow-sm"
                    >
                      {colIdx + 1}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-mono font-black text-amber-600 dark:text-sky-400">
                  (6)
                </span>
              </div>
            ))}
          </div>
          <div className="font-mono font-black text-sm sm:text-base">
            <span className="text-amber-600 dark:text-sky-400">6 {t({ en: "(per row)", ja: "(1つ分の数)" })}</span> ×{" "}
            <span className="text-rose-500">3 {t({ en: "(rows)", ja: "(いくつ分)" })}</span> ={" "}
            <span className="text-emerald-600 dark:text-emerald-400">18</span>
          </div>
        </div>
      );

    case "G2_SIMPLE_FRACTIONS":
      return (
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 w-full">
          <div className="text-xs font-black text-center text-indigo-600 dark:text-sky-300 mb-2">
            {t({
              en: "Fractions Shown as Pie Charts (Equal Slices of a Whole Circle)",
              ja: "分数の円グラフ（1つの円を同じ大きさにわけた形）"
            })}
          </div>
          <div className="flex flex-wrap items-center justify-around gap-3">
            <FractionPieSVG num={1} den={2} color="#f59e0b" label="1/2 (半分)" />
            <FractionPieSVG num={1} den={4} color="#10b981" label="1/4 (四分の一)" />
            <FractionPieSVG num={3} den={4} color="#3b82f6" label="3/4 (四分の三)" />
            <FractionPieSVG num={1} den={8} color="#ec4899" label="1/8 (八分の一)" />
          </div>
        </div>
      );

    case "G2_TRIANGLES_QUADS_BOXES":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">
              {t({ en: "Rectangle (4 Right Angles 90°)", ja: "長方形（かどがすべて直角・向かいあう辺が同じ）" })}
            </span>
            <svg viewBox="0 0 180 95" className="w-40 h-auto text-slate-800 dark:text-slate-100">
              <rect x="25" y="18" width="130" height="60" className="fill-sky-500/20 stroke-sky-500" strokeWidth="3" />
              <polyline points="25,66 37,66 37,78" fill="none" className="stroke-rose-500" strokeWidth="2" />
              <polyline points="25,30 37,30 37,18" fill="none" className="stroke-rose-500" strokeWidth="2" />
              <text x="90" y="13" textAnchor="middle" className="fill-current text-xs font-black">8 cm</text>
              <text x="90" y="92" textAnchor="middle" className="fill-current text-xs font-black">8 cm</text>
            </svg>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">
              {t({ en: "3D Box: 6 Faces, 12 Edges, 8 Vertices", ja: "箱の形：面6つ・辺12本・頂点8こ" })}
            </span>
            <svg viewBox="0 0 180 95" className="w-40 h-auto text-slate-800 dark:text-slate-100">
              <rect x="30" y="30" width="85" height="50" className="fill-amber-500/20 stroke-amber-500" strokeWidth="2.5" />
              <polyline points="30,30 60,12 145,12 145,62 115,80" fill="none" className="stroke-amber-500" strokeWidth="2.5" />
              <line x1="115" y1="30" x2="145" y2="12" className="stroke-amber-500" strokeWidth="2.5" />
              <circle cx="30" cy="30" r="3.5" className="fill-rose-500" />
              <circle cx="115" cy="30" r="3.5" className="fill-rose-500" />
              <circle cx="60" cy="12" r="3.5" className="fill-rose-500" />
              <circle cx="145" cy="12" r="3.5" className="fill-rose-500" />
            </svg>
          </div>
        </div>
      );

    case "G2_LENGTH_CAPACITY_TIME":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full">
          <div className="p-3 rounded-2xl bg-sky-50/70 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-center">
            <div className="text-xs font-black text-sky-700 dark:text-sky-300">📏 {t({ en: "Length", ja: "長さ" })}</div>
            <div className="font-mono font-black text-sm mt-1">1 cm = 10 mm</div>
            <div className="font-mono font-black text-sm">1 m = 100 cm</div>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 text-center">
            <div className="text-xs font-black text-emerald-700 dark:text-emerald-300">🥛 {t({ en: "Capacity (Kasa)", ja: "かさ（水の量）" })}</div>
            <div className="font-mono font-black text-sm mt-1">1 L = 10 dL</div>
            <div className="font-mono font-black text-sm">1 L = 1,000 mL</div>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 text-center">
            <div className="text-xs font-black text-amber-700 dark:text-amber-300">⏰ {t({ en: "Time", ja: "時間" })}</div>
            <div className="font-mono font-black text-sm mt-1">1 hr (時間) = 60 min (分)</div>
            <div className="font-mono font-black text-sm">1 Day (日) = 24 hrs</div>
          </div>
        </div>
      );

    case "G2_TABLES_AND_GRAPHS":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          {/* Tally Table */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-black mb-2 text-center">{t({ en: "Summary Table (表)", ja: "わかりやすい表（ひょう）" })}</div>
            <table className="w-full text-xs font-black border-collapse">
              <thead>
                <tr className="bg-amber-100 dark:bg-slate-700">
                  <th className="border border-slate-300 dark:border-slate-600 p-1.5">⚽ Soccer</th>
                  <th className="border border-slate-300 dark:border-slate-600 p-1.5">⚾ Baseball</th>
                  <th className="border border-slate-300 dark:border-slate-600 p-1.5">🏊 Swim</th>
                  <th className="border border-slate-300 dark:border-slate-600 p-1.5">{t({ en: "Total", ja: "合計" })}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center font-mono text-sm">
                  <td className="border border-slate-300 dark:border-slate-600 p-1.5">8</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1.5">5</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1.5">7</td>
                  <td className="border border-slate-300 dark:border-slate-600 p-1.5 text-emerald-600 dark:text-emerald-400">20</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Bar Graph */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <div className="text-xs font-black mb-1">{t({ en: "Graph (グラフ)", ja: "グラフ（8 + 5 + 7 = 20）" })}</div>
            <div className="flex items-end gap-5 h-20 pt-2 border-b-2 border-slate-400 px-4">
              <div className="w-7 bg-amber-500 rounded-t-lg text-white text-[10px] font-black text-center" style={{ height: "80%" }}>8</div>
              <div className="w-7 bg-sky-500 rounded-t-lg text-white text-[10px] font-black text-center" style={{ height: "50%" }}>5</div>
              <div className="w-7 bg-emerald-500 rounded-t-lg text-white text-[10px] font-black text-center" style={{ height: "70%" }}>7</div>
            </div>
          </div>
        </div>
      );

    // =========================================================================
    // GRADE 3
    // =========================================================================
    case "G3_LARGE_NUMBERS_100M":
      return (
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-full space-y-2">
          <div className="text-xs font-black text-center text-indigo-600 dark:text-sky-300">
            {t({
              en: "Japanese 4-Digit Myriad Grouping (万 Man = 10,000 | 億 Oku = 100,000,000)",
              ja: "4けたごとの位取り（一・十・百・千 ｜ 一万・十万・百万・千万 ｜ 一億）"
            })}
          </div>
          <div className="grid grid-cols-9 gap-1 text-center font-mono">
            {["一億", "千万", "百万", "十万", "一万", "千", "百", "十", "一"].map((lbl, i) => (
              <div key={i} className={`p-1.5 rounded-xl border ${i === 0 ? "bg-amber-100 dark:bg-amber-950 border-amber-400" : i <= 4 ? "bg-sky-50 dark:bg-sky-950/60 border-sky-300" : "bg-white dark:bg-slate-900 border-slate-300"}`}>
                <div className="text-[9px] font-black text-slate-500">{lbl}</div>
                <div className="text-sm font-black">{i === 4 ? "3" : i === 5 ? "5" : "0"}</div>
              </div>
            ))}
          </div>
          <div className="text-center text-xs font-mono font-black">
            3万 5千 = 35,000  |  250 × 10 = 2,500 (Add one 0!)
          </div>
        </div>
      );

    case "G3_HISSAN_MULT":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-center">
          <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Hissan: 38 × 4 = 152", ja: "かけ算の筆算：38 × 4 = 152" })}</span>
            <svg viewBox="0 0 160 115" className="w-36 h-auto font-mono text-slate-800 dark:text-slate-100">
              <circle cx="80" cy="14" r="10" className="fill-rose-100 dark:fill-rose-950 stroke-rose-500" strokeWidth="1.5" />
              <text x="80" y="18" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-xs font-black">3</text>
              <text x="80" y="44" textAnchor="middle" className="fill-current text-xl font-black">3</text>
              <text x="115" y="44" textAnchor="middle" className="fill-current text-xl font-black">8</text>
              <text x="45" y="72" textAnchor="middle" className="fill-amber-600 text-xl font-black">×</text>
              <text x="115" y="72" textAnchor="middle" className="fill-current text-xl font-black">4</text>
              <line x1="35" y1="80" x2="135" y2="80" stroke="currentColor" strokeWidth="2.5" />
              <text x="50" y="104" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xl font-black">1</text>
              <text x="82" y="104" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xl font-black">5</text>
              <text x="115" y="104" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xl font-black">2</text>
            </svg>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1.5 font-mono text-xs font-black">
            <div>① {t({ en: "Ones: 8 × 4 = 32 (Write 2, carry 3)", ja: "一の位：8 × 4 = 32（2を書き、3くり上げる）" })}</div>
            <div>② {t({ en: "Tens: 3 × 4 = 12, + 3 = 15", ja: "十の位：3 × 4 = 12 に 3をたして 15" })}</div>
            <div className="text-emerald-600 dark:text-emerald-400 text-sm">→ 32 + 120 = 152!</div>
          </div>
        </div>
      );

    case "G3_DIVISION_REMAINDERS":
      return (
        <div className="p-3 rounded-2xl bg-amber-50/50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 w-full flex flex-col items-center space-y-2">
          <div className="text-xs font-black text-center">
            {t({
              en: "14 ÷ 4 = 3 R 2 (3 Equal Groups of 4 Circles + 2 Remainder Circles)",
              ja: "14 ÷ 4 ＝ 3 あまり 2 （4こずつのまとまりが3つ と あまり2こ）"
            })}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {Array.from({ length: 3 }).map((_, g) => (
              <div key={g} className="p-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-emerald-500 flex gap-1">
                {Array.from({ length: 4 }).map((__, c) => (
                  <span key={c} className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] font-black flex items-center justify-center">
                    ●
                  </span>
                ))}
              </div>
            ))}
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 border-2 border-dashed border-rose-500 flex gap-1 items-center">
              <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center">●</span>
              <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center">●</span>
              <span className="text-[10px] font-black text-rose-600 dark:text-rose-300 ml-1">
                {t({ en: "Remainder 2 (< 4)", ja: "あまり2 (＜4)" })}
              </span>
            </div>
          </div>
        </div>
      );

    case "G3_DECIMALS_AND_FRACTIONS":
      return (
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-full">
          <div className="text-xs font-black text-center mb-2">
            {t({
              en: "Fraction Addition Pie Charts: 2/7 + 3/7 = 5/7 (Keep denominator 7, add 2 + 3)",
              ja: "分数のたし算（円グラフ）： 2/7 + 3/7 = 5/7 （1/7が 2こと3こで 5こ分）"
            })}
          </div>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <FractionPieSVG num={2} den={7} color="#f59e0b" label="2/7" />
            <span className="text-xl font-black">+</span>
            <FractionPieSVG num={3} den={7} color="#38bdf8" label="3/7" />
            <span className="text-xl font-black">=</span>
            <FractionPieSVG num={5} den={7} color="#10b981" label="5/7" />
          </div>
        </div>
      );

    case "G3_TRIANGLES_AND_CIRCLES":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full">
          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-[11px] font-black">{t({ en: "Isosceles (2 equal sides)", ja: "二等辺三角形 (2辺が同じ)" })}</span>
            <svg viewBox="0 0 100 80" className="w-24 h-20">
              <polygon points="50,10 18,70 82,70" className="fill-sky-500/20 stroke-sky-500" strokeWidth="2.5" />
              <line x1="29" y1="38" x2="39" y2="42" className="stroke-rose-500" strokeWidth="2.5" />
              <line x1="71" y1="38" x2="61" y2="42" className="stroke-rose-500" strokeWidth="2.5" />
            </svg>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-[11px] font-black">{t({ en: "Equilateral (3 equal sides)", ja: "正三角形 (3辺がすべて同じ)" })}</span>
            <svg viewBox="0 0 100 80" className="w-24 h-20">
              <polygon points="50,12 15,70 85,70" className="fill-emerald-500/20 stroke-emerald-500" strokeWidth="2.5" />
              <line x1="28" y1="38" x2="37" y2="43" className="stroke-rose-500" strokeWidth="2.5" />
              <line x1="72" y1="38" x2="63" y2="43" className="stroke-rose-500" strokeWidth="2.5" />
              <line x1="50" y1="65" x2="50" y2="75" className="stroke-rose-500" strokeWidth="2.5" />
            </svg>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-[11px] font-black">{t({ en: "Circle (Diameter = 2 × Radius)", ja: "円（直径 ＝ 半径 × 2）" })}</span>
            <svg viewBox="0 0 100 80" className="w-24 h-20">
              <circle cx="50" cy="40" r="30" className="fill-amber-500/20 stroke-amber-500" strokeWidth="2.5" />
              <line x1="20" y1="40" x2="80" y2="40" className="stroke-sky-500" strokeWidth="2" strokeDasharray="3 2" />
              <line x1="50" y1="40" x2="80" y2="40" className="stroke-rose-500" strokeWidth="3" />
              <circle cx="50" cy="40" r="3" className="fill-slate-900 dark:fill-white" />
              <text x="65" y="35" textAnchor="middle" className="fill-rose-600 text-[9px] font-black">半径r</text>
            </svg>
          </div>
        </div>
      );

    case "G3_DISTANCE_AND_MASS":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex flex-col items-center">
            <span className="text-xs font-black mb-1">{t({ en: "Route Distance (道のり) vs Straight Distance (きょり)", ja: "道のり（道にそった長さ）と 距離（まっすぐ）" })}</span>
            <svg viewBox="0 0 200 75" className="w-48 h-auto text-slate-800 dark:text-slate-100">
              <line x1="25" y1="55" x2="175" y2="55" className="stroke-sky-500" strokeWidth="2.5" strokeDasharray="4 3" />
              <path d="M 25 55 Q 65 10 105 45 T 175 55" fill="none" className="stroke-amber-500" strokeWidth="3" />
              <circle cx="25" cy="55" r="5" className="fill-rose-500" />
              <circle cx="175" cy="55" r="5" className="fill-emerald-500" />
              <text x="100" y="20" textAnchor="middle" className="fill-amber-600 text-[10px] font-black">1 km = 1,000 m</text>
            </svg>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50/60 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 flex flex-col items-center justify-center">
            <span className="text-xs font-black mb-1">⚖️ {t({ en: "Mass Units (重さの単位)", ja: "重さの単位（はかり）" })}</span>
            <div className="font-mono font-black text-sm">1 kg = 1,000 g</div>
            <div className="font-mono font-black text-sm">1 t (トン) = 1,000 kg</div>
          </div>
        </div>
      );

    case "G3_BAR_GRAPHS_TABLES":
    default:
      return (
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-full flex flex-col items-center">
          <div className="text-xs font-black mb-2">
            {t({ en: "Bar Graph with Scale Ticks (1 tick = 5 books)", ja: "目盛りつき棒グラフ（1目盛り＝5さつ）" })}
          </div>
          <svg viewBox="0 0 280 120" className="w-full max-w-xs h-auto text-slate-800 dark:text-slate-100">
            {[0, 10, 20, 30].map((v, idx) => {
              const y = 95 - idx * 25;
              return (
                <g key={v}>
                  <line x1="40" y1={y} x2="250" y2={y} stroke="currentColor" strokeWidth="0.7" opacity="0.25" />
                  <text x="34" y={y + 4} textAnchor="end" className="fill-current text-[10px] font-mono font-bold">{v}</text>
                </g>
              );
            })}
            <rect x="65" y="32" width="32" height="63" rx="4" className="fill-amber-500" />
            <text x="81" y="28" textAnchor="middle" className="fill-amber-600 text-[10px] font-black">25</text>
            <text x="81" y="110" textAnchor="middle" className="fill-current text-[10px] font-black">Mon 月</text>

            <rect x="130" y="57" width="32" height="38" rx="4" className="fill-sky-500" />
            <text x="146" y="53" textAnchor="middle" className="fill-sky-600 text-[10px] font-black">15</text>
            <text x="146" y="110" textAnchor="middle" className="fill-current text-[10px] font-black">Tue 火</text>

            <rect x="195" y="20" width="32" height="75" rx="4" className="fill-emerald-500" />
            <text x="211" y="16" textAnchor="middle" className="fill-emerald-600 text-[10px] font-black">30</text>
            <text x="211" y="110" textAnchor="middle" className="fill-current text-[10px] font-black">Wed 水</text>
          </svg>
        </div>
      );
  }
}
