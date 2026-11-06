// /src/modules/_template/ModuleTemplate.js
/**
 * Boilerplate Template for adding a new Bilingual Problem Module in a single file.
 * Every module is 100% self-contained with EN/JA strings, Parent Override Schema,
 * Problem Generator (Numeric, Visual, and Written Word Problems), Validator, and Sansū Jiten Dictionary!
 */
export const ModuleTemplate = {
  id: "GX_DOMAIN_EXAMPLE",
  grade: 1,
  domain: "A", // A: Numbers/Calc, B: Geometry, C: Measurement/Change, D: Data
  title: {
    en: "Topic Title in English",
    ja: "日本語の単元タイトル"
  },
  subtitle: {
    en: "Short description of skills covered",
    ja: "学習する内容のわかりやすい説明"
  },
  icon: "Sparkles",
  basePoints: 10,

  defaultConfig: {
    maxNumber: 10,
    problemStyle: "mixed" // "numeric" | "visual" | "written_story" | "mixed"
  },

  overrideSchema: [
    {
      key: "maxNumber",
      label: { en: "Maximum Number", ja: "最大の数" },
      type: "slider",
      min: 5,
      max: 100,
      step: 5
    },
    {
      key: "problemStyle",
      label: { en: "Question Format", ja: "問題の種類" },
      type: "select",
      options: [
        { value: "mixed", label: { en: "Mixed (All Types)", ja: "ミックス（すべて）" } },
        { value: "numeric", label: { en: "Numeric Drills Only", ja: "計算問題のみ" } },
        { value: "visual", label: { en: "Visual Models Only", ja: "図・イラストのみ" } },
        { value: "written_story", label: { en: "Word Problems Only", ja: "文章題のみ" } }
      ]
    }
  ],

  generateProblem(config = this.defaultConfig) {
    const a = Math.floor(Math.random() * (config.maxNumber || 10)) + 1;
    const b = Math.floor(Math.random() * (config.maxNumber || 10)) + 1;
    return {
      format: "numeric",
      promptText: {
        en: `Calculate: ${a} + ${b}`,
        ja: `つぎの計算をしましょう： ${a} + ${b}`
      },
      visualizerType: null,
      visualizerProps: {},
      inputMode: "single_number",
      expected: { answer: a + b },
      unitLabel: { en: "", ja: "" }
    };
  },

  validate(userResponse, expected) {
    const isCorrect = Number(userResponse?.answer) === Number(expected?.answer);
    return { isCorrect };
  },

  dictionary: {
    summary: {
      en: "Brief bilingual summary of the math concept.",
      ja: "この単元のポイントのわかりやすいまとめ。"
    },
    goldenRule: {
      en: "Core formula or rule",
      ja: "たいせつな公式・きまり"
    },
    steps: [
      {
        title: { en: "Step 1", ja: "ステップ1" },
        text: { en: "First step explanation.", ja: "最初のステップの説明。" }
      }
    ],
    workedExample: {
      problem: { en: "Sample problem", ja: "れいだい" },
      correctEquation: { en: "Equation & Answer", ja: "しきとこたえ" },
      commonMistake: { en: "What to watch out for", ja: "よくあるまちがい" }
    }
  }
};
