// /src/modules/grade2/G2_HissanAddSub.js
// Covers G2-A1 (Place Value to 10,000), G2-A2 (Hissan Add/Sub 2-5 digits), G2-A4 (Simple Fractions),
// G2-B1 (Triangles, Quads & Boxes), G2-C1 (Length, Capacity, Time), G2-D1 (Tables & Graphs)

export const G2_PlaceValue10000 = {
  id: "G2_PLACE_VALUE_10000",
  grade: 2,
  domain: "A",
  title: {
    en: "G2-A1: Place Value to 10,000",
    ja: "10000までの数（千の位・数の大小）"
  },
  subtitle: {
    en: "Thousands, hundreds, tens, ones, and comparing numbers (<, >)",
    ja: "1000のまとまり・位取り・不等号（＜、＞）"
  },
  defaultConfig: {
    maxThousands: 9
  },
  overrideSchema: [
    {
      key: "maxThousands",
      label: { en: "Max Thousands Digit", ja: "千の位の最大値" },
      type: "slider",
      min: 1,
      max: 9,
      step: 1
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const th = Math.floor(Math.random() * (config.maxThousands || 9)) + 1;
    const hu = Math.floor(Math.random() * 10);
    const te = Math.floor(Math.random() * 10);
    const on = Math.floor(Math.random() * 10);
    const num = th * 1000 + hu * 100 + te * 10 + on;

    return {
      format: "numeric",
      promptText: {
        en: `What number is made of ${th} thousands, ${hu} hundreds, ${te} tens, and ${on} ones?`,
        ja: `1000を ${th}こ、100を ${hu}こ、10を ${te}こ、1を ${on}こ あわせた 数は いくつですか？`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: num },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Each place value is 10 times the place to its right: 10 ones = 10, 10 tens = 100, 10 hundreds = 1,000, and 10 thousands = 10,000!",
      ja: "100を10こあつめた数が1000、1000を10こあつめた数が10000（一万）です。ない位には「0」を書きます。"
    },
    goldenRule: {
      en: "[Thousands][Hundreds][Tens][Ones] — Put 0 in any empty place!",
      ja: "千の位・百の位・十の位・一の位（空いている位には 0 を書く！）"
    },
    steps: [
      {
        title: { en: "Step 1: Write digits from largest place to smallest", ja: "ステップ1：大きい位から順番に数字をならべる" },
        text: { en: "Write the thousands, then hundreds, tens, and ones.", ja: "千の位→百の位→十の位→一の位の順に数字を書きます。" }
      }
    ],
    workedExample: {
      problem: { en: "3 thousands, 0 hundreds, 4 tens, and 8 ones", ja: "1000が3こ、10が4こ、1が8こ" },
      correctEquation: { en: "3048", ja: "3048（百の位に0を書くのをわすれずに！）" },
      commonMistake: { en: "Don't write 348 when there are 0 hundreds — keep the 0 placeholder!", ja: "100がないときに「348」と書かないよう、百の位に「0」を書こう！" }
    }
  }
};

export const G2_HissanAddSub = {
  id: "G2_HISSAN_ADD_SUB",
  grade: 2,
  domain: "A",
  title: {
    en: "G2-A2: Vertical Addition & Subtraction (Hissan)",
    ja: "たし算とひき算の筆算（テープ図・2〜5けた拡張可）"
  },
  subtitle: {
    en: "Stepped vertical grid with carries, borrowing, and Tape Diagrams",
    ja: "くり上がり・くり下がりのある筆算とテープ図の文章題"
  },
  defaultConfig: {
    digits: 2, // Parent can override to 3, 4, or 5 digits!
    operation: "mixed", // "addition" | "subtraction" | "mixed"
    regroupingMode: "always" // "none" | "always" | "across_zeros"
  },
  overrideSchema: [
    {
      key: "digits",
      label: {
        en: "Number of Digits (Default 2-digit, Override up to 5-digit)",
        ja: "けた数（小2標準は2けた、3〜5けたまで拡張可能）"
      },
      type: "slider",
      min: 2,
      max: 5,
      step: 1
    },
    {
      key: "operation",
      label: { en: "Operation Type", ja: "計算の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Addition & Subtraction Mixed", ja: "たし算・ひき算ミックス" } },
        { value: "addition", label: { en: "Vertical Addition Only (+)", ja: "たし算の筆算のみ" } },
        { value: "subtraction", label: { en: "Vertical Subtraction Only (-)", ja: "ひき算の筆算のみ" } }
      ]
    },
    {
      key: "regroupingMode",
      label: { en: "Carrying / Borrowing Difficulty", ja: "くり上がり・くり下がりの設定" },
      type: "select",
      options: [
        { value: "always", label: { en: "Include Carrying / Borrowing", ja: "くり上がり・くり下がりあり" } },
        { value: "across_zeros", label: { en: "Borrowing Across Zeros (e.g., 1000 - 468)", ja: "0をまたぐくり下がり（例：1000 - 468）" } },
        { value: "none", label: { en: "No Regrouping (Easy)", ja: "くり上がり・くり下がりなし" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const d = Math.min(5, Math.max(2, Number(config.digits) || 2));
    const isAdd =
      config.operation === "addition"
        ? true
        : config.operation === "subtraction"
        ? false
        : Math.random() > 0.45;

    const minVal = Math.pow(10, d - 1);
    const maxVal = Math.pow(10, d) - 1;

    if (!isAdd && config.regroupingMode === "across_zeros") {
      const top = Math.pow(10, d);
      const bot = Math.floor(Math.random() * (top - minVal)) + minVal;
      return {
        format: "visual",
        promptText: {
          en: `Use vertical Hissan to subtract across zeros: ${top} - ${bot}`,
          ja: `筆算で 計算しましょう（0の位からのくり下がりに注意）： ${top} - ${bot}`
        },
        visualizerType: "HissanGridVisualizer",
        visualizerProps: { topNumber: top, bottomNumber: bot, operator: "-", mode: "vertical" },
        inputMode: "single_number",
        expected: { answer: top - bot },
        unitLabel: { en: "", ja: "" }
      };
    }

    let a = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
    let b = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
    if (!isAdd && b > a) {
      [a, b] = [b, a];
    }

    const ans = isAdd ? a + b : a - b;
    const op = isAdd ? "+" : "-";

    return {
      format: "visual",
      promptText: {
        en: `Use the Hissan grid to calculate: ${a} ${op} ${b}`,
        ja: `筆算（ひっさん）で 計算しましょう： ${a} ${op} ${b}`
      },
      visualizerType: "HissanGridVisualizer",
      visualizerProps: { topNumber: a, bottomNumber: b, operator: op, mode: "vertical" },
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
      en: "In Hissan (vertical calculation), align digits by place value and always start calculating from the ONES place on the right!",
      ja: "筆算（ひっさん）は、くらいをたてにそろえて書き、かならず右はしの「一の位」から順番に計算します。"
    },
    goldenRule: {
      en: "Align Places Vertically → Calculate Right-to-Left (Ones → Tens → Hundreds)",
      ja: "①くらいをそろえる → ②一の位（右）から計算する → ③くり上がり・くり下がりをメモする"
    },
    steps: [
      {
        title: { en: "Step 1: Calculate the Ones column first", ja: "ステップ1：一の位を計算する" },
        text: { en: "If the sum is 10 or more, carry 1 to the top of the Tens column.", ja: "たして10をこえたら、十の位の上に小さく「1」とくり上がりを書きます。" }
      },
      {
        title: { en: "Step 2: Calculate the Tens (and Hundreds) column", ja: "ステップ2：十の位・百の位を計算する" },
        text: { en: "Don't forget to add the carried 1 or subtract the borrowed 1!", ja: "くり上がった1をたすこと、くり下がりで1へらしたことをわすれずに計算しよう！" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 58 + 36", ja: "58 + 36 の筆算" },
      correctEquation: { en: "Ones: 8+6=14 (carry 1) | Tens: 5+3+1=9 → Answer: 94", ja: "一の位：8+6=14（1くり上がる）→ 十の位：5+3+1=9 → こたえ：94" },
      commonMistake: { en: "Forgetting to include the carried 1 or borrowed 1 in the next column!", ja: "くり上がりの「1」をたしわすれたり、くり下がりで「1」ひきわすれるミスに注意！" }
    }
  }
};

export const G2_SimpleFractions = {
  id: "G2_SIMPLE_FRACTIONS",
  grade: 2,
  domain: "A",
  title: {
    en: "G2-A4: Simple Fractions (1/2, 1/4, 1/8)",
    ja: "あたらしい数・分数（1/2、1/4、1/8）"
  },
  subtitle: {
    en: "Equal parts of a whole and finding halves and quarters of a group",
    ja: "同じ大きさにわけること・もとの大きさの半分や4分の1"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const denoms = [2, 3, 4, 8];
    const den = denoms[Math.floor(Math.random() * denoms.length)];
    const mult = Math.floor(Math.random() * 5) + 2;
    const whole = den * mult;

    return {
      format: "visual",
      promptText: {
        en: `What is 1/${den} (one-${den === 2 ? "half" : den === 4 ? "fourth" : "part"}) of a ${whole} cm ribbon?`,
        ja: `${whole}cm の リボンを 同じ長さに ${den}つに わけた 1つ分（1/${den}）は 何cm ですか？`
      },
      visualizerType: "FractionBarVisualizer",
      visualizerProps: { numerator: 1, denominator: den },
      inputMode: "single_number",
      expected: { answer: mult },
      unitLabel: { en: "cm", ja: "cm" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "When you divide a whole into equal parts, 1 part out of 2 equal parts is 1/2, and 1 part out of 4 equal parts is 1/4.",
      ja: "もとの大きさを同じ大きさに2つにわけた1つ分を「二分の一（1/2）」、4つにわけた1つ分を「四分の一（1/4）」といいます。"
    },
    goldenRule: {
      en: "1/n means dividing into n EQUAL parts!",
      ja: "1/〇 は「同じ大きさに 〇こにわけた 1つ分」"
    },
    steps: [
      {
        title: { en: "Step 1: Check how many equal parts", ja: "ステップ1：いくつにわけたか見る" },
        text: { en: "The bottom number (denominator) shows how many equal parts the whole is split into.", ja: "下の数（分母）が、いくつに同じ大きさにわけたかを表します。" }
      }
    ],
    workedExample: {
      problem: { en: "What is 1/4 of 12 strawberries?", ja: "12このいちごの 1/4 は何こですか？" },
      correctEquation: { en: "3 strawberries (3 × 4 = 12)", ja: "3こ（3こずつ4つにわけられるから）" },
      commonMistake: { en: "Parts must be EQUAL in size to be called a fraction!", ja: "わけた大きさがバラバラのときは分数とはよべないよ！" }
    }
  }
};

export const G2_TrianglesQuadsBoxes = {
  id: "G2_TRIANGLES_QUADS_BOXES",
  grade: 2,
  domain: "B",
  title: {
    en: "G2-B1: Triangles, Quadrilaterals, Right Angles & Boxes",
    ja: "三角形と四角形・直角・箱の形"
  },
  subtitle: {
    en: "Vertices, sides, right angles (chokkaku), rectangles, squares, and 3D box faces/edges",
    ja: "頂点・辺・直角（ちょっかく）・長方形と正方形・箱の面と辺と頂点"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const questions = [
      {
        promptText: {
          en: "How many faces (flat surfaces) does a rectangular box (cuboid) have?",
          ja: "「はこの形（直方体・立方体）」には、たいらな「面（めん）」が ぜんぶで いくつ ありますか？"
        },
        answer: 6,
        unit: { en: "faces", ja: "つ" }
      },
      {
        promptText: {
          en: "How many vertices (corners) does a rectangular box have?",
          ja: "「はこの形」には、かどの「頂点（ちょうてん）」が ぜんぶで いくつ ありますか？"
        },
        answer: 8,
        unit: { en: "vertices", ja: "こ" }
      },
      {
        promptText: {
          en: "How many straight edges (hen) does a rectangular box have?",
          ja: "「はこの形」には、「辺（へん）」が ぜんぶで 何本 ありますか？"
        },
        answer: 12,
        unit: { en: "edges", ja: "ほん" }
      },
      {
        promptText: {
          en: "A rectangle has sides of 8 cm and 5 cm. What is the length of the side opposite to the 8 cm side?",
          ja: "たてが 5cm、よこが 8cm の 長方形があります。8cm の 辺と 向かいあう辺の 長さは 何cm ですか？"
        },
        answer: 8,
        unit: { en: "cm", ja: "cm" }
      }
    ];
    const q = questions[Math.floor(Math.random() * questions.length)];
    return {
      format: "visual",
      promptText: q.promptText,
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "rectangle", width: 8, height: 5, unit: "cm" },
      inputMode: "single_number",
      expected: { answer: q.answer },
      unitLabel: q.unit
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Rectangles have 4 right angles and equal opposite sides. Squares have 4 right angles and all 4 sides equal. A 3D box has 6 faces, 12 edges, and 8 vertices!",
      ja: "長方形は4つのかどがすべて直角で向かいあう辺の長さが同じ。正方形は4つの辺の長さがすべて同じ。箱の形は「面6つ・辺12本・頂点8こ」です！"
    },
    goldenRule: {
      en: "3D Box = 6 Faces (面), 12 Edges (辺), 8 Vertices (頂点)",
      ja: "箱の形 ＝ 面は6つ、辺は12本、頂点は8こ！"
    },
    steps: [
      {
        title: { en: "Step 1: Count Top/Bottom + 4 Side Faces", ja: "ステップ1：上と下、まわりの面をかぞえる" },
        text: { en: "Top (1) + Bottom (1) + Sides (4) = 6 faces!", ja: "上と下で2つ、まわりに4つあるので、面はあわせて6つです。" }
      }
    ],
    workedExample: {
      problem: { en: "How many edges does a box have?", ja: "箱を作るには、ひご（辺）が何本いりますか？" },
      correctEquation: { en: "4 on top + 4 on bottom + 4 pillars = 12 edges", ja: "上4本＋下4本＋たての柱4本 ＝ 12本" },
      commonMistake: { en: "Don't mix up 6 faces, 8 vertices, and 12 edges!", ja: "面（6）・頂点（8）・辺（12）の数をセットでおぼえよう！" }
    }
  }
};

export const G2_LengthCapacityTime = {
  id: "G2_LENGTH_CAPACITY_TIME",
  grade: 2,
  domain: "C",
  title: {
    en: "G2-C1: Length (mm, cm, m), Capacity (mL, dL, L) & Time",
    ja: "長さ（mm・cm・m）とかさ（mL・dL・L）と時間"
  },
  subtitle: {
    en: "Unit conversions (1 cm = 10 mm, 1 L = 10 dL) and elapsed time",
    ja: "単位のへんかん（1cm=10mm、1L=10dL=1000mL）と時間の計算"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const type = Math.floor(Math.random() * 3);
    if (type === 0) {
      const cm = Math.floor(Math.random() * 8) + 2;
      const mm = Math.floor(Math.random() * 9) + 1;
      return {
        format: "numeric",
        promptText: {
          en: `Convert to millimeters (mm): ${cm} cm ${mm} mm = □ mm`,
          ja: `ミリメートル（mm）になおしましょう： ${cm}cm ${mm}mm ＝ □mm`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: cm * 10 + mm },
        unitLabel: { en: "mm", ja: "mm" }
      };
    }
    if (type === 1) {
      const l = Math.floor(Math.random() * 4) + 1;
      const dl = Math.floor(Math.random() * 9) + 1;
      return {
        format: "numeric",
        promptText: {
          en: `Convert to deciliters (dL): ${l} L ${dl} dL = □ dL (Remember: 1 L = 10 dL)`,
          ja: `デシリットル（dL）になおしましょう： ${l}L ${dl}dL ＝ □dL`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: l * 10 + dl },
        unitLabel: { en: "dL", ja: "dL" }
      };
    }
    const hrs = Math.floor(Math.random() * 2) + 1;
    const mins = Math.floor(Math.random() * 5) * 10 + 10;
    return {
      format: "written_story",
      promptText: {
        en: `Convert to minutes: ${hrs} hour(s) and ${mins} minutes = □ minutes`,
        ja: `分（ふん）になおしましょう： ${hrs}時間 ${mins}分 ＝ □分`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: hrs * 60 + mins },
      unitLabel: { en: "minutes", ja: "分" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Memorize the key unit bridges for length, water capacity, and time!",
      ja: "長さ・かさ（水の量）・時間の単位のきまりをしっかりおぼえよう！"
    },
    goldenRule: {
      en: "1 cm = 10 mm | 1 m = 100 cm | 1 L = 10 dL = 1000 mL | 1 hr = 60 min",
      ja: "1cm=10mm ／ 1m=100cm ／ 1L=10dL=1000mL ／ 1時間=60分"
    },
    steps: [
      {
        title: { en: "Step 1: Convert the larger unit first", ja: "ステップ1：大きい単位をなおす" },
        text: { en: "For 2 L 5 dL, change 2 L into 20 dL, then add 5 dL = 25 dL!", ja: "2L 5dL なら、2L＝20dL になおしてから 5dL をたして 25dL！" }
      }
    ],
    workedExample: {
      problem: { en: "How many minutes is 1 hour 20 minutes?", ja: "1時間20分は何分ですか？" },
      correctEquation: { en: "60 + 20 = 80 minutes", ja: "60 + 20 = 80分" },
      commonMistake: { en: "1 hour is 60 minutes, NOT 100 minutes!", ja: "1時間は100分ではなく「60分」だよ！気をつけよう！" }
    }
  }
};

export const G2_TablesAndGraphs = {
  id: "G2_TABLES_AND_GRAPHS",
  grade: 2,
  domain: "D",
  title: {
    en: "G2-D1: Tally Tables & Simple Graphs",
    ja: "ひょうとグラフ（データの整理）"
  },
  subtitle: {
    en: "Organize data into tables and calculate totals across categories",
    ja: "表とグラフを読みとって合計やちがいをもとめよう"
  },
  defaultConfig: {},
  overrideSchema: [],
  generateProblem() {
    const a = Math.floor(Math.random() * 8) + 5;
    const b = Math.floor(Math.random() * 8) + 4;
    const c = Math.floor(Math.random() * 8) + 3;
    const bars = [
      { label: { en: "Soccer ⚽", ja: "サッカー⚽" }, value: a },
      { label: { en: "Baseball ⚾", ja: "やきゅう⚾" }, value: b },
      { label: { en: "Swimming 🏊", ja: "水泳🏊" }, value: c }
    ];
    return {
      format: "visual",
      promptText: {
        en: `The graph shows favorite sports in Grade 2. How many students were surveyed in total (${a} + ${b} + ${c})?`,
        ja: `グラフは 2年生の すきなスポーツの 人数です。ぜんぶで 何人に しらべましたか？（${a} + ${b} + ${c}）`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "bar_chart", bars },
      inputMode: "single_number",
      expected: { answer: a + b + c },
      unitLabel: { en: "students", ja: "人" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Tables (Hyō) show exact numbers clearly, while Graphs show which category is tallest at a glance!",
      ja: "「表（ひょう）」は数がすぐわかり、「グラフ」は多い・少ないがひと目でわかります。"
    },
    goldenRule: {
      en: "Total Surveyed = Sum of all categories in the table",
      ja: "ぜんぶの人数 ＝ すべての項目の数をたしたもの"
    },
    steps: [
      {
        title: { en: "Step 1: Add two numbers that make 10 first", ja: "ステップ1：たしやすい数から順番にたす" },
        text: { en: "Add the category counts carefully to find the total.", ja: "それぞれの数をたし算して、合計を出します。" }
      }
    ],
    workedExample: {
      problem: { en: "Soccer: 8, Baseball: 5, Swimming: 7. Total?", ja: "サッカー8人、やきゅう5人、水泳7人。ぜんぶで何人？" },
      correctEquation: { en: "8 + 5 + 7 = 20 students", ja: "8 + 5 + 7 = 20（こたえ：20人）" },
      commonMistake: { en: "Check if 8 + 7 or 8 + 2 makes a neat 10 when adding 3 numbers!", ja: "3つの数をたすときは、10やキリのいい数になるペアをさがすとミスがへるよ！" }
    }
  }
};
