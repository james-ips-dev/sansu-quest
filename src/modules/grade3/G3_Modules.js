// /src/modules/grade3/G3_Modules.js
// Complete Grade 3 Curriculum Matrix:
// G3-A1: Large Numbers to 100 Million (一億までの数)
// G3-A2: Multi-Digit Vertical Multiplication (かけ算の筆算)
// G3-A3: Division with Remainders & Kiriage/Kirisute Story Problems (あまりのあるわり算)
// G3-A4: Decimals (0.1) & Like-Denominator Fractions (小数と分数)
// G3-B1: Isosceles & Equilateral Triangles, Circles & Spheres (二等辺三角形・正三角形・円と球)
// G3-C1: Distance (km) & Mass (g, kg, t) (道のりと距離・重さ)
// G3-D1: Bar Graphs & Two-Way Tables (棒グラフと表)

export const G3_LargeNumbers100M = {
  id: "G3_LARGE_NUMBERS_100M",
  grade: 3,
  domain: "A",
  title: {
    en: "G3-A1: Large Numbers to 100 Million (Man & Oku)",
    ja: "一億までの数（万の位・10倍・100倍・10でわった数）"
  },
  subtitle: {
    en: "Japanese myriad groupings (万 = 10,000) and multiplying/dividing by 10 or 100",
    ja: "一万の位〜一億の位・10倍や100倍した数・10でわった数"
  },
  defaultConfig: {
    problemStyle: "mixed"
  },
  overrideSchema: [],
  generateProblem() {
    const isScale = Math.random() > 0.45;
    if (isScale) {
      const base = (Math.floor(Math.random() * 85) + 12) * 10;
      const mult = Math.random() > 0.35 ? 10 : 100;
      return {
        format: "numeric",
        promptText: {
          en: `What is ${base} multiplied by ${mult} (${mult} times as much)?`,
          ja: `${base} を ${mult}倍 した 数は いくつですか？`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: base * mult },
        unitLabel: { en: "", ja: "" }
      };
    }

    const man = Math.floor(Math.random() * 8) + 2;
    const sen = Math.floor(Math.random() * 9) + 1;
    const ans = man * 10000 + sen * 1000;
    return {
      format: "numeric",
      promptText: {
        en: `Write in digits: ${man} ten-thousands (${man}万 / man) and ${sen} thousands (${sen}千 / sen).`,
        ja: `数字で かきましょう： ${man}万 ${sen}千`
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
      en: "In Japanese math, large numbers group every 4 digits: 1万 (Man) = 10,000, and 10,000万 = 1億 (Oku = 100,000,000). Multiplying by 10 shifts digits left and adds a 0!",
      ja: "日本の大きな数は4けたごとに区切ります（一・十・百・千・万）。10倍すると位が1つ上がり右に0が1つつきます。"
    },
    goldenRule: {
      en: "1万 (Man) = 10,000 | ×10 adds one 0 | ×100 adds two 0s | ÷10 removes one 0",
      ja: "1万＝10000 ／ 10倍＝0が1つ増える ／ 10でわる＝0が1つ減る"
    },
    steps: [
      {
        title: { en: "Step 1: Count the zeros carefully", ja: "ステップ1：0の数をたしかめる" },
        text: { en: "1 Man has four zeros (10,000). Multiply by 10 by shifting one place left.", ja: "1万は0が4つ（10000）です。10倍なら0を1つふやします。" }
      }
    ],
    workedExample: {
      problem: { en: "What is 250 × 10?", ja: "250 を 10倍した数は？" },
      correctEquation: { en: "250 × 10 = 2500", ja: "250 × 10 = 2500" },
      commonMistake: { en: "Don't confuse 1万 (10,000) with 1,000!", ja: "「一万（10000）」の0の数（4こ）をまちがえないようにしよう！" }
    }
  }
};

export const G3_HissanMult = {
  id: "G3_HISSAN_MULT",
  grade: 3,
  domain: "A",
  title: {
    en: "G3-A2: Multi-Digit Vertical Multiplication (Hissan)",
    ja: "かけ算の筆算（2けた・3けた × 1けた・2けた）"
  },
  subtitle: {
    en: "Multiply 2- and 3-digit numbers using the vertical Hissan grid",
    ja: "筆算を使った (2・3けた)×(1・2けた) の計算"
  },
  defaultConfig: {
    digitsA: 2,
    digitsB: 1
  },
  overrideSchema: [
    {
      key: "digitsA",
      label: { en: "Top Number Digits (2 or 3 digits)", ja: "かけられる数のけた数（2〜3けた）" },
      type: "slider",
      min: 2,
      max: 3,
      step: 1
    },
    {
      key: "digitsB",
      label: { en: "Multiplier Digits (1 or 2 digits)", ja: "かける数のけた数（1〜2けた）" },
      type: "slider",
      min: 1,
      max: 2,
      step: 1
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const dA = Number(config.digitsA) || 2;
    const dB = Number(config.digitsB) || 1;
    const minA = Math.pow(10, dA - 1);
    const maxA = Math.pow(10, dA) - 1;
    const a = Math.floor(Math.random() * (maxA - minA + 1)) + minA;
    const b =
      dB === 1
        ? Math.floor(Math.random() * 8) + 2
        : Math.floor(Math.random() * 80) + 12;

    return {
      format: "visual",
      promptText: {
        en: `Use vertical Hissan multiplication to calculate: ${a} × ${b}`,
        ja: `筆算（ひっさん）で 計算しましょう： ${a} × ${b}`
      },
      visualizerType: "HissanGridVisualizer",
      visualizerProps: { topNumber: a, bottomNumber: b, operator: "×", mode: "vertical" },
      inputMode: "single_number",
      expected: { answer: a * b },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "In vertical multiplication, multiply from right to left (Ones first, then Tens, then Hundreds) and add any carried tens!",
      ja: "かけ算の筆算も一の位から順番にかけます。くり上がった数はつぎの位の答えにたします。"
    },
    goldenRule: {
      en: "Multiply Ones first → Carry to Tens → Multiply Tens + Add Carry",
      ja: "①一の位をかける → ②十の位をかけて、くり上がりをたす"
    },
    steps: [
      {
        title: { en: "Step 1: Multiply the Ones digit", ja: "ステップ1：一の位をかける" },
        text: { en: "In 43 × 6, first do 3 × 6 = 18. Write 8 and carry 1.", ja: "43 × 6 なら、まず 3 × 6 = 18。一の位に8を書き、1くり上げます。" }
      },
      {
        title: { en: "Step 2: Multiply the Tens digit and add the carry", ja: "ステップ2：十の位をかけて、くり上がりをたす" },
        text: { en: "Next do 4 × 6 = 24, plus the carried 1 = 25 → 258!", ja: "つぎに 4 × 6 = 24 に、くり上がった1をたして 25 → こたえは 258！" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 38 × 4", ja: "38 × 4 の筆算" },
      correctEquation: { en: "8×4=32 (carry 3), 3×4+3=15 → 152", ja: "8×4=32（3くり上がり）、3×4+3=15 → こたえ：152" },
      commonMistake: { en: "Multiply BEFORE adding the carried number (don't add the carry to the tens digit first!).", ja: "先にかけ算をしてから、あとでくり上がりの数をたそう！" }
    }
  }
};

export const G3_DivisionRemainders = {
  id: "G3_DIVISION_REMAINDERS",
  grade: 3,
  domain: "A",
  title: {
    en: "G3-A3: Division with Remainders (Amari & Kiriage/Kirisute)",
    ja: "あまりのあるわり算（あまり・1つ増やす・切りすてる文章題）"
  },
  subtitle: {
    en: "Quotient + Remainder drills up to 12×12 plus real-world rounding up/down stories",
    ja: "あまりのある計算（九九〜12×12対応）と「ベンチ・箱」「お買い物」の文章題"
  },
  defaultConfig: {
    maxDivisor: 9, // Overrideable up to 12!
    problemStyle: "mixed"
  },
  overrideSchema: [
    {
      key: "maxDivisor",
      label: { en: "Max Divisor & Quotient (9 for Kuku, 12 for 12×12)", ja: "わる数・商の最大値（9＝九九、12＝12×12対応）" },
      type: "slider",
      min: 6,
      max: 12,
      step: 1
    },
    {
      key: "problemStyle",
      label: { en: "Question Format", ja: "問題の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Mixed (Drills + Remainder Stories)", ja: "ミックス（計算＋文章題）" } },
        { value: "numeric", label: { en: "Quotient & Remainder Drills Only", ja: "計算問題（商とあまり）のみ" } },
        { value: "written_story", label: { en: "Round Up / Round Down Word Problems Only", ja: "文章題（ベンチ・買い物）のみ" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const maxD = Number(config.maxDivisor) || 9;
    const divisor = Math.floor(Math.random() * (maxD - 2)) + 3; // 3..maxD
    const quotient = Math.floor(Math.random() * (maxD - 1)) + 2;
    const remainder = Math.floor(Math.random() * (divisor - 1)) + 1;
    const dividend = divisor * quotient + remainder;

    const useStory =
      config.problemStyle === "written_story" ||
      (config.problemStyle === "mixed" && Math.random() > 0.5);

    if (useStory) {
      const isRoundUp = Math.random() > 0.45;
      if (isRoundUp) {
        return {
          format: "written_story",
          promptText: {
            en: `There are ${dividend} children. Each bench seats ${divisor} children. To make sure EVERY child gets a seat, how many benches are needed?`,
            ja: `${dividend}人の 子どもが います。1つの ながいすに ${divisor}人ずつ すわります。全員が すわるには、ながいすは 何きゃく いりますか？`
          },
          visualizerType: null,
          inputMode: "single_number",
          expected: { answer: quotient + 1 },
          hint: {
            en: `${dividend} ÷ ${divisor} = ${quotient} R ${remainder}. The remaining ${remainder} children also need 1 more bench!`,
            ja: `${dividend} ÷ ${divisor} = ${quotient} あまり ${remainder}。あまった ${remainder}人がすわるために、もう1きゃく必要だよ！`
          },
          unitLabel: { en: "benches", ja: "きゃく" }
        };
      } else {
        return {
          format: "written_story",
          promptText: {
            en: `You have ${dividend * 10} yen. Each notebook costs ${divisor * 10} yen. What is the maximum number of notebooks you can buy?`,
            ja: `${dividend * 10}円 持っています。1さつ ${divisor * 10}円の ノートは、何さつまで 買えますか？`
          },
          visualizerType: null,
          inputMode: "single_number",
          expected: { answer: quotient },
          hint: {
            en: `The leftover money isn't enough for another notebook, so round down!`,
            ja: `あまったお金では もう1さつ買えないので、商の ${quotient}さつ が答えです！`
          },
          unitLabel: { en: "notebooks", ja: "さつ" }
        };
      }
    }

    return {
      format: "numeric",
      promptText: {
        en: `Find the Quotient and Remainder: ${dividend} ÷ ${divisor}`,
        ja: `つぎの 計算をして、商（こたえ）と あまりを もとめましょう： ${dividend} ÷ ${divisor}`
      },
      visualizerType: null,
      inputMode: "quotient_and_remainder",
      expected: { quotient, remainder },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    if (expected.quotient !== undefined) {
      const qOk = Number(userResponse?.quotient) === Number(expected.quotient);
      const rOk = Number(userResponse?.remainder ?? 0) === Number(expected.remainder);
      return {
        isCorrect: qOk && rOk,
        feedback:
          qOk && rOk
            ? null
            : {
                en: `Correct answer: ${expected.quotient} R ${expected.remainder} (Remember: Remainder must be smaller than Divisor!)`,
                ja: `ただしいこたえ： ${expected.quotient} あまり ${expected.remainder} （あまりは わる数より小さくなるよ！）`
              }
      };
    }
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "In division with remainders, the Remainder must ALWAYS be smaller than the Divisor. In story problems, decide whether to add 1 more container for the remainder!",
      ja: "あまりのあるわり算では「あまり ＜ わる数」になります。文章題では、あまった分を入れるために「＋1」するかどうかを考えます。"
    },
    goldenRule: {
      en: "Remainder < Divisor | Check: (Divisor × Quotient) + Remainder = Dividend",
      ja: "あまり ＜ わる数 ／ たしかめ算： わる数 × 商 ＋ あまり ＝ わられる数"
    },
    steps: [
      {
        title: { en: "Step 1: Find the closest multiple without going over", ja: "ステップ1：わられる数をこえない一番近い九九をさがす" },
        text: { en: "For 23 ÷ 5, 5 × 4 = 20 is closest without going over 23.", ja: "23 ÷ 5 なら、23をこえない 5 × 4 = 20 を見つけます。" }
      },
      {
        title: { en: "Step 2: Subtract to find the remainder & check < divisor", ja: "ステップ2：ひき算してあまりを出し、わる数より小さいか確認" },
        text: { en: "23 - 20 = 3. Since 3 < 5, the answer is 4 R 3!", ja: "23 - 20 = 3。あまり3は わる数5より小さいのでバッチリ！" }
      }
    ],
    workedExample: {
      problem: { en: "26 children sit 4 per bench. How many benches so everyone sits?", ja: "26人が4人ずつベンチにすわります。全員すわるには何きゃくいる？" },
      correctEquation: { en: "26 ÷ 4 = 6 R 2 → 6 + 1 = 7 benches", ja: "26 ÷ 4 = 6 あまり 2 → 6 + 1 = 7きゃく" },
      commonMistake: { en: "If you only get 6 benches, the remaining 2 children have to stand!", ja: "6きゃくだと、あまった2人がすわれないから＋1して7きゃくにしよう！" }
    }
  }
};

export const G3_DecimalsAndFractions = {
  id: "G3_DECIMALS_AND_FRACTIONS",
  grade: 3,
  domain: "A",
  title: {
    en: "G3-A4: Decimals (0.1) & Like-Denominator Fractions",
    ja: "小数（0.1の位）と分数のたし算・ひき算"
  },
  subtitle: {
    en: "Tenths place decimals (2.6 + 1.8) and adding/subtracting fractions (3/7 + 2/7)",
    ja: "0.1のいくつ分・小数の計算と同分母分数の計算（3/7 + 2/7）"
  },
  defaultConfig: {
    mode: "mixed" // "decimal" | "fraction" | "mixed"
  },
  overrideSchema: [
    {
      key: "mode",
      label: { en: "Number Type", ja: "問題の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Decimals & Fractions Mixed", ja: "小数と分数ミックス" } },
        { value: "decimal", label: { en: "Decimals Only", ja: "小数のみ" } },
        { value: "fraction", label: { en: "Fractions Only", ja: "分数のみ" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const useFraction =
      config.mode === "fraction" || (config.mode === "mixed" && Math.random() > 0.5);

    if (useFraction) {
      const den = Math.floor(Math.random() * 5) + 5; // 5..9
      const n1 = Math.floor(Math.random() * (den - 3)) + 1;
      const n2 = Math.floor(Math.random() * (den - n1 - 1)) + 1;
      return {
        format: "visual",
        promptText: {
          en: `Add the fractions with the same denominator: ${n1}/${den} + ${n2}/${den}`,
          ja: `つぎの 分数の たし算を しましょう： ${n1}/${den} + ${n2}/${den}`
        },
        visualizerType: "FractionBarVisualizer",
        visualizerProps: { numerator: n1, denominator: den, secondNumerator: n2, secondDenominator: den },
        inputMode: "fraction",
        expected: { numerator: n1 + n2, denominator: den },
        unitLabel: { en: "", ja: "" }
      };
    }

    const aTenths = Math.floor(Math.random() * 35) + 12;
    const bTenths = Math.floor(Math.random() * 25) + 8;
    const a = (aTenths / 10).toFixed(1);
    const b = (bTenths / 10).toFixed(1);
    const ans = Number(((aTenths + bTenths) / 10).toFixed(1));

    return {
      format: "numeric",
      promptText: {
        en: `Calculate the decimal sum: ${a} + ${b}`,
        ja: `小数の たし算を しましょう： ${a} + ${b}`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: ans },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    if (expected.numerator !== undefined) {
      return {
        isCorrect:
          Number(userResponse?.numerator) === Number(expected.numerator) &&
          Number(userResponse?.denominator) === Number(expected.denominator),
        feedback: {
          en: `Correct fraction: ${expected.numerator}/${expected.denominator} (Keep the denominator ${expected.denominator} the same and add the numerators!)`,
          ja: `ただしいこたえ： ${expected.numerator}/${expected.denominator} （分母の ${expected.denominator} はそのままで、分子だけをたすよ！）`
        }
      };
    }
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Think of decimals as counts of 0.1 (e.g., 2.4 is twenty-four 0.1s). When adding fractions with the same denominator, add ONLY the top numerators!",
      ja: "小数は「0.1が何こ分」で考えます。分母が同じ分数のたし算・ひき算は、分母はそのままで上の「分子」だけを計算します。"
    },
    goldenRule: {
      en: "a/d + b/d = (a + b)/d  (NEVER add the denominators together!)",
      ja: "分母はそのまま！ 分子だけを たす・ひく！"
    },
    steps: [
      {
        title: { en: "Step 1: Keep the bottom denominator unchanged", ja: "ステップ1：下の数（分母）はそのまま書く" },
        text: { en: "In 2/7 + 3/7, both are sevenths (1/7 units), so the denominator stays 7.", ja: "2/7 + 3/7 は「1/7が2こと3こ」なので、分母は7のままです。" }
      },
      {
        title: { en: "Step 2: Add or subtract the top numerators", ja: "ステップ2：上の数（分子）をたす・ひく" },
        text: { en: "2 + 3 = 5, giving 5/7!", ja: "分子の 2 + 3 = 5 を計算して、こたえは 5/7！" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 3/8 + 4/8", ja: "3/8 + 4/8 の計算" },
      correctEquation: { en: "7/8", ja: "7/8" },
      commonMistake: { en: "Never write 7/16! The size of each slice is still 1/8.", ja: "分母までたして 7/16 にしないように注意しよう！" }
    }
  }
};

export const G3_TrianglesAndCircles = {
  id: "G3_TRIANGLES_AND_CIRCLES",
  grade: 3,
  domain: "B",
  title: {
    en: "G3-B1: Isosceles & Equilateral Triangles, Circles & Spheres",
    ja: "二等辺三角形・正三角形・円と球（半径と直径）"
  },
  subtitle: {
    en: "Radius (hankei), diameter (chokkei = 2 × radius), and triangle side properties",
    ja: "円の中心・半径（はんけい）と直径（ちょっけい）・三角形の辺と角"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const r = Math.floor(Math.random() * 9) + 3;
    const askDiameter = Math.random() > 0.4;
    if (askDiameter) {
      return {
        format: "visual",
        promptText: {
          en: `A circle has a radius (hankei) of ${r} cm. What is its diameter (chokkei)?`,
          ja: `半径（はんけい）が ${r}cm の 円が あります。この円の 直径（ちょっけい）は 何cm ですか？`
        },
        visualizerType: "GeometryCanvasVisualizer",
        visualizerProps: { shape: "circle", radius: r, unit: "cm" },
        inputMode: "single_number",
        expected: { answer: r * 2 },
        unitLabel: { en: "cm", ja: "cm" }
      };
    }

    const side = Math.floor(Math.random() * 8) + 4;
    return {
      format: "visual",
      promptText: {
        en: `An equilateral triangle (正三角形) has one side of ${side} cm. What is the total perimeter (all 3 sides combined)?`,
        ja: `1つの辺の長さが ${side}cm の 正三角形が あります。3つの辺の 長さの 合計は 何cm ですか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "triangle", base: side, height: side, unit: "cm" },
      inputMode: "single_number",
      expected: { answer: side * 3 },
      unitLabel: { en: "cm", ja: "cm" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "The diameter of a circle passes through the center and is always 2 times the radius. Equilateral triangles have 3 equal sides, and isosceles triangles have 2 equal sides.",
      ja: "円の「直径」は「半径 × 2」です。二等辺三角形は2つの辺が等しく、正三角形は3つの辺がすべて等しい三角形です。"
    },
    goldenRule: {
      en: "Diameter (直径) = Radius (半径) × 2  |  Radius = Diameter ÷ 2",
      ja: "直径 ＝ 半径 × 2 ／ 半径 ＝ 直径 ÷ 2"
    },
    steps: [
      {
        title: { en: "Step 1: Check whether you are given Radius or Diameter", ja: "ステップ1：「半径」か「直径」かを確かめる" },
        text: { en: "Radius goes from center to edge. Diameter goes all the way across through the center.", ja: "中心からまわりまでが「半径」、端から中心を通って反対の端までが「直径」です。" }
      }
    ],
    workedExample: {
      problem: { en: "A sphere fits snugly inside a 14 cm cube box. What is its radius?", ja: "一辺14cmの箱にぴったり入るボールの半径は何cm？" },
      correctEquation: { en: "Diameter = 14 cm → Radius = 14 ÷ 2 = 7 cm", ja: "直径が14cmなので、半径は 14 ÷ 2 = 7cm" },
      commonMistake: { en: "The width of the box is the DIAMETER, so divide by 2 for the radius!", ja: "箱のばばは「直径」と同じになるから、半径を求めるときは2でわろう！" }
    }
  }
};

export const G3_DistanceAndMass = {
  id: "G3_DISTANCE_AND_MASS",
  grade: 3,
  domain: "C",
  title: {
    en: "G3-C1: Distance (km, m) & Mass (g, kg, t)",
    ja: "道のりと距離（km・m）と重さ（g・kg・t）"
  },
  subtitle: {
    en: "1 km = 1,000 m, 1 kg = 1,000 g, 1 t = 1,000 kg conversions and route problems",
    ja: "1km=1000m、1kg=1000g、1t=1000kg の単位変換と重さの計算"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const isMass = Math.random() > 0.5;
    const whole = Math.floor(Math.random() * 4) + 1;
    const part = (Math.floor(Math.random() * 8) + 1) * 100 + 50;

    if (isMass) {
      return {
        format: "numeric",
        promptText: {
          en: `Convert to grams (g): ${whole} kg ${part} g = □ g (1 kg = 1000 g)`,
          ja: `グラム（g）に なおしましょう： ${whole}kg ${part}g ＝ □g`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: whole * 1000 + part },
        unitLabel: { en: "g", ja: "g" }
      };
    }

    return {
      format: "numeric",
      promptText: {
        en: `Convert to meters (m): ${whole} km ${part} m = □ m (1 km = 1000 m)`,
        ja: `メートル（m）に なおしましょう： ${whole}km ${part}m ＝ □m`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: whole * 1000 + part },
      unitLabel: { en: "m", ja: "m" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "The prefix 'kilo' (k) always means 1,000! So 1 km = 1,000 m and 1 kg = 1,000 g.",
      ja: "「k（キロ）」は1000倍という意味です！だから 1km＝1000m、1kg＝1000g になります。"
    },
    goldenRule: {
      en: "1 km = 1,000 m  |  1 kg = 1,000 g  |  1 t (ton) = 1,000 kg",
      ja: "1km ＝ 1000m ／ 1kg ＝ 1000g ／ 1t（トン）＝ 1000kg"
    },
    steps: [
      {
        title: { en: "Step 1: Multiply km or kg by 1,000", ja: "ステップ1：kmやkgを1000倍する" },
        text: { en: "Change 2 kg into 2,000 g, then add the remaining grams.", ja: "2kgなら2000gになおしてから、のこりのgをたします。" }
      }
    ],
    workedExample: {
      problem: { en: "Convert 3 km 80 m to meters.", ja: "3km 80m は何mですか？" },
      correctEquation: { en: "3000 + 80 = 3080 m", ja: "3000 + 80 = 3080m" },
      commonMistake: { en: "Watch out for 3 km 80 m = 3080 m (not 380 m!).", ja: "百の位が空いているときは「0」を書いて 3080m にしよう（380mにしないよう注意）！" }
    }
  }
};

export const G3_BarGraphsTables = {
  id: "G3_BAR_GRAPHS_TABLES",
  grade: 3,
  domain: "D",
  title: {
    en: "G3-D1: Bar Graphs & Two-Way Tables",
    ja: "棒グラフと表（目盛りの読み方・二次元表）"
  },
  subtitle: {
    en: "Read bar graphs with varied axis scales and complete summary tables",
    ja: "棒グラフの1目盛りの大きさと、たて・よこの合計表"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const a = (Math.floor(Math.random() * 6) + 3) * 5;
    const b = (Math.floor(Math.random() * 6) + 2) * 5;
    const c = (Math.floor(Math.random() * 6) + 4) * 5;
    const bars = [
      { label: { en: "Mon 月", ja: "月曜" }, value: a },
      { label: { en: "Tue 火", ja: "火曜" }, value: b },
      { label: { en: "Wed 水", ja: "水曜" }, value: c }
    ];
    return {
      format: "visual",
      promptText: {
        en: `The bar graph shows books borrowed over 3 days. How many books were borrowed altogether (${a} + ${b} + ${c})?`,
        ja: `棒グラフは 3日間に かりられた 本の冊数です。3日間の 合計は 何さつ ですか？（${a} + ${b} + ${c}）`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "bar_chart", bars },
      inputMode: "single_number",
      expected: { answer: a + b + c },
      unitLabel: { en: "books", ja: "さつ" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Always check how much 1 small tick mark represents on a bar graph (1, 2, 5, or 10)!",
      ja: "棒グラフを読むときは、まず「1目盛りがいくつを表しているか」をたしかめます。"
    },
    goldenRule: {
      en: "Check the Scale First: 1 tick mark = 1, 2, 5, or 10 units",
      ja: "まず「最小の1目盛りがいくつか」をチェック！"
    },
    steps: [
      {
        title: { en: "Step 1: Read each bar's value", ja: "ステップ1：それぞれの棒の数を読みとる" },
        text: { en: "Write the number on top of each bar so you don't lose track.", ja: "棒の上に数字をメモしてから計算するとミスがなくなります。" }
      }
    ],
    workedExample: {
      problem: { en: "If 5 ticks make 10, how much is 1 tick?", ja: "10までのあいだが5目盛りにわかれていたら、1目盛りはいくつ？" },
      correctEquation: { en: "10 ÷ 5 = 2 per tick", ja: "10 ÷ 5 = 2（1目盛りは2）" },
      commonMistake: { en: "Don't assume every tick is 1!", ja: "いつでも1目盛りが1とは限らないので、目盛りの数字をよく見よう！" }
    }
  }
};
