// /src/components/dictionary/ConceptVisualDiagram.jsx
import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import VisualGalleryG1ToG3 from "./VisualGalleryG1ToG3";
import VisualGalleryG4ToG6 from "./VisualGalleryG4ToG6";

const VISUAL_CAPTIONS = {
  G1_NUMBERS_10_BONDS: {
    en: "10-Friends (あわせて10): See how red and blue circles fill a 2×5 ten-frame completely!",
    ja: "あわせて10になる数：あかい玉とあおい玉で10のわくがぴったりうまります！"
  },
  G1_SINGLE_DIGIT_ADD_SUB: {
    en: "Addition combines groups of circles (5 + 3 = 8); Subtraction removes circles (8 − 3 = 5).",
    ja: "たし算は玉をあわせる（5 + 3 = 8）、ひき算は玉をとる（8 − 3 = 5）イメージです。"
  },
  G1_CHERRY_CALC: {
    en: "Sakuranbo (Cherry Calculation): Split the second number so the first number reaches 10!",
    ja: "さくらんぼ計算：片方の数をわけて「10のまとまり」をつくってからたします。"
  },
  G1_THREE_NUM_ORDINALS: {
    en: "'5th from the front' includes all 5 people up to #5, plus 3 behind = 8 people total.",
    ja: "「前から5番目」はその人までふくめて5人！うしろの3人をたしてぜんぶで8人です。"
  },
  G1_SHAPES_2D_3D: {
    en: "Compare 2D corners/sides and 3D rolling vs stacking shapes.",
    ja: "さんかく・しかくの「かど」の数と、つつ・ボールのころがり方のちがい。"
  },
  G1_CLOCK_READING: {
    en: "Short hand = Hour (read the number it passed); Long hand = Minute (count by 5s).",
    ja: "みじかい針＝時（すぎた数字を読む）、ながい針＝分（数字1つで5分すすむ）。"
  },
  G1_PICTURE_GRAPHS: {
    en: "Stacking icons side-by-side makes it easy to see the difference in height!",
    ja: "同じ高さにそろえて並べると、数のちがいがひと目でわかります。"
  },
  G2_PLACE_VALUE_10000: {
    en: "Count how many 1000s, 100s, 10s, and 1s blocks make up the 4-digit number.",
    ja: "1000・100・10・1のまとまりがそれぞれ何こあるかで4けたの数を表します。"
  },
  G2_HISSAN_ADD_SUB: {
    en: "Always align columns vertically and work from right (Ones) to left (Tens).",
    ja: "くらいをたてにそろえて、かならず右の「一の位」から順番に計算します。"
  },
  G2_MULT_KUKU_12X12: {
    en: "6 × 3 = 18: 3 rows of 6 circles = 18 circles. Always write (Per Group) × (Groups)!",
    ja: "6 × 3 = 18：1れつに6こずつが3れつで18こ。「1つ分の数 × いくつ分」の順に書こう！"
  },
  G2_SIMPLE_FRACTIONS: {
    en: "Pie charts show fractions clearly: 1/2 is half a circle, 1/4 is a quarter slice, 1/8 is an eighth!",
    ja: "円を同じ大きさにわけたパイチャート：半分が1/2、4つにわけた1つ分が1/4です。"
  },
  G2_TRIANGLES_QUADS_BOXES: {
    en: "Rectangles have 4 right angles (90°). Every 3D rectangular box has 6 faces, 12 edges, and 8 vertices.",
    ja: "長方形のかどはすべて直角（90°）。箱の形には面が6つ、辺が12本、頂点が8こあります。"
  },
  G2_LENGTH_CAPACITY_TIME: {
    en: "Unit conversion cards for Length (mm/cm/m), Capacity (mL/dL/L), and Time (hr/min).",
    ja: "長さ・かさ・時間のたいせつな単位変換ルール。"
  },
  G2_TABLES_AND_GRAPHS: {
    en: "Use the Table to see exact counts and the Bar Graph to compare heights!",
    ja: "「表」で正確な数をたしかめ、「グラフ」で多い・少ないをくらべます。"
  },
  G3_LARGE_NUMBERS_100M: {
    en: "Japanese numbers group every 4 digits: Ones (一) → Ten-Thousands (万) → Hundred-Millions (億).",
    ja: "4けたごとに「一・十・百・千」がくり返され、一万・一億へと位が上がります。"
  },
  G3_HISSAN_MULT: {
    en: "Multiply the Ones digit first, carry the tens, then multiply the Tens digit and add the carry.",
    ja: "一の位を先にかけ、くり上がった数を十の位のかけ算の答えにたします。"
  },
  G3_DIVISION_REMAINDERS: {
    en: "14 circles split into groups of 4 makes 3 full groups with 2 leftover circles (2 < 4).",
    ja: "14こを4こずつわけると、3つのまとまりができて2こあまります（あまり＜わる数）。"
  },
  G3_DECIMALS_AND_FRACTIONS: {
    en: "Adding fractions with the same denominator combines slices of the same size (2/7 + 3/7 = 5/7).",
    ja: "分母が同じ分数のたし算は、1/7のピースを2こと3こあわせて5/7にします。"
  },
  G3_TRIANGLES_AND_CIRCLES: {
    en: "Isosceles triangles have 2 equal sides; Equilateral have 3 equal sides; Circle Diameter = 2 × Radius.",
    ja: "二等辺三角形は2辺が等しく、正三角形は3辺が等しい。円の直径は半径の2倍です。"
  },
  G3_DISTANCE_AND_MASS: {
    en: "Route distance (道のり) follows the road; straight distance (きょり) goes direct. 1 km = 1000 m, 1 kg = 1000 g.",
    ja: "道にそった長さが「道のり」、まっすぐな長さが「きょり」。k（キロ）は1000倍を表します。"
  },
  G3_BAR_GRAPHS_TABLES: {
    en: "Always check how much 1 tick mark stands for on the vertical axis before reading bar heights!",
    ja: "棒グラフのたて軸の「1目盛りがいくつか」を最初に確認しましょう。"
  },
  G4_HUGE_NUMBERS_ROUNDING: {
    en: "Shishagonyū (四捨五入): Inspect the digit one place below your target place (0–4 down, 5–9 up).",
    ja: "四捨五入：求める位の「1つ下の位」の数字を見て、0〜4は切り捨て、5〜9は切り上げます。"
  },
  G4_LONG_DIVISION_2DIGIT: {
    en: "Follow the 4-step rhythm: ① Estimate (たてる) → ② Multiply (かける) → ③ Subtract (ひく) → ④ Bring down (おろす).",
    ja: "わり算の筆算は「①たてる → ②かける → ③ひく → ④おろす」の順に進めます。"
  },
  G4_ORDER_OF_OPERATIONS: {
    en: "Parentheses ( ) go first, then × and ÷, and finally + and −!",
    ja: "かっこ（）の中が最優先！つぎにかけ算・わり算、さいごにたし算・ひき算を計算します。"
  },
  G4_DECIMALS_MIXED_FRACTIONS: {
    en: "1 whole pie (4/4) plus 3/4 pie equals 7 quarter-slices (7/4).",
    ja: "1（4/4）と 3/4 をあわせると、1/4が7こ分で仮分数「7/4」になります。"
  },
  G4_ANGLES_QUADS_CUBE_NETS: {
    en: "A straight line is 180°. Unfolding a 3D cube along its edges creates a flat 6-square net (展開図).",
    ja: "一直線の角は180°。立方体を辺にそって切り開いた図を「展開図（てんかいず）」といいます。"
  },
  G4_AREA_UNITS: {
    en: "Count the 1 cm × 1 cm unit squares: 4 rows of 6 squares = 24 cm²!",
    ja: "1cm²の正方形が「たて4こ × よこ6れつ ＝ 24こ」ならぶので 24cm² です。"
  },
  G4_LINE_GRAPHS_2X2_TABLES: {
    en: "Line graphs show change over time via slope; 2×2 tables organize overlapping categories.",
    ja: "折れ線グラフは線の傾きで変化の大きさを表し、二次元表はたて・よこの合計で整理します。"
  },
  G5_NUMBER_THEORY_GCD_LCM: {
    en: "Even numbers pair up cleanly; Sudare-zan finds both GCD (最大公約数) and LCM (最小公倍数) together!",
    ja: "偶数は2こずつペアになります。すだれ算を使うと最大公約数と最小公倍数が同時にわかります！"
  },
  G5_DECIMAL_MULT_DIV: {
    en: "Shift the decimal point so you can calculate with whole numbers cleanly.",
    ja: "小数点の位置をルール通りに動かして、整数の計算と同じように解きます。"
  },
  G5_UNLIKE_FRACTIONS: {
    en: "Slice both pies into the same size (sixths) first so you can add 3/6 + 2/6 = 5/6!",
    ja: "円のピースの大きさ（分母）を6分の1にそろえてから（通分）、3/6 + 2/6 = 5/6 とたします！"
  },
  G5_POLYGON_AREA_CIRCLE: {
    en: "A triangle is half of a parallelogram (÷2), and any circle's circumference is Diameter × 3.14.",
    ja: "三角形と台形の面積は平行四辺形の半分（÷2）！円周は「直径×3.14」です。"
  },
  G5_VOLUME_AND_UNIT_RATES: {
    en: "Volume counts 1 cm³ cubes (L×W×H); Unit Rate divides by the quantity you want to make 'per 1'.",
    ja: "体積は1cm³のブロックの数（たて×よこ×高さ）。単位量あたりは「1あたり」の数でわります。"
  },
  G5_RATIOS_PERCENTAGES_WARIAI: {
    en: "Align the Base Amount (もとにする量) with 1 (100%) on the Double Number Line!",
    ja: "もとにする量を「1（100％・10割）」として数直線にならべると関係がすぐわかります。"
  },
  G5_AVERAGES_PIE_BAND_GRAPHS: {
    en: "Pie charts and band graphs show % shares of the whole (100%); Average levels bars to equal height.",
    ja: "円グラフ・帯グラフは全体に対する割合（％）を表し、平均は高さを同じにならします。"
  },
  G6_FRACTION_MULT_DIV: {
    en: "Area grids show fraction multiplication; for division, flip the second fraction into its Reciprocal (逆数)!",
    ja: "かけ算は分母どうし・分子どうしをかけ、わり算はわる数を逆数（上下逆）にしてかけます。"
  },
  G6_SYMMETRY_CIRCLE_PRISM_SCALE: {
    en: "Circle Area = r × r × 3.14, and Prism/Cylinder Volume = Base Area × Height.",
    ja: "円の面積＝半径×半径×3.14。角柱や円柱の体積＝底面積×高さ。"
  },
  G6_ALGEBRA_PROPORTION_SPEED: {
    en: "Use the Mihaji (み・は・じ) wheel for Speed/Distance/Time and multiply both sides equally in ratios a : b.",
    ja: "速さは「み・は・じ」の輪で考え、比（a:b）は両方に同じ数をかけて等しい比を作ります。"
  },
  G6_STATS_AND_COMBINATORICS: {
    en: "Draw a systematic Tree Diagram (樹形図) to count permutations and combinations without missing any!",
    ja: "樹形図（じゅけいず）を順番に書いていくと、落ちや重なりなく場合の数を求められます。"
  }
};

export default function ConceptVisualDiagram({ moduleDef, dictionary }) {
  const { t } = useLanguage();
  const modId = moduleDef?.id || "G2_MULT_KUKU_12X12";
  const grade = Number(moduleDef?.grade) || 2;
  const caption = VISUAL_CAPTIONS[modId] || dictionary?.goldenRule;

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-900/70 p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
          {t({
            en: "📐 Visual Concept Examples (Zukai / 図解)",
            ja: "📐 ひと目でわかる図解・ビジュアル例"
          })}
        </span>
      </div>

      <div className="flex items-center justify-center">
        {grade <= 3 ? (
          <VisualGalleryG1ToG3 moduleId={modId} />
        ) : (
          <VisualGalleryG4ToG6 moduleId={modId} />
        )}
      </div>

      {caption && (
        <p className="text-xs font-extrabold text-center text-slate-700 dark:text-slate-200 bg-indigo-50/70 dark:bg-indigo-950/40 py-2 px-3 rounded-xl">
          💡 {t(caption)}
        </p>
      )}
    </div>
  );
}
