// /src/modules/grade6/G6_Modules.js
// Complete Grade 6 Curriculum Matrix:
// G6-A1: Fraction Multiplication, Division & Reciprocals (分数のかけ算とわり算・逆数)
// G6-B1: Symmetry, Circle Area, Prism/Cylinder Volume & Scale Drawings (対称な図形・円の面積・角柱と円柱の体積)
// G6-C1: Algebraic Letters (x, y), Direct/Inverse Proportion, Ratios (a:b) & Speed (文字と式・比例・比・速さ)
// G6-D1: Mean/Median/Mode, Histograms & Combinatorics (代表値・場合の数・並べ方と組み合わせ)

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

export const G6_FractionMultDiv = {
  id: "G6_FRACTION_MULT_DIV",
  grade: 6,
  domain: "A",
  title: {
    en: "G6-A1: Fraction Multiplication, Division & Reciprocals",
    ja: "分数のかけ算とわり算（逆数・途中約分）"
  },
  subtitle: {
    en: "Multiply numerators & denominators, or flip the divisor (逆数 / Gyakusū) to divide",
    ja: "分母同士・分子同士をかける計算と、逆数（ぎゃくすう）を使ったわり算"
  },
  defaultConfig: {
    operation: "mixed" // "mult" | "div" | "mixed"
  },
  overrideSchema: [
    {
      key: "operation",
      label: { en: "Operation Type", ja: "計算の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Multiply & Divide Mixed", ja: "かけ算・わり算ミックス" } },
        { value: "mult", label: { en: "Fraction Multiplication Only (×)", ja: "分数のかけ算のみ" } },
        { value: "div", label: { en: "Fraction Division Only (÷)", ja: "分数のわり算のみ" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const isDiv =
      config.operation === "div" || (config.operation === "mixed" && Math.random() > 0.5);

    const n1 = Math.floor(Math.random() * 4) + 1;
    const d1 = Math.floor(Math.random() * 4) + n1 + 1;
    const n2 = Math.floor(Math.random() * 4) + 1;
    const d2 = Math.floor(Math.random() * 4) + n2 + 1;

    const rawNum = isDiv ? n1 * d2 : n1 * n2;
    const rawDen = isDiv ? d1 * n2 : d1 * d2;
    const g = gcd(rawNum, rawDen);
    const expNum = rawNum / g;
    const expDen = rawDen / g;
    const op = isDiv ? "÷" : "×";

    return {
      format: "visual",
      promptText: {
        en: `Calculate and simplify to lowest terms: ${n1}/${d1} ${op} ${n2}/${d2}`,
        ja: `つぎの 分数の 計算を しましょう（約分して答えよう）： ${n1}/${d1} ${op} ${n2}/${d2}`
      },
      visualizerType: "FractionBarVisualizer",
      visualizerProps: { numerator: n1, denominator: d1, secondNumerator: n2, secondDenominator: d2 },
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
        en: `Simplest form: ${expected.numerator}/${expected.denominator}`,
        ja: `ただしいこたえ： ${expected.numerator}/${expected.denominator}`
      }
    };
  },
  dictionary: {
    summary: {
      en: "To multiply fractions, multiply top × top and bottom × bottom (cross-canceling first!). To divide by a fraction, multiply by its Reciprocal (逆数 — flip top and bottom)!",
      ja: "分数のかけ算は「分母どうし・分子どうし」をかけます。分数のわり算は、わる数の分母と分子をひっくり返した「逆数（ぎゃくすう）」をかけます！"
    },
    goldenRule: {
      en: "(a/b) × (c/d) = (a×c)/(b×d)  |  (a/b) ÷ (c/d) = (a/b) × (d/c)",
      ja: "わり算は「わる数を逆数（上下逆）にしてかける」！"
    },
    steps: [
      {
        title: { en: "Step 1: Flip the second fraction if dividing", ja: "ステップ1：わり算なら「÷のうしろ」を逆数にして×に直す" },
        text: { en: "Never flip the first fraction — only flip the divisor after ÷!", ja: "ひっくり返すのはかならず「÷のうしろの分数」だけです。" }
      },
      {
        title: { en: "Step 2: Cross-cancel (Tochū-yakubun) before multiplying", ja: "ステップ2：かける前に斜めに途中約分する" },
        text: { en: "Simplifying before multiplying keeps the numbers small and fast!", ja: "かける前に約分（途中約分）すると、数が大きくならずミスがなくなります！" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 2/3 ÷ 4/9", ja: "2/3 ÷ 4/9 の計算" },
      correctEquation: { en: "2/3 × 9/4 = 3/2", ja: "2/3 × 9/4 ＝ 途中約分して 3/2" },
      commonMistake: { en: "Only flip the fraction AFTER the ÷ sign, never the first fraction!", ja: "わられる数（前の分数）をひっくり返さないように注意しよう！" }
    }
  }
};

export const G6_SymmetryCirclePrismScale = {
  id: "G6_SYMMETRY_CIRCLE_PRISM_SCALE",
  grade: 6,
  domain: "B",
  title: {
    en: "G6-B1: Symmetry, Circle Area & Prism/Cylinder Volume",
    ja: "対称な図形・円の面積（r×r×3.14）・角柱と円柱の体積"
  },
  subtitle: {
    en: "Line/point symmetry, Circle Area = r × r × 3.14, and Volume = Base Area × Height",
    ja: "線対称と点対称・円の面積（半径×半径×3.14）・底面積×高さ"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const isCircleArea = Math.random() > 0.45;
    if (isCircleArea) {
      const radii = [2, 3, 4, 5, 10];
      const r = radii[Math.floor(Math.random() * radii.length)];
      const area = Number((r * r * 3.14).toFixed(2));
      return {
        format: "visual",
        promptText: {
          en: `Find the area (面積) of a circle with radius ${r} cm. (Use π = 3.14)`,
          ja: `半径が ${r}cm の 円の 面積は 何cm² ですか？（円周率は 3.14 とします）`
        },
        visualizerType: "GeometryCanvasVisualizer",
        visualizerProps: { shape: "circle", radius: r, unit: "cm" },
        inputMode: "single_number",
        expected: { answer: area },
        unitLabel: { en: "cm²", ja: "cm²" }
      };
    }

    const baseArea = (Math.floor(Math.random() * 8) + 4) * 5;
    const height = Math.floor(Math.random() * 8) + 4;
    return {
      format: "visual",
      promptText: {
        en: `A triangular prism (三角柱) has a base area (底面積) of ${baseArea} cm² and a height of ${height} cm. What is its volume?`,
        ja: `底面積が ${baseArea}cm²、高さが ${height}cm の 角柱の 体積は 何cm³ ですか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "triangle", base: baseArea, height, unit: "cm" },
      inputMode: "single_number",
      expected: { answer: baseArea * height },
      unitLabel: { en: "cm³", ja: "cm³" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Math.abs(Number(userResponse?.answer) - Number(expected?.answer)) < 0.02 };
  },
  dictionary: {
    summary: {
      en: "Circle Area = Radius × Radius × 3.14. And the volume of ANY prism or cylinder is Base Area (底面積) × Height!",
      ja: "円の面積＝「半径 × 半径 × 3.14」です。また、角柱や円柱の体積は「底面積 × 高さ」で求められます。"
    },
    goldenRule: {
      en: "Circle Area = r × r × 3.14  |  Prism/Cylinder Volume = Base Area × Height",
      ja: "円の面積 ＝ 半径 × 半径 × 3.14 ／ 角柱・円柱の体積 ＝ 底面積 × 高さ"
    },
    steps: [
      {
        title: { en: "Step 1: Multiply Radius × Radius first", ja: "ステップ1：まず「半径×半径」を計算する" },
        text: { en: "If r = 5 cm, 5 × 5 = 25, then 25 × 3.14 = 78.5 cm²!", ja: "半径5cmなら 5 × 5 = 25 を先に計算してから 3.14 をかけると楽です。" }
      }
    ],
    workedExample: {
      problem: { en: "Find the area of a circle with radius 10 cm.", ja: "半径10cmの円の面積は？" },
      correctEquation: { en: "10 × 10 × 3.14 = 314 cm²", ja: "10 × 10 × 3.14 = 314cm²" },
      commonMistake: { en: "Don't do Radius × 2 × 3.14 (that's Circumference, not Area)!", ja: "「半径×2×3.14」は円周の長さ！面積は「半径×半径×3.14」だよ！" }
    }
  }
};

export const G6_AlgebraProportionSpeed = {
  id: "G6_ALGEBRA_PROPORTION_SPEED",
  grade: 6,
  domain: "C",
  title: {
    en: "G6-C1: Algebra (x, y), Ratios (a:b), Proportion & Speed (Hayasa)",
    ja: "文字と式（x, y）・比（a:b）・比例と反比例・速さ（み・は・じ）"
  },
  subtitle: {
    en: "Speed / Distance / Time (みはじ), equivalent ratios, and solving for x",
    ja: "速さ・道のり・時間（みはじ／はじき）と、等しい比の値"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const type = Math.floor(Math.random() * 2);
    if (type === 0) {
      const speed = (Math.floor(Math.random() * 7) + 4) * 10; // 40..100 km/h
      const time = Math.floor(Math.random() * 4) + 2; // 2..5 hours
      const dist = speed * time;
      return {
        format: "written_story",
        promptText: {
          en: `A train travels ${dist} km in ${time} hours at a constant speed. What is its speed in km per hour (時速)?`,
          ja: `${dist}km の 道のりを ${time}時間で 走る 電車の 速さは、時速（じそく）何km ですか？`
        },
        visualizerType: "DoubleNumberLineVisualizer",
        visualizerProps: {
          topUnit: { en: "Distance (km)", ja: "道のり(km)" },
          bottomUnit: { en: "Time (hr)", ja: "時間(時間)" },
          baseValue: "?",
          comparedValue: dist,
          ratioValue: time
        },
        inputMode: "single_number",
        expected: { answer: speed },
        unitLabel: { en: "km/h", ja: "km" }
      };
    }

    const a = Math.floor(Math.random() * 4) + 2;
    const b = Math.floor(Math.random() * 4) + 3;
    const k = Math.floor(Math.random() * 5) + 2;
    return {
      format: "numeric",
      promptText: {
        en: `Find the value of x in the equivalent ratio: ${a} : ${b} = ${a * k} : x`,
        ja: `等しい比の 式で、x に あてはまる 数を もとめましょう： ${a} : ${b} ＝ ${a * k} : x`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: b * k },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Remember the Mihaji (み・は・じ) circle for Speed: Distance (道のり) = Speed (速さ) × Time (時間). For ratios a : b, multiplying both terms by the same number keeps the ratio equal!",
      ja: "「み（道のり）・は（速さ）・じ（時間）」の法則をおぼえよう！また、比 a:b は両方に同じ数をかけてもわっても等しい比になります。"
    },
    goldenRule: {
      en: "Speed = Distance ÷ Time  |  Distance = Speed × Time  |  Time = Distance ÷ Speed",
      ja: "速さ＝道のり÷時間 ／ 道のり＝速さ×時間 ／ 時間＝道のり÷速さ"
    },
    steps: [
      {
        title: { en: "Step 1: Check units (km/h vs m/min vs m/sec)", ja: "ステップ1：時速・分速・秒速の単位をかくにんする" },
        text: { en: "Divide total distance by time to find distance traveled in 1 unit of time.", ja: "「1時間あたり（時速）」「1分あたり（分速）」に進む道のりをわり算で出します。" }
      }
    ],
    workedExample: {
      problem: { en: "180 km in 3 hours. What is the speed?", ja: "3時間で180km進む車の時速は？" },
      correctEquation: { en: "180 ÷ 3 = 60 km/h", ja: "180 ÷ 3 = 時速60km" },
      commonMistake: { en: "Make sure time and speed use matching units (hours with km/h, minutes with m/min)!", ja: "時間と速さの単位（時・分・秒）がそろっているかかならずチェックしよう！" }
    }
  }
};

export const G6_StatsAndCombinatorics = {
  id: "G6_STATS_AND_COMBINATORICS",
  grade: 6,
  domain: "D",
  title: {
    en: "G6-D1: Mean/Median/Mode, Histograms & Combinatorics (Baai no Kazu)",
    ja: "データの調べ方（中央値・最頻値）と場合の数（並べ方・組み合わせ）"
  },
  subtitle: {
    en: "Permutations (並べ方), Combinations (組み合わせ), and statistical measures",
    ja: "樹形図（じゅけいず）を使った並べ方・組み合わせと、代表値"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const isPerm = Math.random() > 0.45;
    if (isPerm) {
      const n = Math.floor(Math.random() * 2) + 3; // 3 or 4
      const ans = n === 3 ? 6 : 24;
      return {
        format: "written_story",
        promptText: {
          en: `There are ${n} runners in a relay team. In how many different orders (並べ方) can all ${n} runners be arranged from 1st to ${n}th?`,
          ja: `${n}人の 選手が リレーを 走ります。1走から ${n}走までの 走る順番（並べ方）は ぜんぶで 何通り ありますか？`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: ans },
        unitLabel: { en: "ways", ja: "通り" }
      };
    }

    const total = Math.floor(Math.random() * 3) + 4; // 4, 5, or 6 flavors
    const pairsCount = (total * (total - 1)) / 2;
    return {
      format: "written_story",
      promptText: {
        en: `There are ${total} different ice cream flavors. If you choose 2 different flavors for a double cone (order doesn't matter / 組み合わせ), how many combinations are possible?`,
        ja: `${total}種類の アイスクリームから、ちがう 2種類を えらぶ 組み合わせは ぜんぶで 何通り ありますか？`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: pairsCount },
      unitLabel: { en: "combinations", ja: "通り" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Carefully distinguish between Permutations (並べ方 — where order AB vs BA matters) and Combinations (組み合わせ — where AB and BA are the same pair)!",
      ja: "順番が関係ある「並べ方」と、順番が関係ない「組み合わせ」のちがいに気をつけて樹形図（じゅけいず）をかこう！"
    },
    goldenRule: {
      en: "Order Matters (並べ方): 3 items = 3×2×1 = 6 ways | Order Doesn't Matter (組み合わせ): Divide out duplicates!",
      ja: "並べ方（順序あり）と、組み合わせ（順序なし・ダブりを消す）を区別しよう！"
    },
    steps: [
      {
        title: { en: "Step 1: Draw an organized Tree Diagram (Jushizu)", ja: "ステップ1：落ちや重なりがないように樹形図をかく" },
        text: { en: "Start with A first, then B, then C in alphabetical/numerical order.", ja: "Aから順番に枝わかれの図（樹形図）をかくと、かぞえもれがなくなります。" }
      }
    ],
    workedExample: {
      problem: { en: "Choose 2 out of 4 teams (A, B, C, D) to play a match.", ja: "A, B, C, Dの4チームが総当たり戦をすると全部で何試合？" },
      correctEquation: { en: "(A-B, A-C, A-D), (B-C, B-D), (C-D) = 6 matches", ja: "3 + 2 + 1 = 6試合（4×3÷2＝6通り）" },
      commonMistake: { en: "Don't count A vs B and B vs A as two different matches in a combination problem!", ja: "「A対B」と「B対A」は同じ試合なので、2回かぞえないように気をつけよう！" }
    }
  }
};
