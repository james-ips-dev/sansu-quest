// /src/modules/grade4/G4_Modules.js
// Complete Grade 4 Curriculum Matrix:
// G4-A1: Huge Numbers (億・兆) & Rounding (がい数・四捨五入)
// G4-A2: Long Division by 2-Digit Numbers (2けたでわるわり算の筆算)
// G4-A3: Order of Operations & Distributive Law (計算のきまり・かっこを使った式)
// G4-A4: Decimals & Mixed/Improper Fractions (小数×整数・仮分数と帯分数)
// G4-B1: Angles, Parallel/Perpendicular Lines, Quadrilaterals & Cube Nets (角の大きさ・四角形・展開図)
// G4-C1: Area (面積 cm², m², a, ha, km²)
// G4-D1: Line Graphs & 2x2 Contingency Tables (折れ線グラフと二次元表)

export const G4_HugeNumbersRounding = {
  id: "G4_HUGE_NUMBERS_ROUNDING",
  grade: 4,
  domain: "A",
  title: {
    en: "G4-A1: Huge Numbers (Oku & Chō) & Rounding (Shishagonyū)",
    ja: "大きな数（億・兆）とがい数（四捨五入）"
  },
  subtitle: {
    en: "Round numbers using 4-down 5-up (四捨五入) and find min/max ranges",
    ja: "四捨五入して一万や千の位までのがい数にする・以上／未満"
  },
  defaultConfig: {
    roundToPlace: 1000
  },
  overrideSchema: [
    {
      key: "roundToPlace",
      label: { en: "Round to Place Value", ja: "四捨五入して求める位" },
      type: "select",
      options: [
        { value: 100, label: { en: "Nearest Hundred (百の位まで)", ja: "百の位までのがい数" } },
        { value: 1000, label: { en: "Nearest Thousand (千の位まで)", ja: "千の位までのがい数" } },
        { value: 10000, label: { en: "Nearest Ten-Thousand (一万の位まで)", ja: "一万の位までのがい数" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const place = Number(config.roundToPlace) || 1000;
    const raw = Math.floor(Math.random() * 85000) + 12345;
    const rounded = Math.round(raw / place) * place;
    const placeNameEn = place === 100 ? "hundred" : place === 1000 ? "thousand" : "ten-thousand";
    const placeNameJa = place === 100 ? "百の位" : place === 1000 ? "千の位" : "一万の位";

    return {
      format: "numeric",
      promptText: {
        en: `Round ${raw} to the nearest ${placeNameEn} (${place}) using Shishagonyū (4-down, 5-up).`,
        ja: `${raw} を 四捨五入して、${placeNameJa}までの がい数に しましょう。`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: rounded },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Shishagonyū (四捨五入) means: look at the digit ONE place below your target place. If it is 0–4, round down; if 5–9, round up!",
      ja: "「〇の位までのがい数」にするときは、1つ下の位の数字を見ます。0〜4なら切り捨て、5〜9なら切り上げます（四捨五入）。"
    },
    goldenRule: {
      en: "0, 1, 2, 3, 4 → Round Down (0)  |  5, 6, 7, 8, 9 → Round Up (+1)",
      ja: "求める位の「1つ下の位」を見て、0〜4は切り捨て、5〜9は切り上げ！"
    },
    steps: [
      {
        title: { en: "Step 1: Circle the target place and look 1 digit right", ja: "ステップ1：求める位の1つ右（下）の数字を見る" },
        text: { en: "To round to the nearest 1,000, inspect the Hundreds digit!", ja: "「千の位までのがい数」なら、百の位の数字をチェックします。" }
      }
    ],
    workedExample: {
      problem: { en: "Round 34,620 to the nearest thousand.", ja: "34620 を四捨五入して千の位までのがい数にすると？" },
      correctEquation: { en: "Hundreds digit is 6 (≥5) → 35,000", ja: "百の位が6なので切り上げて 35000" },
      commonMistake: { en: "Don't look at the Thousands digit itself — look at the Hundreds digit!", ja: "千の位そのものではなく「1つ下の百の位」を見るのがポイント！" }
    }
  }
};

export const G4_LongDivision2Digit = {
  id: "G4_LONG_DIVISION_2DIGIT",
  grade: 4,
  domain: "A",
  title: {
    en: "G4-A2: Long Division by 2-Digit Numbers",
    ja: "2けたでわるわり算の筆算（たてる・かける・ひく・おろす）"
  },
  subtitle: {
    en: "Divide 2- and 3-digit numbers by 2-digit divisors in the Hissan grid",
    ja: "わる数が2けたの筆算と、仮商のたて方"
  },
  defaultConfig: {
    allowRemainder: false
  },
  overrideSchema: [
    {
      key: "allowRemainder",
      label: { en: "Include Remainders", ja: "あまりのある問題を含める" },
      type: "boolean"
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const divisor = Math.floor(Math.random() * 25) + 12; // 12..36
    const quotient = Math.floor(Math.random() * 18) + 4; // 4..21
    const remainder = config.allowRemainder ? Math.floor(Math.random() * (divisor - 1)) + 1 : 0;
    const dividend = divisor * quotient + remainder;

    if (config.allowRemainder) {
      return {
        format: "visual",
        promptText: {
          en: `Use long division to find the Quotient and Remainder: ${dividend} ÷ ${divisor}`,
          ja: `筆算で 商とあまりを もとめましょう： ${dividend} ÷ ${divisor}`
        },
        visualizerType: "HissanGridVisualizer",
        visualizerProps: { topNumber: dividend, bottomNumber: divisor, operator: "÷", mode: "division" },
        inputMode: "quotient_and_remainder",
        expected: { quotient, remainder },
        unitLabel: { en: "", ja: "" }
      };
    }

    return {
      format: "visual",
      promptText: {
        en: `Use long division to calculate: ${dividend} ÷ ${divisor}`,
        ja: `わり算の筆算で 計算しましょう： ${dividend} ÷ ${divisor}`
      },
      visualizerType: "HissanGridVisualizer",
      visualizerProps: { topNumber: dividend, bottomNumber: divisor, operator: "÷", mode: "division" },
      inputMode: "single_number",
      expected: { answer: quotient },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    if (expected.quotient !== undefined) {
      return {
        isCorrect:
          Number(userResponse?.quotient) === Number(expected.quotient) &&
          Number(userResponse?.remainder ?? 0) === Number(expected.remainder)
      };
    }
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Repeat the 4 Japanese long-division steps: Tateru (Estimate quotient) → Kakeru (Multiply) → Hiku (Subtract) → Orosu (Bring down)!",
      ja: "わり算の筆算は「①たてる → ②かける → ③ひく → ④おろす」の4ステップをくり返します。"
    },
    goldenRule: {
      en: "Tateru (Estimate) → Kakeru (Multiply) → Hiku (Subtract) → Orosu (Bring down)",
      ja: "「たてる・かける・ひく・おろす」のリズムで計算！"
    },
    steps: [
      {
        title: { en: "Step 1: Round the 2-digit divisor to estimate the quotient", ja: "ステップ1：わる数をがい数にして商の見当をつける" },
        text: { en: "For 84 ÷ 21, think of 21 as 20: 80 ÷ 20 = 4!", ja: "84 ÷ 21 なら、21を「20」とみて 80 ÷ 20 = 4 と見当をつけます。" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 96 ÷ 16", ja: "96 ÷ 16 の計算" },
      correctEquation: { en: "16 × 6 = 96 → Answer: 6", ja: "16 × 6 = 96 → こたえ：6" },
      commonMistake: { en: "If the product is bigger than the dividend, lower your estimated quotient by 1!", ja: "かけた数がわられる数より大きくなったら、商を1つ小さくしよう！" }
    }
  }
};

export const G4_OrderOfOperations = {
  id: "G4_ORDER_OF_OPERATIONS",
  grade: 4,
  domain: "A",
  title: {
    en: "G4-A3: Order of Operations & Parentheses (Keisan no Kimari)",
    ja: "計算のきまり・かっこ（）を使った式"
  },
  subtitle: {
    en: "Parentheses first, × and ÷ before + and -, and mental math shortcuts",
    ja: "（）の中が先・かけ算とわり算はたし算やひき算より先！"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const useParen = Math.random() > 0.5;
    const a = Math.floor(Math.random() * 12) + 8;
    const b = Math.floor(Math.random() * 6) + 2;
    const c = Math.floor(Math.random() * 5) + 2;

    if (useParen) {
      const ans = (a + b) * c;
      return {
        format: "numeric",
        promptText: {
          en: `Watch the parentheses! Calculate: (${a} + ${b}) × ${c}`,
          ja: `計算の順番に 気をつけて 計算しましょう： (${a} + ${b}) × ${c}`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: ans },
        unitLabel: { en: "", ja: "" }
      };
    }

    const ans = a + b * c;
    return {
      format: "numeric",
      promptText: {
        en: `Watch the order of operations! Calculate: ${a} + ${b} × ${c}`,
        ja: `計算の順番に 気をつけて 計算しましょう： ${a} + ${b} × ${c}`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: ans },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Always calculate inside parentheses ( ) first! Next do Multiplication (×) and Division (÷), and finally Addition (+) and Subtraction (-).",
      ja: "①（）の中を一番先に計算する → ②×や÷を先に計算する → ③＋や−を計算する、という世界共通のルールです！"
    },
    goldenRule: {
      en: "1st: ( Parentheses )  →  2nd: × and ÷  →  3rd: + and -",
      ja: "①かっこ（）の中 → ②かけ算・わり算 → ③たし算・ひき算"
    },
    steps: [
      {
        title: { en: "Step 1: Spot any ( ) or × / ÷", ja: "ステップ1：先に計算する部分に下線をひく" },
        text: { en: "In 10 + 4 × 3, calculate 4 × 3 = 12 BEFORE adding 10!", ja: "10 + 4 × 3 では、4 × 3 = 12 を先に計算してから 10 をたします。" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 20 - 3 × 5", ja: "20 - 3 × 5 の計算" },
      correctEquation: { en: "20 - 15 = 5", ja: "20 - 15 = 5" },
      commonMistake: { en: "Do NOT do 20 - 3 = 17 first! Multiplication always goes before subtraction.", ja: "左から20 - 3 = 17 を先に計算しないように気をつけよう！" }
    }
  }
};

export const G4_DecimalsMixedFractions = {
  id: "G4_DECIMALS_MIXED_FRACTIONS",
  grade: 4,
  domain: "A",
  title: {
    en: "G4-A4: Decimal ×/÷ Whole Numbers & Improper/Mixed Fractions",
    ja: "小数×整数・小数÷整数・仮分数と帯分数"
  },
  subtitle: {
    en: "Multiply/divide decimals by integers and convert improper fractions (仮分数)",
    ja: "小数の筆算と、真分数・仮分数（かぶんすう）・帯分数（たいぶんすう）"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const isFrac = Math.random() > 0.5;
    if (isFrac) {
      const den = Math.floor(Math.random() * 5) + 3; // 3..7
      const whole = Math.floor(Math.random() * 3) + 1;
      const rem = Math.floor(Math.random() * (den - 1)) + 1;
      const improperNum = whole * den + rem;

      return {
        format: "visual",
        promptText: {
          en: `Convert the mixed number ${whole} and ${rem}/${den} into an improper fraction (□/${den}). Enter the top numerator!`,
          ja: `帯分数「${whole} と ${rem}/${den}」を 仮分数「□/${den}」に なおしたとき、□に入る 分子は いくつですか？`
        },
        visualizerType: "FractionBarVisualizer",
        visualizerProps: { numerator: rem, denominator: den },
        inputMode: "single_number",
        expected: { answer: improperNum },
        unitLabel: { en: `/${den}`, ja: `/${den}` }
      };
    }

    const tenths = Math.floor(Math.random() * 35) + 12;
    const mult = Math.floor(Math.random() * 6) + 2;
    const dec = (tenths / 10).toFixed(1);
    const ans = Number(((tenths * mult) / 10).toFixed(1));
    return {
      format: "numeric",
      promptText: {
        en: `Multiply the decimal by the whole number: ${dec} × ${mult}`,
        ja: `小数の かけ算を しましょう： ${dec} × ${mult}`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: ans },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "To convert a Mixed Number (帯分数) to an Improper Fraction (仮分数), multiply the whole number by the denominator and add the numerator!",
      ja: "帯分数を仮分数になおすときは「（整数 × 分母）＋ 分子」が新しい分子になります。"
    },
    goldenRule: {
      en: "Mixed → Improper:  W and a/b = (W × b + a) / b",
      ja: "帯分数→仮分数： 分子 ＝ 整数 × 分母 ＋ 分子"
    },
    steps: [
      {
        title: { en: "Step 1: Multiply Whole × Denominator", ja: "ステップ1：整数と分母をかける" },
        text: { en: "In 2 and 3/5, 2 wholes equal 2 × 5 = 10 fifths.", ja: "2と3/5 なら、整数の2は 1/5 が 2×5＝10こ分です。" }
      },
      {
        title: { en: "Step 2: Add the numerator", ja: "ステップ2：もとの分子をたす" },
        text: { en: "10 + 3 = 13, so 2 and 3/5 = 13/5!", ja: "10 + 3 = 13 なので、仮分数にすると 13/5 です！" }
      }
    ],
    workedExample: {
      problem: { en: "Convert 3 and 1/4 to an improper fraction.", ja: "3と1/4 を仮分数になおすと？" },
      correctEquation: { en: "(3 × 4 + 1) / 4 = 13/4", ja: "(3 × 4 + 1) / 4 = 13/4" },
      commonMistake: { en: "Multiply by the denominator, not the numerator!", ja: "整数には「分母」をかけてから「分子」をたそう！" }
    }
  }
};

export const G4_AnglesQuadsCubeNets = {
  id: "G4_ANGLES_QUADS_CUBE_NETS",
  grade: 4,
  domain: "B",
  title: {
    en: "G4-B1: Angles, Parallelograms, Rhombuses & 3D Cube Nets",
    ja: "角の大きさ・垂直と平行・平行四辺形とひし形・展開図"
  },
  subtitle: {
    en: "Right angle = 90°, straight line = 180°, full turn = 360°, and quadrilateral angles",
    ja: "1直角＝90°、半回転＝180°、1回転＝360°、平行四辺形と展開図"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const known = (Math.floor(Math.random() * 11) + 3) * 10; // 30..130
    const supplement = 180 - known;
    return {
      format: "visual",
      promptText: {
        en: `A straight line is 180°. If one angle on the straight line is ${known}°, how many degrees is the remaining angle?`,
        ja: `直線（半回転）の 角度は 180° です。片方の 角が ${known}° のとき、のこりの 角は 何度（°）ですか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "angle", angle: known, label: `${known}°` },
      inputMode: "single_number",
      expected: { answer: supplement },
      unitLabel: { en: "° (degrees)", ja: "度（°）" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "1 right angle (直角) = 90°, 2 right angles (straight line) = 180°, 4 right angles (full circle) = 360°. In a parallelogram, opposite sides and opposite angles are equal!",
      ja: "1直角＝90°、2直角（直線）＝180°、4直角（1周）＝360°です。平行四辺形は向かいあう辺の長さと向かいあう角の大きさが等しい四角形です。"
    },
    goldenRule: {
      en: "1 Right Angle = 90° | Straight Line = 180° | Full Turn = 360°",
      ja: "1直角＝90° ／ 半回転（直線）＝180° ／ 1回転＝360°"
    },
    steps: [
      {
        title: { en: "Step 1: Subtract the known angle from 180° or 90°", ja: "ステップ1：180°や90°からわかっている角度をひく" },
        text: { en: "When two angles form a straight line, they add up to 180°.", ja: "直線にならんだ2つの角をたすと180°になるので、180°からひき算します。" }
      }
    ],
    workedExample: {
      problem: { en: "Find the angle supplementary to 65° on a straight line.", ja: "直線（180°）から65°をとると残りは何度？" },
      correctEquation: { en: "180° - 65° = 115°", ja: "180 - 65 = 115（こたえ：115°）" },
      commonMistake: { en: "Check carefully when reading a protractor whether the angle is acute (<90°) or obtuse (>90°).", ja: "分度器の目盛りを読むときは、90°より小さいか大きいかを先に確認しよう！" }
    }
  }
};

export const G4_AreaUnits = {
  id: "G4_AREA_UNITS",
  grade: 4,
  domain: "C",
  title: {
    en: "G4-C1: Area of Rectangles, Squares & Large Units (cm², m², a, ha)",
    ja: "面積（長方形と正方形・cm²・m²・a・ha・km²）"
  },
  subtitle: {
    en: "Area = Length × Width, compound shapes, and 1 m² = 10,000 cm²",
    ja: "たて×よこ・複合図形の面積・アール(a)とヘクタール(ha)"
  },
  defaultConfig: {
    maxSide: 15
  },
  overrideSchema: [
    {
      key: "maxSide",
      label: { en: "Max Side Length", ja: "辺の最大の長さ" },
      type: "slider",
      min: 8,
      max: 30,
      step: 1
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const maxS = Number(config.maxSide) || 15;
    const w = Math.floor(Math.random() * (maxS - 3)) + 4;
    const h = Math.floor(Math.random() * (maxS - 3)) + 3;
    return {
      format: "visual",
      promptText: {
        en: `Find the area (面積) of a rectangle with width ${w} cm and height ${h} cm.`,
        ja: `たて ${h}cm、よこ ${w}cm の 長方形の 面積（めんせき）は 何cm² ですか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "rectangle", width: w, height: h, unit: "cm" },
      inputMode: "single_number",
      expected: { answer: w * h },
      unitLabel: { en: "cm²", ja: "cm²" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Area measures how many 1×1 unit squares fit inside a shape. Watch out for area unit conversions: 1 m² = 100 cm × 100 cm = 10,000 cm²!",
      ja: "長方形の面積＝「たて×よこ」、正方形の面積＝「一辺×一辺」です。1m＝100cmなので、1m²＝10000cm²になります！"
    },
    goldenRule: {
      en: "Rectangle Area = Height × Width | 1 a = 100 m² | 1 ha = 10,000 m²",
      ja: "長方形の面積 ＝ たて × よこ ／ 1a＝100m² ／ 1ha＝10000m²"
    },
    steps: [
      {
        title: { en: "Step 1: Make sure both sides use the same unit", ja: "ステップ1：たてとよこの単位がそろっているか確認する" },
        text: { en: "Multiply height × width to get the area in square units.", ja: "たての長さとよこの長さをかけ算します。" }
      }
    ],
    workedExample: {
      problem: { en: "A rectangle has area 48 cm² and height 6 cm. What is its width?", ja: "面積が48cm²で、たてが6cmの長方形のよこの長さは？" },
      correctEquation: { en: "48 ÷ 6 = 8 cm", ja: "48 ÷ 6 = 8cm" },
      commonMistake: { en: "Don't confuse Area (width × height) with Perimeter (2 × width + 2 × height)!", ja: "面積（たて×よこ）と、まわりの長さ（たて2本＋よこ2本）をまぜないように注意！" }
    }
  }
};

export const G4_LineGraphs2x2Tables = {
  id: "G4_LINE_GRAPHS_2X2_TABLES",
  grade: 4,
  domain: "D",
  title: {
    en: "G4-D1: Line Graphs & 2×2 Contingency Tables",
    ja: "折れ線グラフと二次元表（変化の様子・表の穴うめ）"
  },
  subtitle: {
    en: "Analyze temperature changes and solve missing cells in two-way tables",
    ja: "折れ線グラフの傾きと、二次元表（2×2の表）の推理"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const t1 = Math.floor(Math.random() * 8) + 12;
    const t2 = t1 + Math.floor(Math.random() * 7) + 3;
    const t3 = t2 + Math.floor(Math.random() * 6) + 2;
    const bars = [
      { label: { en: "9:00", ja: "午前9時" }, value: t1 },
      { label: { en: "12:00", ja: "正午12時" }, value: t2 },
      { label: { en: "14:00", ja: "午後2時" }, value: t3 }
    ];
    return {
      format: "visual",
      promptText: {
        en: `The chart shows temperatures at 9:00 (${t1}°C), 12:00 (${t2}°C), and 14:00 (${t3}°C). By how many degrees did the temperature rise from 9:00 to 14:00?`,
        ja: `午前9時の気温は ${t1}°C、午後2時の気温は ${t3}°C でした。午前9時から 午後2時までに 気温は 何度 上がりましたか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "bar_chart", bars },
      inputMode: "single_number",
      expected: { answer: t3 - t1 },
      unitLabel: { en: "°C", ja: "度（°C）" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Line graphs (折れ線グラフ) show how values change over time. The steeper the line, the faster the change!",
      ja: "折れ線グラフは、時間とともに数がどう変わったかを表します。線の傾きが急なところほど、大きく変化しています。"
    },
    goldenRule: {
      en: "Amount of Change = (Later Value) - (Earlier Value)",
      ja: "変化した量 ＝「あとの数」−「前の数」"
    },
    steps: [
      {
        title: { en: "Step 1: Read the values at the two times", ja: "ステップ1：2つの時刻のメモリを読む" },
        text: { en: "Subtract the starting value from the ending value.", ja: "あとの時刻の値から、前の時刻の値をひきます。" }
      }
    ],
    workedExample: {
      problem: { en: "Temperature rose from 14°C at 9:00 to 23°C at 13:00. Rise?", ja: "14°Cから23°Cになりました。何度上がりましたか？" },
      correctEquation: { en: "23 - 14 = 9°C", ja: "23 - 14 = 9（こたえ：9度）" },
      commonMistake: { en: "Watch for the wavy 'snip line' (波線) on the vertical axis that skips unused lower numbers!", ja: "グラフの下に「波線（〜）」があるときは、途中が省略されているので1目盛りの大きさに注意！" }
    }
  }
};
