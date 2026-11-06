// /src/modules/grade1/G1_CherryAddition.js
// Covers G1-A1 (10-Bonds), G1-A2 (Single-Digit Add/Sub), G1-A3 (Sakuranbo Keisan Crossing-10), G1-A4 (3-Number & Ordinals)

export const G1_NumbersTo10 = {
  id: "G1_NUMBERS_10_BONDS",
  grade: 1,
  domain: "A",
  title: {
    en: "G1-A1: Numbers to 10 & 10-Friends",
    ja: "10までの数・10のまとまり（あわせて10）"
  },
  subtitle: {
    en: "10-bonds, ten-frame trays, and apple basket stories",
    ja: "あわせて10になる数・10のうつわ・りんごのお話"
  },
  defaultConfig: {
    targetSum: 10,
    problemStyle: "mixed"
  },
  overrideSchema: [
    {
      key: "targetSum",
      label: { en: "Target Bond Sum (Default 10, Extend up to 20)", ja: "まとまりの数（基本は10、20まで拡張可）" },
      type: "slider",
      min: 5,
      max: 20,
      step: 5
    },
    {
      key: "problemStyle",
      label: { en: "Question Format", ja: "問題の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Mixed (All Types)", ja: "ミックス（すべて）" } },
        { value: "numeric", label: { en: "Numeric Drills Only", ja: "計算のみ" } },
        { value: "visual", label: { en: "Visual 10-Frame Only", ja: "図・ドットのみ" } },
        { value: "written_story", label: { en: "Word Problems Only", ja: "文章題のみ" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const target = Number(config.targetSum) || 10;
    const a = Math.floor(Math.random() * (target - 1)) + 1;
    const missing = target - a;
    const styles = config.problemStyle === "mixed" ? ["numeric", "visual", "written_story"] : [config.problemStyle];
    const style = styles[Math.floor(Math.random() * styles.length)];

    if (style === "written_story") {
      return {
        format: "written_story",
        promptText: {
          en: `A box holds ${target} strawberries. There are already ${a} strawberries inside. How many more strawberries are needed to fill the box of ${target}?`,
          ja: `${target}こ はいる いちごの箱に、いま ${a}こ はいっています。あと 何こ いれると ${target}こ に なりますか？`
        },
        visualizerType: "CherrySplitVisualizer",
        visualizerProps: { a, b: 0, operation: "+", mode: "ten_frame" },
        inputMode: "single_number",
        expected: { answer: missing },
        unitLabel: { en: "strawberries", ja: "こ" }
      };
    }

    return {
      format: style,
      promptText: {
        en: `${a} and what number make ${target}? (${a} + □ = ${target})`,
        ja: `${a} と いくつで ${target} に なりますか？ （${a} + □ = ${target}）`
      },
      visualizerType: "CherrySplitVisualizer",
      visualizerProps: { a, b: 0, operation: "+", mode: "ten_frame" },
      inputMode: "single_number",
      expected: { answer: missing },
      unitLabel: { en: "", ja: "" }
    };
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "10-Friends (10-Bonds) are pairs of numbers that add up to 10. Knowing them by heart makes all future math super fast!",
      ja: "「あわせて10になる数」をおぼえると、くり上がりの計算がとってもはやくなります！"
    },
    goldenRule: {
      en: "1 & 9, 2 & 8, 3 & 7, 4 & 6, 5 & 5 all make 10!",
      ja: "1と9、2と8、3と7、4と6、5と5 で 10！"
    },
    steps: [
      {
        title: { en: "Step 1: Look at the filled dots", ja: "ステップ1：入っている数をかぞえる" },
        text: { en: "See how many spaces in the 10-frame are already filled.", ja: "10のわくの中に、いま何こ入っているか見ます。" }
      },
      {
        title: { en: "Step 2: Count the empty spaces", ja: "ステップ2：あいている場所をかぞえる" },
        text: { en: "The empty spaces show the partner number that makes 10!", ja: "あいているマスの数が、10になるペアの数です！" }
      }
    ],
    workedExample: {
      problem: { en: "7 and what number make 10?", ja: "7 と いくつで 10 になりますか？" },
      correctEquation: { en: "7 + 3 = 10 (Answer: 3)", ja: "7 + 3 = 10（こたえ：3）" },
      commonMistake: { en: "Count carefully: 7 + 3 = 10 (not 4!).", ja: "7のつぎから「8、9、10」と指を3本おって確かめよう。" }
    }
  }
};

export const G1_SingleDigitAddSub = {
  id: "G1_SINGLE_DIGIT_ADD_SUB",
  grade: 1,
  domain: "A",
  title: {
    en: "G1-A2: Single-Digit Addition & Subtraction",
    ja: "たし算とひき算（あわせる・ふえる・のこりはいくつ）"
  },
  subtitle: {
    en: "Combining, adding on, taking away, and finding the difference",
    ja: "あわせていくつ・ふえるといくつ・のこりはいくつ・ちがいはいくつ"
  },
  defaultConfig: {
    maxSum: 10,
    problemStyle: "mixed"
  },
  overrideSchema: [
    {
      key: "maxSum",
      label: { en: "Maximum Number", ja: "数の大きさ（上限）" },
      type: "slider",
      min: 10,
      max: 20,
      step: 5
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const max = Number(config.maxSum) || 10;
    const isAdd = Math.random() > 0.45;
    const a = Math.floor(Math.random() * Math.floor(max / 2)) + 2;
    const b = Math.floor(Math.random() * Math.floor(max / 2)) + 1;
    const sum = a + b;

    if (isAdd) {
      return {
        format: "written_story",
        promptText: {
          en: `There are ${a} red birds and ${b} blue birds on a branch. How many birds are there altogether?`,
          ja: `木に あかい小鳥が ${a}わ、あおい小鳥が ${b}わ とまっています。あわせて 何わ いますか？`
        },
        visualizerType: "CherrySplitVisualizer",
        visualizerProps: { a, b, operation: "+", mode: "ten_frame" },
        inputMode: "single_number",
        expected: { answer: sum },
        unitLabel: { en: "birds", ja: "わ" }
      };
    } else {
      return {
        format: "written_story",
        promptText: {
          en: `There were ${sum} apples in a basket. Leo ate ${b} of them. How many apples are left?`,
          ja: `かごに りんごが ${sum}こ ありました。${b}こ たべると、のこりは 何こ ですか？`
        },
        visualizerType: "CherrySplitVisualizer",
        visualizerProps: { a: sum, b, operation: "-", mode: "ten_frame" },
        inputMode: "single_number",
        expected: { answer: a },
        unitLabel: { en: "apples", ja: "こ" }
      };
    }
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Addition (+) puts groups together. Subtraction (-) finds how many are left or the difference between two groups.",
      ja: "「あわせて・ふえると」は たし算（＋）、「のこりは・ちがいは」は ひき算（−）を使います。"
    },
    goldenRule: {
      en: "Altogether = Add (+) | Left over / Difference = Subtract (-)",
      ja: "あわせて＝「＋」 ／ のこり・ちがい＝「−」"
    },
    steps: [
      {
        title: { en: "Step 1: Spot the clue words", ja: "ステップ1：問題のことばに注目！" },
        text: { en: "'Altogether' or 'more came' means +. 'Left' or 'how many more' means -.", ja: "「あわせて何こ」なら＋、「のこりは何こ」なら−を選びます。" }
      }
    ],
    workedExample: {
      problem: { en: "6 frogs on a leaf, 3 more jump on. How many now?", ja: "カエルが6ぴきいました。3びきくると何びきになりますか？" },
      correctEquation: { en: "6 + 3 = 9 frogs", ja: "6 + 3 = 9（こたえ：9ひき）" },
      commonMistake: { en: "Always check the + or - sign before calculating!", ja: "＋と−の記号を見まちがえないように気をつけよう！" }
    }
  }
};

export const G1_CherryAddition = {
  id: "G1_CHERRY_CALC",
  grade: 1,
  domain: "A",
  title: {
    en: "G1-A3: Sakuranbo Crossing-10 Addition & Subtraction",
    ja: "さくらんぼ計算（くり上がりのたし算・くり下がりのひき算）"
  },
  subtitle: {
    en: "Split numbers like cherries to make 10 first (8 + 6, 13 - 8)",
    ja: "数をさくらんぼにわけて「10」をつくって計算しよう"
  },
  defaultConfig: {
    operationMode: "mixed", // "addition" | "subtraction" | "mixed"
    maxAddend: 9,
    problemStyle: "mixed"
  },
  overrideSchema: [
    {
      key: "operationMode",
      label: { en: "Operation Type", ja: "計算の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Both Addition & Subtraction", ja: "たし算とひき算ミックス" } },
        { value: "addition", label: { en: "Crossing-10 Addition Only (くり上がり)", ja: "くり上がりのたし算のみ" } },
        { value: "subtraction", label: { en: "Crossing-10 Subtraction Only (くり下がり)", ja: "くり下がりのひき算のみ" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const isAdd =
      config.operationMode === "addition"
        ? true
        : config.operationMode === "subtraction"
        ? false
        : Math.random() > 0.45;

    if (isAdd) {
      const a = Math.floor(Math.random() * 4) + 6; // 6..9
      const minB = 11 - a;
      const b = Math.floor(Math.random() * (9 - minB + 1)) + minB;
      const sum = a + b;
      return {
        format: "visual",
        promptText: {
          en: `Use Sakuranbo (make 10 first) to calculate: ${a} + ${b}`,
          ja: `さくらんぼ計算（10のまとまり）で 計算しましょう： ${a} + ${b}`
        },
        visualizerType: "CherrySplitVisualizer",
        visualizerProps: { a, b, operation: "+", mode: "cherry" },
        inputMode: "single_number",
        expected: { answer: sum },
        hint: {
          en: `${a} needs ${10 - a} to make 10! Split ${b} into ${10 - a} and ${b - (10 - a)}.`,
          ja: `${a} は あと ${10 - a} で 10！ ${b} を「${10 - a}」と「${b - (10 - a)}」にわけよう。`
        },
        unitLabel: { en: "", ja: "" }
      };
    } else {
      const sub = Math.floor(Math.random() * 4) + 6; // 6..9
      const ans = Math.floor(Math.random() * (sub - 1)) + 2;
      const top = sub + ans; // 11..17
      return {
        format: "visual",
        promptText: {
          en: `Use Sakuranbo (split into 10 and ${top - 10}) to calculate: ${top} - ${sub}`,
          ja: `さくらんぼ計算（10と${top - 10}にわける）で 計算しましょう： ${top} - ${sub}`
        },
        visualizerType: "CherrySplitVisualizer",
        visualizerProps: { a: top, b: sub, operation: "-", mode: "cherry" },
        inputMode: "single_number",
        expected: { answer: ans },
        hint: {
          en: `Split ${top} into 10 and ${top - 10}. First do 10 - ${sub} = ${10 - sub}, then add ${top - 10}!`,
          ja: `${top} を「10」と「${top - 10}」にわけます。10 - ${sub} = ${10 - sub} に ${top - 10} をたそう！`
        },
        unitLabel: { en: "", ja: "" }
      };
    }
  },
  validate(userResponse, expected) {
    return { isCorrect: Number(userResponse?.answer) === Number(expected?.answer) };
  },
  dictionary: {
    summary: {
      en: "Sakuranbo Keisan (Cherry Calculation) splits a number into two parts so you can make a friendly 10!",
      ja: "「さくらんぼ計算」は、数を2つにわけて「10のまとまり」をつくってから計算する日本小学校の定番テクニックです。"
    },
    goldenRule: {
      en: "8 + 6 → Split 6 into (2 and 4) → (8 + 2) + 4 = 14",
      ja: "8 + 6 → 6を「2と4」にわける → 8に2をたして10、10と4で14！"
    },
    steps: [
      {
        title: { en: "Step 1: How much more to make 10?", ja: "ステップ1：あと、いくつで10になる？" },
        text: { en: "Look at the first number (like 8). It needs 2 more to become 10.", ja: "さいしょの数（たとえば8）を見て、あといくつで10になるか考えます（2）。" }
      },
      {
        title: { en: "Step 2: Split the second number like a cherry", ja: "ステップ2：うしろの数をさくらんぼにわける" },
        text: { en: "Split 6 into 2 and 4. Give 2 to 8 to make 10, then 10 + 4 = 14!", ja: "6を「2」と「4」にわけます。8と2で10をつくり、のこりの4をたして14！" }
      }
    ],
    workedExample: {
      problem: { en: "Calculate 9 + 5 and 14 - 8", ja: "9 + 5 と 14 - 8 の計算" },
      correctEquation: { en: "9 + (1 + 4) = 14  |  (10 - 8) + 4 = 6", ja: "9 + (1 + 4) = 14 ／ (10 - 8) + 4 = 6" },
      commonMistake: { en: "In subtraction (14 - 8), remember to ADD the remaining 4 to (10 - 8 = 2)!", ja: "ひき算（14 - 8）では、10から8をひいた「2」と、のこりの「4」をさいごに「たす」のをわすれずに！" }
    }
  }
};

export const G1_ThreeNumAndOrdinals = {
  id: "G1_THREE_NUM_ORDINALS",
  grade: 1,
  domain: "A",
  title: {
    en: "G1-A4: Three-Number Operations & Ordinal Numbers",
    ja: "3つの数の計算・なんばんめ"
  },
  subtitle: {
    en: "Chained calculations (9 - 4 + 3) and queue order puzzles",
    ja: "3つの数のたし算・ひき算と「前から何番目・ぜんぶで何人」"
  },
  defaultConfig: {
    problemStyle: "mixed"
  },
  overrideSchema: [
    {
      key: "problemStyle",
      label: { en: "Question Format", ja: "問題の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Mixed", ja: "ミックス" } },
        { value: "numeric", label: { en: "3-Number Equations Only", ja: "3つの数の計算のみ" } },
        { value: "written_story", label: { en: "Ordinal Queue Stories Only", ja: "なんばんめの文章題のみ" } }
      ]
    }
  ],
  generateProblem(config = this.defaultConfig) {
    const useStory = config.problemStyle === "written_story" || (config.problemStyle === "mixed" && Math.random() > 0.5);
    if (useStory) {
      const frontPos = Math.floor(Math.random() * 5) + 3; // e.g., 4th from front
      const behindCount = Math.floor(Math.random() * 5) + 2; // e.g., 3 behind
      const total = frontPos + behindCount;
      return {
        format: "written_story",
        promptText: {
          en: `Children are standing in a line. Leo is ${frontPos}th from the front, and there are ${behindCount} children behind him. How many children are in the line in total?`,
          ja: `子どもが 1れつに ならんでいます。レオくんは 前から ${frontPos}ばんめ で、レオくんの うしろには ${behindCount}人 います。ぜんぶで 何人 ならんでいますか？`
        },
        visualizerType: "TapeDiagramVisualizer",
        visualizerProps: { totalLabel: "?", partALabel: `${frontPos}`, partBLabel: `${behindCount}` },
        inputMode: "single_number",
        expected: { answer: total },
        unitLabel: { en: "children", ja: "人" }
      };
    }

    const a = Math.floor(Math.random() * 6) + 6;
    const b = Math.floor(Math.random() * 4) + 2;
    const c = Math.floor(Math.random() * 5) + 2;
    const ans = a - b + c;
    return {
      format: "numeric",
      promptText: {
        en: `Calculate from left to right: ${a} - ${b} + ${c}`,
        ja: `左から 順番に 計算しましょう： ${a} - ${b} + ${c}`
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
      en: "In 3-number equations, calculate step-by-step from left to right. In queue problems, '4th from the front' includes that person (4 people)!",
      ja: "3つの数の計算は左から順番に計算します。「前から4番目」は、その人までふくめて4人いることを表します。"
    },
    goldenRule: {
      en: "(Position from front) + (People behind) = Total people in line",
      ja: "「前から〇番目」＋「うしろにいる人数」＝ ぜんぶの人数"
    },
    steps: [
      {
        title: { en: "Step 1: Calculate the first pair", ja: "ステップ1：さいしょの2つを計算する" },
        text: { en: "In 9 - 4 + 3, first find 9 - 4 = 5.", ja: "9 - 4 + 3 なら、まず 9 - 4 = 5 を計算します。" }
      },
      {
        title: { en: "Step 2: Use that result with the third number", ja: "ステップ2：その答えに3つ目の数をたす・ひく" },
        text: { en: "Now calculate 5 + 3 = 8!", ja: "つぎに 5 + 3 = 8 を計算します！" }
      }
    ],
    workedExample: {
      problem: { en: "Mina is 5th from the front, and 3 kids are behind her. How many in total?", ja: "前から5番目で、うしろに3人います。ぜんぶで何人？" },
      correctEquation: { en: "5 + 3 = 8 children", ja: "5 + 3 = 8（こたえ：8人）" },
      commonMistake: { en: "'5th from the front' already includes Mina!", ja: "「前から5番目」の5人の中にミナちゃんも入っているよ！" }
    }
  }
};
