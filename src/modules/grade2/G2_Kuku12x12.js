// /src/modules/grade2/G2_Kuku12x12.js
import { validateMultiplicationOrder } from "../../engine/FactorOrderValidator";

export const G2_Kuku12x12 = {
  id: "G2_MULT_KUKU_12X12",
  grade: 2,
  domain: "A",
  title: {
    en: "G2-A3: Multiplication Mastery (Kuku & 12×12)",
    ja: "かけ算マスター（九九〜12×12）"
  },
  subtitle: {
    en: "Equal groups, arrays, and multiplication tables up to 12×12",
    ja: "1つ分の数×いくつ分・九九と12×12の計算"
  },
  icon: "Grid",
  basePoints: 10,

  defaultConfig: {
    minMultiplier: 1,
    maxMultiplier: 9, // Default Japanese school standard (9x9), overrideable to 12 or 20!
    enforceStrictFactorOrder: true,
    problemStyle: "mixed",
    allowMissingFactor: false
  },

  overrideSchema: [
    {
      key: "maxMultiplier",
      label: {
        en: "Maximum Multiplication Table (9 for Japanese Kuku, 12 for 12×12)",
        ja: "かけ算の最大段（日本の九九は9、拡張は12〜20）"
      },
      type: "slider",
      min: 5,
      max: 20,
      step: 1
    },
    {
      key: "enforceStrictFactorOrder",
      label: {
        en: "Enforce Japanese Factor Order: (Per Group) × (Number of Groups)",
        ja: "式の順序をチェックする（1つ分の数 × いくつ分）"
      },
      type: "boolean"
    },
    {
      key: "problemStyle",
      label: {
        en: "Question Format",
        ja: "問題の種類"
      },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Mixed (All Types)", ja: "ミックス（すべての問題）" } },
        { value: "numeric", label: { en: "Numeric Drills Only", ja: "計算問題のみ" } },
        { value: "visual_array", label: { en: "Visual Arrays Only", ja: "図・イラスト問題のみ" } },
        { value: "written_story", label: { en: "Written Word Problems Only", ja: "文章題のみ" } }
      ]
    },
    {
      key: "allowMissingFactor",
      label: {
        en: "Include Missing Factor Puzzles (e.g., 7 × □ = 56)",
        ja: "□を使った虫食い算をふくめる（例：7 × □ = 56）"
      },
      type: "boolean"
    }
  ],

  generateProblem(config = this.defaultConfig) {
    const minM = Number(config.minMultiplier) || 1;
    const maxM = Number(config.maxMultiplier) || 9;
    const groupSize = Math.floor(Math.random() * (maxM - minM + 1)) + minM;
    const numGroups = Math.floor(Math.random() * (maxM - minM + 1)) + minM;
    const total = groupSize * numGroups;

    if (config.allowMissingFactor && Math.random() > 0.65) {
      return {
        format: "numeric",
        promptText: {
          en: `Find the missing number in the box: ${groupSize} × □ = ${total}`,
          ja: `□にあてはまる 数を もとめましょう： ${groupSize} × □ = ${total}`
        },
        visualizerType: null,
        inputMode: "single_number",
        expected: { answer: numGroups },
        unitLabel: { en: "", ja: "" }
      };
    }

    const formats =
      config.problemStyle === "mixed"
        ? ["numeric", "visual_array", "written_story"]
        : [config.problemStyle];
    const selectedFormat = formats[Math.floor(Math.random() * formats.length)];

    if (selectedFormat === "written_story" || selectedFormat === "visual_array") {
      const items = [
        { emoji: "🐙", en: "takoyaki balls", ja: "こ", containerEn: "plates", containerJa: "まいのおさら" },
        { emoji: "🍊", en: "mandarins", ja: "こ", containerEn: "bags", containerJa: "つのふくろ" },
        { emoji: "🍰", en: "cakes", ja: "こ", containerEn: "boxes", containerJa: "つの箱" }
      ];
      const item = items[Math.floor(Math.random() * items.length)];

      return {
        format: selectedFormat,
        promptText: {
          en: `There are ${numGroups} ${item.containerEn}. Each has ${groupSize} ${item.en}. Write the multiplication equation and find the total.`,
          ja: `${numGroups}${item.containerJa}が あります。1つに ${groupSize}${item.ja}ずつ 入っています。かけ算の しきを かいて、ぜんぶの 数を もとめましょう。`
        },
        visualizerType: "GroupingPlateVisualizer",
        visualizerProps: { groupSize, numGroups, itemEmoji: item.emoji },
        inputMode: "equation_and_answer",
        expected: {
          multiplicand: groupSize,
          multiplier: numGroups,
          answer: total,
          strictOrder: config.enforceStrictFactorOrder
        },
        unitLabel: {
          en: item.en,
          ja: item.ja
        }
      };
    }

    return {
      format: "numeric",
      promptText: {
        en: `Calculate: ${groupSize} × ${numGroups}`,
        ja: `つぎの 計算を しましょう： ${groupSize} × ${numGroups}`
      },
      visualizerType: null,
      inputMode: "single_number",
      expected: { answer: total },
      unitLabel: { en: "", ja: "" }
    };
  },

  validate(userResponse, expected) {
    return validateMultiplicationOrder(userResponse, expected);
  },

  dictionary: {
    summary: {
      en: "Multiplication finds the total fast when you have equal groups of the same size.",
      ja: "同じ数のまとまりがいくつかあるとき、ぜんぶの数をはやく求める計算です。"
    },
    goldenRule: {
      en: "(Number in 1 Group) × (Number of Groups) = Total",
      ja: "「1つ分の数」 × 「いくつ分」 ＝ 「ぜんぶの数」"
    },
    steps: [
      {
        title: { en: "Step 1: Find the '1 Group' number", ja: "ステップ1：「1つ分の数」をみつける" },
        text: {
          en: "Look for how many items are inside ONE plate, box, or bag. This number always goes FIRST.",
          ja: "1まいのおさらや、1つの箱に何こ入っているかをさがします。この数をしきの最初に書きます。"
        }
      },
      {
        title: { en: "Step 2: Find 'How Many Groups'", ja: "ステップ2：「いくつ分」をみつける" },
        text: {
          en: "Count how many plates, boxes, or bags there are. This number goes SECOND.",
          ja: "おさらや箱がいくつあるかを数えます。この数を「×」のうしろに書きます。"
        }
      },
      {
        title: { en: "Step 3: Multiply to find the Total", ja: "ステップ3：九九（または12×12）で答えを出す" },
        text: {
          en: "Use your multiplication table (up to 12×12) to calculate the final product.",
          ja: "かけ算の九九（または12×12）を使って、ぜんぶの数を計算します。"
        }
      }
    ],
    workedExample: {
      problem: {
        en: "There are 4 bags with 3 apples in each bag. How many apples in total?",
        ja: "ふくろが4つあります。1つのふくろにリンゴが3こずつ入っています。ぜんぶで何こですか？"
      },
      correctEquation: {
        en: "3 × 4 = 12 (Answer: 12 apples)",
        ja: "3 × 4 = 12 （こたえ：12こ）"
      },
      commonMistake: {
        en: "Writing 4 × 3 = 12 means 4 apples in 3 bags! Always put the 'per bag' number first.",
        ja: "4 × 3 = 12 と書くと「4こ入りのふくろが3つ」という意味になってしまいます。かならず「1つ分の数（3）」を先に書こう！"
      }
    }
  }
};
