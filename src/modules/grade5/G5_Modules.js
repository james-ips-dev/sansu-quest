// /src/modules/grade5/G5_Modules.js
// Complete Grade 5 Curriculum Matrix:
// G5-A1: Number Theory: Even/Odd, Factors, Multiples, GCD & LCM (偶数と奇数・倍数と約数・最大公約数・最小公倍数)
// G5-A2: Multiplying & Dividing by Decimals (小数のかけ算とわり算)
// G5-A3: Unlike Denominator Fractions (約分と通分・異分母分数の加減)
// G5-B1: Area of Polygons, Polygon Angles & Circle Circumference (三角形・平行四辺形・台形・ひし形の面積・円周)
// G5-C1: Volume (cm³, m³, L) & Per-Unit Rates (体積・単位量あたりの大きさ)
// G5-C2: Ratios, Percentages & Wariai (割合と百分率・歩合)
// G5-D1: Averages, Pie Charts & Band Graphs (平均・円グラフと帯グラフ)

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

export const G5_NumberTheoryGcdLcm = {
  id: "G5_NUMBER_THEORY_GCD_LCM",
  grade: 5,
  domain: "A",
  title: {
    en: "G5-A1: Multiples, Factors, GCD & LCM",
    ja: "偶数と奇数・倍数と約数（最大公約数・最小公倍数）"
  },
  subtitle: {
    en: "Greatest Common Divisor (最大公約数) and Least Common Multiple (最小公倍数)",
    ja: "公倍数・最小公倍数と、公約数・最大公約数の求め方"
  },
  defaultConfig: {
    mode: "mixed" // "gcd" | "lcm" | "mixed"
  },
  overrideSchema: [
    {
      key: "mode",
      label: { en: "Question Focus", ja: "問題の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "GCD & LCM Mixed", ja: "最大公約数・最小公倍数ミックス" } },
        { value: "gcd", label: { en: "GCD Only (最大公約数)", ja: "最大公約数のみ" } },
        { value: "lcm", label: { en: "LCM Only (最小公倍数)", ja: "最小公倍数のみ" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const pairs = [
      [6, 8],
      [8, 12],
      [12, 18],
      [9, 15],
      [14, 21],
      [10, 15],
      [12, 16],
      [15, 20]
    ];
    const [a, b] = pairs[Math.floor(Math.random() * pairs.length)];
    const askGcd =
      config.mode === "gcd" || (config.mode === "mixed" && Math.random() > 0.5);

    if (askGcd) {
      return {
        format: "numeric",
        promptText: {
          en: `Find the Greatest Common Divisor (GCD / 最大公約数) of ${a} and ${b}.`,
          ja: `${a} と ${b} の 最大公約数（さいだいこうやくすう）を もとめましょう。`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: gcd(a, b) },
        unitLabel: { en: "", ja: "" }
      };
    }

    return {
      format: "numeric",
      promptText: {
        en: `Find the Least Common Multiple (LCM / 最小公倍数) of ${a} and ${b}.`,
        ja: `${a} と ${b} の 最小公倍数（さいしょうこうばいすう）を もとめましょう。`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: lcm(a, b) },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Multiples (倍数) are products (a×1, a×2, ...), and the smallest shared multiple is the LCM (最小公倍数). Factors (約数) divide evenly into a number, and the largest shared factor is the GCD (最大公約数).",
      ja: "共通な倍数のうち一番小さい数が「最小公倍数」、共通な約数のうち一番大きい数が「最大公約数」です。"
    },
    goldenRule: {
      en: "LCM: List multiples of the LARGER number first! | GCD: List factors of the SMALLER number first!",
      ja: "最小公倍数＝大きい方の数の倍数を調べる ／ 最大公約数＝小さい方の数の約数を調べる"
    },
    steps: [
      {
        title: { en: "Step 1: Use Sudare-zan (Upside-down division ladder)", ja: "ステップ1：連除法（すだれ算）を使うと便利！" },
        text: { en: "Divide both numbers by common prime factors until no common factor remains.", ja: "2つの数を共通してわれる数でわっていくと、最大公約数も最小公倍数もすぐに出せます。" }
      }
    ],
    workedExample: {
      problem: { en: "Find the GCD and LCM of 12 and 18.", ja: "12と18の最大公約数と最小公倍数は？" },
      correctEquation: { en: "GCD = 6  |  LCM = 36", ja: "最大公約数＝6 ／ 最小公倍数＝36" },
      commonMistake: { en: "Don't mix up Factors (smaller than or equal to the number) and Multiples (larger than or equal)!", ja: "「約数（わりきれる数）」と「倍数（何倍かした数）」を反対にしないよう注意！" }
    }
  }
};

export const G5_DecimalMultDiv = {
  id: "G5_DECIMAL_MULT_DIV",
  grade: 5,
  domain: "A",
  title: {
    en: "G5-A2: Multiplying & Dividing by Decimals",
    ja: "小数のかけ算とわり算（小数の倍・小数点の位置）"
  },
  subtitle: {
    en: "Decimal × Decimal (3.2 × 1.5) and Decimal ÷ Decimal (7.2 ÷ 1.2)",
    ja: "小数×小数、小数÷小数の筆算と小数点の動かし方"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const isMult = Math.random() > 0.45;
    if (isMult) {
      const a = (Math.floor(Math.random() * 24) + 12) / 10;
      const b = (Math.floor(Math.random() * 14) + 12) / 10;
      const ans = Number((a * b).toFixed(2));
      return {
        format: "numeric",
        promptText: {
          en: `Calculate the decimal product: ${a.toFixed(1)} × ${b.toFixed(1)}`,
          ja: `小数の かけ算を しましょう： ${a.toFixed(1)} × ${b.toFixed(1)}`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: ans },
        unitLabel: { en: "", ja: "" }
      };
    }

    const divisorTenths = Math.floor(Math.random() * 14) + 4; // 0.4..1.7
    const quotient = Math.floor(Math.random() * 8) + 3;
    const dividend = Number(((divisorTenths * quotient) / 10).toFixed(1));
    const divisor = Number((divisorTenths / 10).toFixed(1));
    return {
      format: "numeric",
      promptText: {
        en: `Shift the decimal point and divide: ${dividend} ÷ ${divisor}`,
        ja: `小数点を 動かして わり算を しましょう： ${dividend} ÷ ${divisor}`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: quotient },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Math.abs(Number(userResponse?.answer) - Number(expected?.answer)) < 0.001 };
  },
  dictionary: {
    summary: {
      en: "In decimal multiplication, count the total decimal places in both factors. In decimal division, multiply both divisor and dividend by 10 (shift the decimal point right) so the divisor becomes a whole number!",
      ja: "小数×小数は小数点より右のけた数の合計だけ点を左にうつします。小数÷小数は、わる数が整数になるように両方の小数点を同じだけ右に動かします。"
    },
    goldenRule: {
      en: "Multiplying by < 1 makes the product SMALLER | Dividing by < 1 makes the quotient LARGER",
      ja: "1より小さい数をかけると積は小さくなり、1より小さい数でわると商は大きくなる！"
    },
    steps: [
      {
        title: { en: "Step 1: Shift the decimal point in division", ja: "ステップ1：わり算では「わる数」を整数にする" },
        text: { en: "In 7.2 ÷ 1.2, shift both decimal points 1 place right → 72 ÷ 12 = 6!", ja: "7.2 ÷ 1.2 は、両方を10倍して 72 ÷ 12 = 6 として計算します。" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 2.4 × 1.5", ja: "2.4 × 1.5 の計算" },
      correctEquation: { en: "24 × 15 = 360 → 2 decimal places → 3.6", ja: "24 × 15 = 360 → 小数点を2つ左へ → 3.6" },
      commonMistake: { en: "Drop trailing zeros after the decimal point (write 3.6, not 3.60)!", ja: "筆算の最後が「3.60」になったら、一番右の0を消して「3.6」にしよう！" }
    }
  }
};

export const G5_UnlikeFractions = {
  id: "G5_UNLIKE_FRACTIONS",
  grade: 5,
  domain: "A",
  title: {
    en: "G5-A3: Unlike Denominator Fractions (Yakubun & Tsūbun)",
    ja: "分数のたし算とひき算（約分と通分）"
  },
  subtitle: {
    en: "Find common denominators (通分) and simplify fractions (約分)",
    ja: "分母がちがう分数の通分（つうぶん）と、約分（やくぶん）"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const pairs = [
      { n1: 1, d1: 2, n2: 1, d2: 3 },
      { n1: 1, d1: 3, n2: 1, d2: 4 },
      { n1: 2, d1: 5, n2: 1, d2: 2 },
      { n1: 1, d1: 4, n2: 2, d2: 3 },
      { n1: 1, d1: 6, n2: 1, d2: 2 }
    ];
    const p = pairs[Math.floor(Math.random() * pairs.length)];
    const commonD = lcm(p.d1, p.d2);
    const rawNum = p.n1 * (commonD / p.d1) + p.n2 * (commonD / p.d2);
    const g = gcd(rawNum, commonD);
    const expNum = rawNum / g;
    const expDen = commonD / g;

    return {
      format: "visual",
      promptText: {
        en: `Find a common denominator (Tsūbun) and add in simplest form: ${p.n1}/${p.d1} + ${p.n2}/${p.d2}`,
        ja: `通分（つうぶん）して 計算しましょう（約分できるときは約分しよう）： ${p.n1}/${p.d1} + ${p.n2}/${p.d2}`
      },
      visualizerType: "FractionBarVisualizer",
      visualizerProps: {
        numerator: p.n1,
        denominator: p.d1,
        secondNumerator: p.n2,
        secondDenominator: p.d2
      },
      inputMode: "fraction",
      expected: { numerator: expNum, denominator: expDen },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return {
      isCorrect:
        Number(userResponse?.numerator) === Number(expected.numerator) &&
        Number(userResponse?.denominator) === Number(expected.denominator),
      feedback: {
        en: `Simplest form answer: ${expected.numerator}/${expected.denominator}`,
        ja: `ただしいこたえ： ${expected.numerator}/${expected.denominator}`
      }
    };
  },
  dictionary: {
    summary: {
      en: "To add or subtract fractions with different denominators, use Tsūbun (通分): convert both fractions to have the Least Common Multiple (LCM) as their denominator!",
      ja: "分母がちがう分数は、そのままではたし算・ひき算ができません。分母の最小公倍数を見つけて、同じ分母にそろえます（通分）。"
    },
    goldenRule: {
      en: "Tsūbun (通分): Match denominators using LCM → Add/Subtract numerators → Yakubun (約分): Simplify by GCD",
      ja: "①通分（分母を最小公倍数にそろえる） → ②分子を計算 → ③約分できるかチェック！"
    },
    steps: [
      {
        title: { en: "Step 1: Find the LCM of the denominators", ja: "ステップ1：分母の最小公倍数を見つける" },
        text: { en: "For 1/2 + 1/3, the LCM of 2 and 3 is 6.", ja: "1/2 + 1/3 なら、2と3の最小公倍数は 6 です。" }
      },
      {
        title: { en: "Step 2: Convert and add", ja: "ステップ2：分母を6にそろえて分子をたす" },
        text: { en: "1/2 = 3/6 and 1/3 = 2/6. Then 3/6 + 2/6 = 5/6!", ja: "3/6 + 2/6 = 5/6 になります！" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 1/6 + 1/3", ja: "1/6 + 1/3 の計算" },
      correctEquation: { en: "1/6 + 2/6 = 3/6 → Simplify (約分) → 1/2", ja: "1/6 + 2/6 = 3/6 → 3で約分して 1/2" },
      commonMistake: { en: "Always check at the end if you can divide top and bottom by a common factor (Yakubun)!", ja: "計算したあと、さらに「約分」できるときはかならず約分しよう！" }
    }
  }
};

export const G5_PolygonAreaCircle = {
  id: "G5_POLYGON_AREA_CIRCLE",
  grade: 5,
  domain: "B",
  title: {
    en: "G5-B1: Area of Triangles/Polygons & Circle Circumference",
    ja: "三角形・平行四辺形・台形の面積と円周（3.14）"
  },
  subtitle: {
    en: "Triangle area = (Base × Height) ÷ 2 and Circumference = Diameter × 3.14",
    ja: "底辺×高さ÷2・多角形の内角の和・円周＝直径×3.14"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const isCircle = Math.random() > 0.55;
    if (isCircle) {
      const diameters = [4, 5, 6, 8, 10, 20];
      const d = diameters[Math.floor(Math.random() * diameters.length)];
      const ans = Number((d * 3.14).toFixed(2));
      return {
        format: "visual",
        promptText: {
          en: `Find the circumference (円周) of a circle with diameter ${d} cm. (Use π = 3.14)`,
          ja: `直径が ${d}cm の 円の 円周（まわりの長さ）は 何cm ですか？（円周率は 3.14 とします）`
        },
        visualizerType: "GeometryCanvasVisualizer",
        visualizerProps: { shape: "circle", radius: d / 2, unit: "cm" },
        inputMode: "single_number",
        expected: { answer: ans },
        unitLabel: { en: "cm", ja: "cm" }
      };
    }

    const base = (Math.floor(Math.random() * 8) + 3) * 2;
    const height = Math.floor(Math.random() * 9) + 4;
    const area = (base * height) / 2;
    return {
      format: "visual",
      promptText: {
        en: `Find the area of a triangle with base (底辺) ${base} cm and height (高さ) ${height} cm.`,
        ja: `底辺が ${base}cm、高さが ${height}cm の 三角形の 面積は 何cm² ですか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "triangle", base, height, unit: "cm" },
      inputMode: "single_number",
      expected: { answer: area },
      unitLabel: { en: "cm²", ja: "cm²" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Math.abs(Number(userResponse?.answer) - Number(expected?.answer)) < 0.01 };
  },
  dictionary: {
    summary: {
      en: "A triangle is half of a parallelogram, so divide Base × Height by 2! And the circumference of any circle is Diameter × 3.14.",
      ja: "三角形は平行四辺形の半分なので最後に「÷2」をします！また、円周の長さは「直径 × 3.14」で求められます。"
    },
    goldenRule: {
      en: "Triangle = Base × Height ÷ 2 | Trapezoid = (Top + Bottom) × Height ÷ 2 | Circumference = Diameter × 3.14",
      ja: "三角形＝底辺×高さ÷2 ／ 台形＝(上底＋下底)×高さ÷2 ／ 円周＝直径×3.14"
    },
    steps: [
      {
        title: { en: "Step 1: Identify the perpendicular height", ja: "ステップ1：底辺に垂直（直角）な高さをみつける" },
        text: { en: "Multiply Base × Height, then divide by 2 for a triangle!", ja: "三角形の面積では、さいごの「÷2」を絶対にわすれないようにしよう！" }
      }
    ],
    workedExample: {
      problem: { en: "Triangle with base 10 cm and height 7 cm.", ja: "底辺10cm、高さ7cmの三角形の面積は？" },
      correctEquation: { en: "10 × 7 ÷ 2 = 35 cm²", ja: "10 × 7 ÷ 2 = 35cm²" },
      commonMistake: { en: "Forgetting to divide by 2 at the end of the triangle area formula!", ja: "三角形・台形・ひし形の面積で「÷2」をわすれるミスが一番多いので注意！" }
    }
  }
};

export const G5_VolumeAndUnitRates = {
  id: "G5_VOLUME_AND_UNIT_RATES",
  grade: 5,
  domain: "C",
  title: {
    en: "G5-C1: 3D Volume (cm³, m³, L) & Per-Unit Rates",
    ja: "体積（cm³・m³・L）と単位量あたりの大きさ（こみぐあい）"
  },
  subtitle: {
    en: "Cuboid volume (L × W × H) and population density / unit price comparisons",
    ja: "たて×よこ×高さ・1L＝1000cm³・1m²あたりの人数（こみぐあい）"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const isRate = Math.random() > 0.5;
    if (isRate) {
      const mats = Math.floor(Math.random() * 5) + 4; // 4..8
      const perMat = Math.floor(Math.random() * 4) + 2; // 2..5
      const people = mats * perMat;
      return {
        format: "written_story",
        promptText: {
          en: `Room A has ${mats} tatami mats and ${people} children inside. How many children are there per 1 tatami mat?`,
          ja: `${mats}枚の たたみの 部屋に、子どもが ${people}人 います。たたみ 1枚あたりの 人数は 何人 ですか？`
        },
        visualizerType: "DoubleNumberLineVisualizer",
        visualizerProps: {
          topUnit: { en: "Children", ja: "人数（人）" },
          bottomUnit: { en: "Mats", ja: "たたみ（枚）" },
          baseValue: "?",
          comparedValue: people,
          ratioValue: mats
        },
        inputMode: "single_number",
        expected: { answer: perMat },
        unitLabel: { en: "children/mat", ja: "人" }
      };
    }

    const l = Math.floor(Math.random() * 6) + 3;
    const w = Math.floor(Math.random() * 6) + 3;
    const h = Math.floor(Math.random() * 5) + 2;
    return {
      format: "visual",
      promptText: {
        en: `Find the volume (体積) of a rectangular prism with length ${l} cm, width ${w} cm, and height ${h} cm.`,
        ja: `たて ${l}cm、よこ ${w}cm、高さ ${h}cm の 直方体の 体積（たいせき）は 何cm³ ですか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "rectangle", width: w, height: h, unit: "cm" },
      inputMode: "single_number",
      expected: { answer: l * w * h },
      unitLabel: { en: "cm³", ja: "cm³" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Volume = Length × Width × Height. For Per-Unit Rates (単位量あたり), divide by the unit after the word 'per' (1あたり)!",
      ja: "直方体の体積＝「たて×よこ×高さ」。単位量あたりの大きさは「1あたりにしたい方の数」でわり算します。"
    },
    goldenRule: {
      en: "Volume = L × W × H (1 L = 1,000 cm³)  |  Per-1 Unit = Total ÷ Number of Units",
      ja: "体積＝たて×よこ×高さ（1L＝1000cm³） ／ 「1〇あたり」＝ 〇の数でわる！"
    },
    steps: [
      {
        title: { en: "Step 1: Spot what is 'per 1 unit'", ja: "ステップ1：「1あたり」の単位を確かめる" },
        text: { en: "If asked for 'people per 1 m²', divide People ÷ Area (m²).", ja: "「1m²あたりの人数」なら、「人数 ÷ 面積(m²)」を計算します。" }
      }
    ],
    workedExample: {
      problem: { en: "30 people in a 6 m² room. People per 1 m²?", ja: "6m²の部屋に30人います。1m²あたり何人？" },
      correctEquation: { en: "30 ÷ 6 = 5 people/m²", ja: "30 ÷ 6 = 5人" },
      commonMistake: { en: "Always divide BY the quantity you want to make '1'!", ja: "「1あたり」にしたい数の方を「わる数（÷のうしろ）」におこう！" }
    }
  }
};

export const G5_RatiosPercentagesWariai = {
  id: "G5_RATIOS_PERCENTAGES_WARIAI",
  grade: 5,
  domain: "C",
  title: {
    en: "G5-C2: Ratios, Percentages & Wariai (割合・百分率・歩合)",
    ja: "割合と百分率（％）・歩合（割・分・厘）"
  },
  subtitle: {
    en: "Double Number Line problems for Compared Amount, Base Amount, and % / Wari discounts",
    ja: "くらべる量・もとにする量・割合（く・も・わ）と数直線、％引きの買い物"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const basePrices = [500, 800, 1000, 1200, 1500, 2000, 2500];
    const base = basePrices[Math.floor(Math.random() * basePrices.length)];
    const pcts = [20, 30, 40, 60, 70, 80];
    const pct = pcts[Math.floor(Math.random() * pcts.length)];
    const ratio = pct / 100;
    const compared = Math.round(base * ratio);

    return {
      format: "visual",
      promptText: {
        en: `What is ${pct}% (${pct / 10} wari / 割) of ${base} yen? Use the Double Number Line!`,
        ja: `${base}円の ${pct}％（${pct / 10}割）は 何円 ですか？ 数直線を 見て もとめましょう。`
      },
      visualizerType: "DoubleNumberLineVisualizer",
      visualizerProps: {
        topUnit: { en: "Yen (¥)", ja: "円" },
        bottomUnit: { en: "Ratio", ja: "割合" },
        baseValue: base,
        comparedValue: "?",
        ratioValue: ratio
      },
      inputMode: "single_number",
      expected: { answer: compared },
      unitLabel: { en: "yen", ja: "円" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "In Japanese Wariai (割合), the Base Amount (もとにする量, after 'of' / 'の') is 1 (100% or 10割). 1% = 0.01, and 1割 (wari) = 10% = 0.1!",
      ja: "「〜の」にあたる数が「もとにする量（1＝100％＝10割）」です。10％＝0.1＝1割、1％＝0.01＝1分（ぶ）をおぼえよう！"
    },
    goldenRule: {
      en: "Compared = Base × Ratio  |  Ratio = Compared ÷ Base  |  Base = Compared ÷ Ratio",
      ja: "くらべる量＝もとにする量×割合 ／ 割合＝くらべる量÷もとにする量"
    },
    steps: [
      {
        title: { en: "Step 1: Convert % or Wari into a decimal", ja: "ステップ1：％や割を小数になおす" },
        text: { en: "30% = 3割 = 0.3. Then multiply Base × 0.3!", ja: "30％（3割）なら「0.3」になおしてから、もとにする量にかけます。" }
      }
    ],
    workedExample: {
      problem: { en: "What is 20% of 1,500 yen?", ja: "1500円の20％（2割）は何円？" },
      correctEquation: { en: "1500 × 0.2 = 300 yen", ja: "1500 × 0.2 = 300円" },
      commonMistake: { en: "For '20% OFF discount', pay 100% - 20% = 80% (0.8) of the price!", ja: "「20％引き」のねだんを求めるときは、1 - 0.2 = 0.8（80％）をかけると一発で出せるよ！" }
    }
  }
};

export const G5_AveragesPieBandGraphs = {
  id: "G5_AVERAGES_PIE_BAND_GRAPHS",
  grade: 5,
  domain: "D",
  title: {
    en: "G5-D1: Averages (Heikin), Pie Charts & Band Graphs",
    ja: "平均（へいきん）と円グラフ・帯グラフ"
  },
  subtitle: {
    en: "Average = Total ÷ Count and percentage breakdowns in charts",
    ja: "平均＝合計÷個数・全体の合計を平均から求める問題"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const avg = Math.floor(Math.random() * 15) + 12;
    const a = avg - 3;
    const b = avg + 1;
    const c = avg + 5;
    const d = avg - 3;
    return {
      format: "written_story",
      promptText: {
        en: `Over 4 games, Leo scored ${a}, ${b}, ${c}, and ${d} points. What was his average (平均 / heikin) score per game?`,
        ja: `4回の ゲームの 得点が ${a}点、${b}点、${c}点、${d}点 でした。1回あたりの 平均（へいきん）は 何点 ですか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: {
        shape: "bar_chart",
        bars: [
          { label: { en: "G1", ja: "1回" }, value: a },
          { label: { en: "G2", ja: "2回" }, value: b },
          { label: { en: "G3", ja: "3回" }, value: c },
          { label: { en: "G4", ja: "4回" }, value: d }
        ]
      },
      inputMode: "single_number",
      expected: { answer: avg },
      unitLabel: { en: "points", ja: "点" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "The Average (平均 / Heikin) levels out unequal amounts so they are all equal. Add all values together and divide by how many items there are!",
      ja: "でこぼこした大きさを同じにならした数を「平均（へいきん）」といいます。すべての数をたして、個数でわります。"
    },
    goldenRule: {
      en: "Average (平均) = Total Sum (合計) ÷ Count (個数)  |  Total = Average × Count",
      ja: "平均 ＝ 合計 ÷ 個数 ／ 合計 ＝ 平均 × 個数"
    },
    steps: [
      {
        title: { en: "Step 1: Add all the numbers to find the Total", ja: "ステップ1：すべての数をたして合計を出す" },
        text: { en: "Include 0 in the count if one of the days had a score of 0!", ja: "もし0の回があっても、個数に入れてわります。" }
      }
    ],
    workedExample: {
      problem: { en: "Find the average of 10, 14, and 18.", ja: "10、14、18 の平均は？" },
      correctEquation: { en: "(10 + 14 + 18) ÷ 3 = 42 ÷ 3 = 14", ja: "(10 + 14 + 18) ÷ 3 = 14" },
      commonMistake: { en: "If one test score is 0 across 4 tests, you still divide by 4 (not 3)!", ja: "0点の回があっても、回数（個数）からぬかさずにわろう！" }
    }
  }
};
