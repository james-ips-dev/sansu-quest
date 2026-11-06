// /src/modules/grade1/G1_ClockReading.js
// Covers G1-B1 (2D/3D Shapes), G1-C1 (Analog Clocks & Length), G1-D1 (Picture Graphs)

export const G1_Shapes2D3D = {
  id: "G1_SHAPES_2D_3D",
  grade: 1,
  domain: "B",
  title: {
    en: "G1-B1: 3D & 2D Shapes (Katachi-Asobi)",
    ja: "かたちあそび・かたちづくり（箱・つつ・ボール・三角形）"
  },
  subtitle: {
    en: "Boxes, cans, spheres, corners, and composing shapes with triangles",
    ja: "はこの形・つつの形・ボールの形・色板ならべ"
  },
  defaultConfig: {
    problemStyle: "mixed"
  },
  overrideSchema: [],
  generateProblem() {
    const bank = [
      {
        promptText: {
          en: "How many corners (vertices) does a triangle have?",
          ja: "さんかく（三角形）には、「かど」が いくつ ありますか？"
        },
        shape: "triangle",
        answer: 3,
        unitLabel: { en: "corners", ja: "こ" }
      },
      {
        promptText: {
          en: "How many straight sides does a square or rectangle have?",
          ja: "しかく（四角形）には、まっすぐな「へん」が いくつ ありますか？"
        },
        shape: "rectangle",
        answer: 4,
        unitLabel: { en: "sides", ja: "ほん" }
      },
      {
        promptText: {
          en: "If you trace the bottom of a cylinder can onto paper, what shape do you get?",
          ja: "「つつの形（かん）」の たいらな部分を 紙にうつすと、どんな形が かけますか？"
        },
        shape: "circle",
        inputMode: "choice",
        choices: [
          { value: "circle", label: { en: "Circle (まる)", ja: "まる（円）" } },
          { value: "triangle", label: { en: "Triangle (さんかく)", ja: "さんかく" } },
          { value: "square", label: { en: "Square (しかく)", ja: "しかく" } }
        ],
        answer: "circle"
      },
      {
        promptText: {
          en: "You use 2 identical right-triangle pattern tiles to make a square. How many tiles do you need to make 3 squares?",
          ja: "さんかくの色板 2まいで しかくが 1つ できます。しかくを 3つ つくるには、色板は 何まい いりますか？"
        },
        shape: "rectangle",
        answer: 6,
        unitLabel: { en: "tiles", ja: "まい" }
      }
    ];

    const picked = bank[Math.floor(Math.random() * bank.length)];
    return {
      format: "visual",
      promptText: picked.promptText,
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: picked.shape, width: 4, height: 4, base: 4 },
      inputMode: picked.inputMode || "single_number",
      choices: picked.choices || null,
      expected: { answer: picked.answer },
      unitLabel: picked.unitLabel || { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: String(userResponse?.answer) === String(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "3D shapes have different properties: spheres roll in any direction, cans roll one way and stack, and boxes have flat faces!",
      ja: "ボールはどの向きにもころがり、つつは横にするところがり、箱はたいらな面があってつみ重ねられます。"
    },
    goldenRule: {
      en: "Triangle = 3 sides & 3 corners | Quadrilateral = 4 sides & 4 corners",
      ja: "さんかく＝かど3つ・へん3本 ／ しかく＝かど4つ・へん4本"
    },
    steps: [
      {
        title: { en: "Step 1: Count the corners and straight edges", ja: "ステップ1：かど（頂点）とへんを数える" },
        text: { en: "Point to each sharp corner to tell triangles and quadrilaterals apart.", ja: "とがっている「かど」の数をかぞえると、形がすぐわかります。" }
      }
    ],
    workedExample: {
      problem: { en: "Which 3D shape rolls in EVERY direction?", ja: "どの向きにもころがる形はどれ？" },
      correctEquation: { en: "Sphere / Ball (ボールの形)", ja: "ボールの形（球）" },
      commonMistake: { en: "A cylinder can only rolls on its curved side, not on its flat ends!", ja: "つつの形は、たてにおくところがらないよ！" }
    }
  }
};

export const G1_ClockReading = {
  id: "G1_CLOCK_READING",
  grade: 1,
  domain: "C",
  title: {
    en: "G1-C1: Reading Analog Clocks (Nan-ji Nan-pun)",
    ja: "なんじ なんぷん（とけいの読み方）"
  },
  subtitle: {
    en: "Read hours, half-hours, and 5-minute intervals on a geared clock",
    ja: "みじかい針（時）とながい針（分）の読み方"
  },
  defaultConfig: {
    minuteStep: 30, // 30 (half hours), 15, 5, or 1
    problemStyle: "mixed"
  },
  overrideSchema: [
    {
      key: "minuteStep",
      label: {
        en: "Clock Minute Precision (30 = Half-Hour, 5 = 5-Min, 1 = Exact Min)",
        ja: "時計のきざみ（30＝半まで、5＝5分きざみ、1＝1分きざみ）"
      },
      type: "select",
      options: [
        { value: 30, label: { en: "Hours & Half-Hours (:00, :30)", ja: "〇じ・〇じはん（30分きざみ）" } },
        { value: 15, label: { en: "Quarter Hours (:00, :15, :30, :45)", ja: "15分きざみ" } },
        { value: 5, label: { en: "Every 5 Minutes", ja: "5分きざみ" } },
        { value: 1, label: { en: "Every 1 Minute (Challenge)", ja: "1分きざみ（応用）" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const step = Number(config.minuteStep) || 30;
    const hours = Math.floor(Math.random() * 12) + 1;
    const possibleSteps = Math.floor(60 / step);
    const minutes = (Math.floor(Math.random() * possibleSteps) * step) % 60;

    const askMinutes = minutes !== 0 || Math.random() > 0.5;
    if (askMinutes && minutes > 0) {
      return {
        format: "visual",
        promptText: {
          en: `Look at the clock. It is ${hours} o'clock and how many minutes? Enter the MINUTES.`,
          ja: `とけいを 見てください。${hours}じ 何ぷん ですか？（「ふん」の数を入力しよう）`
        },
        visualizerType: "AnalogClockVisualizer",
        visualizerProps: { hours, minutes },
        inputMode: "single_number",
        expected: { answer: minutes },
        unitLabel: { en: "minutes", ja: "ふん（ぷん）" }
      };
    }

    return {
      format: "visual",
      promptText: {
        en: `Look at the clock (${String(minutes).padStart(2, "0")} minutes past the hour). What HOUR is it?`,
        ja: `とけいを 見てください（${minutes}ふん です）。いま「何じ」ですか？（「じ」の数を入力しよう）`
      },
      visualizerType: "AnalogClockVisualizer",
      visualizerProps: { hours, minutes },
      inputMode: "single_number",
      expected: { answer: hours },
      unitLabel: { en: "o'clock", ja: "じ" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "The short red hand tells the HOUR (ji), and the long blue hand tells the MINUTE (fun). Each big number is 5 minutes!",
      ja: "みじかい針が「何じ」、ながい針が「何ぷん」を表します。ながい針は数字が1つすすむと5分です！"
    },
    goldenRule: {
      en: "Short Hand = Hour (Read the number it just passed) | Long Hand = Minute (Multiply number by 5)",
      ja: "みじかい針＝すぎた数字を読む（時） ／ ながい針＝1目盛り1分・数字1つで5分"
    },
    steps: [
      {
        title: { en: "Step 1: Check the short hour hand", ja: "ステップ1：みじかい針を見る" },
        text: { en: "When the short hand is between 3 and 4, it is still in the 3 o'clock hour!", ja: "みじかい針が3と4のあいだにあるときは、まだ「3じ」です（4じではありません）。" }
      },
      {
        title: { en: "Step 2: Count by 5s for the long minute hand", ja: "ステップ2：ながい針を5とびで数える" },
        text: { en: "Pointing at 6 means 30 minutes (half past)!", ja: "ながい針が6をさしていたら「30ぷん（はん）」です！" }
      }
    ],
    workedExample: {
      problem: { en: "Short hand between 7 and 8, long hand on 6.", ja: "みじかい針が7と8のあいだ、ながい針が6のとき" },
      correctEquation: { en: "7:30 (7 ji 30 pun)", ja: "7じ 30ぷん（7じはん）" },
      commonMistake: { en: "At 7:50, the short hand looks close to 8, but it's still 7 o'clock!", ja: "7じ50ぷんのとき、みじかい針は8に近く見えるけれど「7じ50ぷん」だよ！" }
    }
  }
};

export const G1_PictureGraphs = {
  id: "G1_PICTURE_GRAPHS",
  grade: 1,
  domain: "D",
  title: {
    en: "G1-D1: Picture Graphs & Sorting Data",
    ja: "えグラフ・かずしらべ（データの整理）"
  },
  subtitle: {
    en: "Compare category counts and find most, least, and differences",
    ja: "グラフを見て一番多いものや、ちがいをもとめよう"
  },
  defaultConfig: {
    maxBarCount: 10
  },
  overrideSchema: [],
  generateProblem() {
    const a = Math.floor(Math.random() * 6) + 4;
    const b = Math.floor(Math.random() * 5) + 2;
    const c = Math.floor(Math.random() * 6) + 3;
    const bars = [
      { label: { en: "Apples 🍎", ja: "りんご🍎" }, value: a },
      { label: { en: "Oranges 🍊", ja: "みかん🍊" }, value: b },
      { label: { en: "Bananas 🍌", ja: "バナナ🍌" }, value: c }
    ];
    const diff = Math.abs(a - b);

    return {
      format: "visual",
      promptText: {
        en: `Look at the graph. What is the difference between the number of Apples (${a}) and Oranges (${b})?`,
        ja: `グラフを 見ましょう。りんご（${a}こ）と みかん（${b}こ）の ちがいは 何こ ですか？`
      },
      visualizerType: "GeometryCanvasVisualizer",
      visualizerProps: { shape: "bar_chart", bars },
      inputMode: "single_number",
      expected: { answer: diff },
      unitLabel: { en: "fruits", ja: "こ" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Picture graphs stack items in columns so you can see at a glance which group has the most or least!",
      ja: "えグラフにならべると、どれが一番多いか、いくつちがうかがひと目でわかります。"
    },
    goldenRule: {
      en: "Difference between two bars = (Taller Bar) - (Shorter Bar)",
      ja: "ちがい ＝「多いほうの数」−「少ないほうの数」"
    },
    steps: [
      {
        title: { en: "Step 1: Read the number above each bar", ja: "ステップ1：それぞれの数をたしかめる" },
        text: { en: "Find the counts for the two items mentioned in the question.", ja: "きかれている2つの果物の数をグラフから読みとります。" }
      },
      {
        title: { en: "Step 2: Subtract to find the difference", ja: "ステップ2：ひき算でちがいを出す" },
        text: { en: "Subtract the smaller number from the larger number.", ja: "大きい数から小さい数をひきます。" }
      }
    ],
    workedExample: {
      problem: { en: "Apples: 8, Oranges: 5. How many more apples?", ja: "りんご8こ、みかん5こ。ちがいは何こ？" },
      correctEquation: { en: "8 - 5 = 3", ja: "8 - 5 = 3（こたえ：3こ）" },
      commonMistake: { en: "Don't add them when asked for the difference!", ja: "「ちがいは何こ」ときかれたら、たし算ではなくひき算だよ！" }
    }
  }
};
