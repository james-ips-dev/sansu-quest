The updated \*\*Antigravity 2 Master Blueprint (`BLUEPRINT.md`)\*\* below integrates both the \*\*Full Bilingual Toggle (`EN` / `JA`)\*\* and the \*\*Light / Dark Mode Toggle\*\* across the entire Vite architecture.



\### Key Architectural Upgrades Added for Bilingual \& Theme Support:



1\. \*\*Mid-Problem Live Language Switching (`EN ⇄ 日本語`):\*\* `generateProblem()` outputs bilingual text objects (`{ en: "...", ja: "..." }`) for prompts, units, hints, and dictionary steps. If your son is reading a Japanese word problem and gets stuck on phrasing, he can tap the \*\*EN / 日本語\*\* toggle in the header and see the \*\*exact same problem with the exact same numbers\*\* swap languages instantly without resetting his progress.

2\. \*\*Single-File Modularity Preserved:\*\* You still don't have to edit external language JSON files when adding a new math topic. Every `ProblemModule` holds its own `{ en, ja }` strings inside its single plugin file.

3\. \*\*Smart Dark Mode Canvas \& SVG Adaptation:\*\* In Dark Mode (`darkMode: 'class'`), the `<ScratchpadOverlay/>` automatically switches its default pen ink from dark navy to bright chalk-white/cyan so finger handwriting stays visible, and all math SVG visualizers (`HissanGrid`, `DoubleNumberLine`, `AnalogClock`) adapt their stroke colors automatically.



Copy the complete markdown block below and save it as \*\*`BLUEPRINT.md`\*\* in the root of your project repository.



```markdown

\# SANSŪ QUEST (算数クエスト) — Master Specification \& Architecture Blueprint

\*\*Target Platform:\*\* Google Antigravity 2.0 (Multi-Agent Automated Web Development)  

\*\*Core Tech Stack:\*\* Vite 5+, React 18+, Tailwind CSS 3+ (`darkMode: 'class'`), Firebase v10+ Modular SDK (Authentication, Firestore, Hosting), Framer Motion, Lucide React, Canvas-Confetti  

\*\*Languages:\*\* Fully Bilingual (`EN` English / `JA` Japanese — Instant Live Toggle)  

\*\*Themes:\*\* Light Mode ("Sunny Classroom") \& Dark Mode ("Starlight Arcade" — Instant Toggle)  

\*\*Target Users:\*\* Elementary School Student (Grades 1–6) \& Parent Administrator  



\---



\## PART 1: BEGINNER'S STEP-BY-STEP SETUP GUIDE (DO THIS FIRST)



Before telling Antigravity 2 to write the code, follow these steps to set up your cloud database, authentication, hosting, and GitHub connection.



\### Step 1: Set Up Your Firebase Project (Free "Spark" Plan)

1\. Go to the \[Firebase Console](https://console.firebase.google.com/) and sign in with your Google account.

2\. Click \*\*"Create a project"\*\* (or \*\*"Add project"\*\*).

3\. Name it `sansu-quest` (or similar), toggle off Google Analytics (not needed), and click \*\*Create Project\*\*.



\#### 1A. Turn on Authentication (Login System)

1\. In the left sidebar of Firebase, click \*\*Build\*\* -> \*\*Authentication\*\* -> \*\*Get started\*\*.

2\. Under the \*\*Sign-in method\*\* tab, click \*\*Email/Password\*\*.

3\. Toggle \*\*Enable\*\* to ON (leave "Email link" off) and click \*\*Save\*\*.



\#### 1B. Create the Firestore Database

1\. In the left sidebar, click \*\*Build\*\* -> \*\*Firestore Database\*\* -> \*\*Create database\*\*.

2\. Choose a location close to you (e.g., `asia-northeast1 (Tokyo)` or `asia-northeast2 (Osaka)`).

3\. Select \*\*Start in production mode\*\* and click \*\*Create\*\*.

4\. Once created, click the \*\*Rules\*\* tab at the top of Firestore and paste the exact security rules provided in \*\*Part 4.3\*\* of this document, then click \*\*Publish\*\*.



\#### 1C. Get Your Secret Firebase Keys

1\. Click the \*\*Gear Icon (Project Overview)\*\* at the top left -> \*\*Project settings\*\*.

2\. Scroll down to the \*\*Your apps\*\* section and click the \*\*Web icon (`</>`)\*\*.

3\. Type `sansu-quest-web` as the nickname, check the box for \*\*"Also set up Firebase Hosting"\*\*, and click \*\*Register app\*\*.

4\. You will see a code block containing `const firebaseConfig = { ... }`. Keep this page open or copy those values—you will put them into your `.env.local` file in Step 3.



\### Step 2: Set Up GitHub for Version Control

1\. Go to \[GitHub.com](https://github.com/) and sign in.

2\. Click the \*\*`+`\*\* icon in the top right -> \*\*New repository\*\*.

3\. Name it `sansu-quest`, set it to \*\*Private\*\*, and click \*\*Create repository\*\*.



\### Step 3: Initialize Vite in Antigravity 2

1\. Open \*\*Antigravity 2\*\* and open a new workspace linked to your `sansu-quest` GitHub repository.

2\. Place this `BLUEPRINT.md` file in the root folder of your workspace.

3\. Create a file named `.env.local` in the root folder and paste your Firebase keys from Step 1C:

&#x20;  ```env

&#x20;  VITE\_FIREBASE\_API\_KEY="your-api-key"

&#x20;  VITE\_FIREBASE\_AUTH\_DOMAIN="your-project-id.firebaseapp.com"

&#x20;  VITE\_FIREBASE\_PROJECT\_ID="your-project-id"

&#x20;  VITE\_FIREBASE\_STORAGE\_BUCKET="your-project-id.appspot.com"

&#x20;  VITE\_FIREBASE\_MESSAGING\_SENDER\_ID="your-sender-id"

&#x20;  VITE\_FIREBASE\_APP\_ID="your-app-id"

&#x20;  ```

&#x20;  \*(Note: `.env.local` is automatically ignored by Git so your keys stay private on your machine).\*



\### Step 4: How to Deploy to Firebase Hosting (When Ready)

Once Antigravity 2 builds the app, run these commands in the Antigravity terminal to publish it live:

1\. Log into Firebase CLI: `npx firebase-tools login`

2\. Initialize Firebase in the folder: `npx firebase-tools init`

&#x20;  \* Select \*\*Firestore\*\* and \*\*Hosting: Configure files for Firebase Hosting\*\*.

&#x20;  \* Choose \*\*Use an existing project\*\* and select `sansu-quest`.

&#x20;  \* When asked \*"What do you want to use as your public directory?"\*, type \*\*`dist`\*\* (Vite builds into `dist`, not `public`!).

&#x20;  \* When asked \*"Configure as a single-page app (rewrite all urls to /index.html)?"\*, type \*\*`y`\*\*.

&#x20;  \* When asked \*"Set up automatic builds and deploys with GitHub?"\*, type \*\*`y`\*\* if you want every GitHub push to update your live site automatically.

3\. Build and deploy anytime with:

&#x20;  ```bash

&#x20;  npm run build \&\& npx firebase-tools deploy

&#x20;  ```



\---



\## PART 2: VITE SYSTEM ARCHITECTURE, BILINGUAL ENGINE \& THEME ENGINE



\*\*Directive for Antigravity Agents:\*\* This project MUST be built using \*\*Vite + React + Tailwind CSS\*\*. Do NOT use Create-React-App, Next.js, or monolithic vanilla HTML/JS files.



\### 2.1 Complete Vite Directory Layout

```text

sansu-quest/

├── .env.local                        # Firebase environment variables (VITE\_\*)

├── index.html                        # Vite entry HTML (mobile viewport locked, Noto Sans JP + Nunito fonts)

├── package.json                      # Dependencies \& scripts

├── vite.config.js                    # Vite configuration

├── tailwind.config.js                # darkMode: 'class', custom kid-friendly light/dark palettes

├── postcss.config.js

├── firebase.json                     # Firebase Hosting config (public: "dist")

├── firestore.rules                   # Firestore security rules

└── src/

&#x20;   ├── main.jsx                      # React DOM root mount

&#x20;   ├── App.jsx                       # Router + Context Providers (Auth, Language, Theme, Sound)

&#x20;   ├── index.css                     # Tailwind directives, dark-mode transitions \& foil sticker shaders

&#x20;   ├── config/

&#x20;   │   └── firebase.js               # Primary + Secondary Firebase App initialization

&#x20;   ├── i18n/

&#x20;   │   └── uiStrings.js              # Global UI chrome translations (Navbar, Buttons, Dashboard labels)

&#x20;   ├── context/

&#x20;   │   ├── AuthContext.jsx           # Handles Parent \& Child login states

&#x20;   │   ├── LanguageContext.jsx       # Global EN / JA state + `t()` bilingual object resolver

&#x20;   │   ├── ThemeContext.jsx          # Global Light / Dark mode state (`document.documentElement.classList`)

&#x20;   │   └── SoundContext.jsx          # Web Audio API synth effects (zero external MP3 dependencies)

&#x20;   ├── engine/

&#x20;   │   ├── ModuleRegistry.js         # Central Plug-and-Play Problem Type Registry

&#x20;   │   ├── ProblemRunner.jsx         # Universal wrapper that renders any registered module

&#x20;   │   ├── OverrideEngine.js         # Merges default module configs with Parent Firestore overrides

&#x20;   │   ├── RewardEngine.js           # Calculates XP, streaks, and Sticker Book unlocks

&#x20;   │   └── FactorOrderValidator.js   # Enforces Japanese (Group Size) x (Groups) rule

&#x20;   ├── modules/                      # MODULAR PLUG-AND-PLAY PROBLEM TYPES (Self-contained EN/JA)

&#x20;   │   ├── index.js                  # Auto-imports and registers all problem plugins

&#x20;   │   ├── grade1/

&#x20;   │   │   ├── G1\_CherryAddition.js  # Sakuranbo keisan (10-bonds)

&#x20;   │   │   ├── G1\_ClockReading.js    # Analog clock hour/half-hour

&#x20;   │   │   └── ...

&#x20;   │   ├── grade2/

&#x20;   │   │   ├── G2\_HissanAddSub.js    # Stepped vertical addition/subtraction

&#x20;   │   │   ├── G2\_Kuku12x12.js       # Multiplication 1x1 up to 12x12

&#x20;   │   │   └── ...

&#x20;   │   ├── grade3/ ...

&#x20;   │   ├── grade4/ ...

&#x20;   │   ├── grade5/ ...

&#x20;   │   ├── grade6/ ...

&#x20;   │   └── \_template/

&#x20;   │       └── ModuleTemplate.js     # Boilerplate for adding new bilingual problem types in 1 file

&#x20;   ├── components/

&#x20;   │   ├── common/

&#x20;   │   │   ├── Navbar.jsx            # Contains persistent \[EN | 日本語] and \[☀️ | 🌙] toggles

&#x20;   │   │   ├── LanguageToggle.jsx    # Instant pill switch for English / Japanese

&#x20;   │   │   ├── ThemeToggle.jsx       # Animated Sun / Moon switch for Light / Dark mode

&#x20;   │   │   ├── MathKeypad.jsx        # Custom touch keypad (fractions, R, decimals, 0-9)

&#x20;   │   │   └── ScratchpadOverlay.jsx # Transparent finger/stylus drawing canvas (theme-aware ink)

&#x20;   │   ├── visualizers/              # Reusable interactive math visual scaffolds (Light/Dark SVG adaptive)

&#x20;   │   │   ├── CherrySplitVisualizer.jsx

&#x20;   │   │   ├── HissanGridVisualizer.jsx

&#x20;   │   │   ├── TapeDiagramVisualizer.jsx

&#x20;   │   │   ├── DoubleNumberLineVisualizer.jsx

&#x20;   │   │   ├── AnalogClockVisualizer.jsx

&#x20;   │   │   ├── GeometryCanvasVisualizer.jsx

&#x20;   │   │   └── FractionBarVisualizer.jsx

&#x20;   │   ├── stickers/                 # COLLECTIBLE STICKER BOOK ENGINE

&#x20;   │   │   ├── StickerBookHub.jsx    # Grade 1-6 album selector \& progress bar

&#x20;   │   │   ├── StickerAlbumPage.jsx  # Grid of locked silhouettes \& unlocked foil stickers

&#x20;   │   │   ├── StickerCanvasScene.jsx# Drag-and-drop scene where kids place stickers

&#x20;   │   │   ├── StickerUnlockModal.jsx# Celebratory pack-opening animation

&#x20;   │   │   └── stickerCatalog.js     # Bilingual definitions of all 180 stickers across Grades 1-6

&#x20;   │   ├── dictionary/               # SANSŪ JITEN (BILINGUAL CONCEPT DICTIONARY)

&#x20;   │   │   ├── DictionaryModal.jsx   # Searchable EN/JA guide \& "How to solve this" popup

&#x20;   │   │   └── WorkedExamplePlayer.jsx # Animated step-by-step demonstration

&#x20;   │   ├── student/

&#x20;   │   │   ├── StudentDashboard.jsx  # World map by Grade \& Domain, XP bar, Daily Streak

&#x20;   │   │   └── MistakeNotebook.jsx   # "Machigai Nōto" review mode for double points

&#x20;   │   └── parent/

&#x20;   │       ├── ParentDashboard.jsx   # Analytics, accuracy charts, session history (EN/JA)

&#x20;   │       ├── ChildAccountManager.jsx # Create/manage child alias accounts

&#x20;   │       └── OverrideControlPanel.jsx # Auto-generated bilingual UI sliders for module overrides

```



\### 2.2 Bilingual (`EN` / `JA`) Architecture (`LanguageContext.jsx`)

1\. \*\*Complete Coverage:\*\* Every piece of text in the app—navbar buttons, world map titles, math word problems, units, hints, error messages, Concept Dictionary explanations, Sticker names, and Parent Dashboard controls—MUST support both \*\*English (`en`)\*\* and \*\*Japanese (`ja`)\*\*.

2\. \*\*Live Mid-Problem Switching:\*\*

&#x20;  \* Tapping the \*\*`\[EN | 日本語]`\*\* toggle in the top navigation bar must switch the language of the currently active math problem \*\*instantly without regenerating a new problem\*\*.

&#x20;  \* To achieve this, `generateProblem()` always returns bilingual objects `{ en: "...", ja: "..." }` for `promptText`, `unitLabel`, and `hint`.

3\. \*\*The `t()` Resolver Helper:\*\*

&#x20;  \* `LanguageContext.jsx` exposes `{ lang, setLang, toggleLang, t }`.

&#x20;  \* `t(val)` accepts either a string or an object `{ en, ja }`. If given `{ en, ja }`, it returns `val\[lang] ?? val.en`.

&#x20;  \* Preference is persisted in `localStorage.getItem('sansu\_lang')` and synced to the user's Firestore document (`preferredLang: "en" | "ja"`).



\### 2.3 Light \& Dark Mode Architecture (`ThemeContext.jsx`)

1\. \*\*Tailwind Class Strategy:\*\* Configure `tailwind.config.js` with `darkMode: 'class'`.

2\. \*\*Visual Palettes:\*\*

&#x20;  \* \*\*Light Mode ("Sunny Classroom"):\*\* Warm cream/sky background (`bg-amber-50/40`, cards `bg-white`, text `text-slate-800`, crisp borders `border-slate-200`).

&#x20;  \* \*\*Dark Mode ("Starlight Arcade"):\*\* Deep cosmic slate background (`dark:bg-slate-950`, cards `dark:bg-slate-900`, text `dark:text-slate-100`, glowing borders `dark:border-slate-800`).

3\. \*\*Adaptive Scratchpad \& Visualizer Contrast:\*\*

&#x20;  \* In `<ScratchpadOverlay />`, the default pen color MUST automatically switch between \*\*Deep Navy (`#1e293b`)\*\* in Light Mode and \*\*Bright Chalk Cyan (`#38bdf8`)\*\* in Dark Mode so the child's handwriting is always high-contrast.

&#x20;  \* All SVG visualizers (`HissanGrid`, `DoubleNumberLine`, `AnalogClock`, `GeometryCanvas`) must use `stroke="currentColor"` or explicit `dark:stroke-\*` and `dark:fill-\*` classes so grid lines, clock hands, and geometric shapes are crisp in both modes.

4\. \*\*Persistence:\*\* Toggling the Sun/Moon icon updates `document.documentElement.classList.toggle('dark')`, saves to `localStorage.getItem('sansu\_theme')`, and syncs to Firestore (`preferredTheme: "light" | "dark"`).



\---



\## PART 3: MODULAR PLUG-AND-PLAY PROBLEM ARCHITECTURE (BILINGUAL)



\*\*Core Requirement:\*\* New math problem types must be addable in a single file inside `/src/modules/gradeX/` without editing external translation files, the core runner, the dictionary UI, or the parent dashboard code.



\### 3.1 Standardized Bilingual `ProblemModule` Plugin Contract

Antigravity agents must implement `/src/engine/ModuleRegistry.js` and enforce this exact interface for all modules:



```javascript

// Example Plugin: /src/modules/grade2/G2\_Kuku12x12.js

export const G2\_Kuku12x12 = {

&#x20; id: "G2\_MULT\_KUKU\_12X12",

&#x20; grade: 2,

&#x20; domain: "A", // A: Numbers/Calc, B: Geometry, C: Measurement/Change, D: Data

&#x20; title: {

&#x20;   en: "Multiplication Mastery (Kuku \& 12×12)",

&#x20;   ja: "かけ算マスター（九九〜12×12）"

&#x20; },

&#x20; subtitle: {

&#x20;   en: "Equal groups, arrays, and multiplication tables up to 12×12",

&#x20;   ja: "1つ分の数×いくつ分・九九と12×12の計算"

&#x20; },

&#x20; icon: "Grid",

&#x20; basePoints: 10,



&#x20; // 1. DEFAULT PARAMETERS \& BILINGUAL PARENT OVERRIDE SCHEMA

&#x20; defaultConfig: {

&#x20;   minMultiplier: 1,

&#x20;   maxMultiplier: 9, // Default Japanese school standard (9x9)

&#x20;   enforceStrictFactorOrder: true, // (Group Size) x (Number of Groups)

&#x20;   problemStyle: "mixed", // "numeric", "visual\_array", "written\_story", "mixed"

&#x20;   allowMissingFactor: false

&#x20; },

&#x20; overrideSchema: \[

&#x20;   {

&#x20;     key: "maxMultiplier",

&#x20;     label: {

&#x20;       en: "Maximum Multiplication Table (9 for Japanese Kuku, 12 for 12×12)",

&#x20;       ja: "かけ算の最大段（日本の九九は9、拡張は12〜20）"

&#x20;     },

&#x20;     type: "slider",

&#x20;     min: 5,

&#x20;     max: 20,

&#x20;     step: 1

&#x20;   },

&#x20;   {

&#x20;     key: "enforceStrictFactorOrder",

&#x20;     label: {

&#x20;       en: "Enforce Japanese Factor Order: (Per Group) × (Number of Groups)",

&#x20;       ja: "式の順序をチェックする（1つ分の数 × いくつ分）"

&#x20;     },

&#x20;     type: "boolean"

&#x20;   },

&#x20;   {

&#x20;     key: "problemStyle",

&#x20;     label: {

&#x20;       en: "Question Format",

&#x20;       ja: "問題の種類"

&#x20;     },

&#x20;     type: "select",

&#x20;     options: \[

&#x20;       { value: "mixed", label: { en: "Mixed (All Types)", ja: "ミックス（すべての問題）" } },

&#x20;       { value: "numeric", label: { en: "Numeric Drills Only", ja: "計算問題のみ" } },

&#x20;       { value: "visual\_array", label: { en: "Visual Arrays Only", ja: "図・イラスト問題のみ" } },

&#x20;       { value: "written\_story", label: { en: "Written Word Problems Only", ja: "文章題のみ" } }

&#x20;     ]

&#x20;   },

&#x20;   {

&#x20;     key: "allowMissingFactor",

&#x20;     label: {

&#x20;       en: "Include Missing Factor Puzzles (e.g., 7 × □ = 56)",

&#x20;       ja: "□を使った虫食い算をふくめる（例：7 × □ = 56）"

&#x20;     },

&#x20;     type: "boolean"

&#x20;   }

&#x20; ],



&#x20; // 2. BILINGUAL PROBLEM GENERATOR

&#x20; // Returns both EN and JA text so switching language mid-problem is instant!

&#x20; generateProblem(config) {

&#x20;   const groupSize = Math.floor(Math.random() \* (config.maxMultiplier - config.minMultiplier + 1)) + config.minMultiplier;

&#x20;   const numGroups = Math.floor(Math.random() \* (config.maxMultiplier - config.minMultiplier + 1)) + config.minMultiplier;

&#x20;   const total = groupSize \* numGroups;



&#x20;   const formats = config.problemStyle === "mixed" 

&#x20;     ? \["numeric", "visual\_array", "written\_story"] 

&#x20;     : \[config.problemStyle];

&#x20;   const selectedFormat = formats\[Math.floor(Math.random() \* formats.length)];



&#x20;   if (selectedFormat === "written\_story") {

&#x20;     return {

&#x20;       format: "written\_story",

&#x20;       promptText: {

&#x20;         en: `There are ${numGroups} plates. Each plate has ${groupSize} takoyaki balls. Write the multiplication expression and find the total number of takoyaki balls.`,

&#x20;         ja: `おさらが ${numGroups}まい あります。1まいの おさらに たこやきが ${groupSize}こずつ のっています。かけ算の しきを かいて、ぜんぶで 何こあるか もとめましょう。`

&#x20;       },

&#x20;       visualizerType: "GroupingPlateVisualizer",

&#x20;       visualizerProps: { groupSize, numGroups, itemIcon: "takoyaki" },

&#x20;       inputMode: "equation\_and\_answer", // Requires \[a] x \[b] = \[total]

&#x20;       expected: {

&#x20;         multiplicand: groupSize,

&#x20;         multiplier: numGroups,

&#x20;         answer: total,

&#x20;         strictOrder: config.enforceStrictFactorOrder

&#x20;       },

&#x20;       unitLabel: {

&#x20;         en: "takoyaki balls",

&#x20;         ja: "こ"

&#x20;       }

&#x20;     };

&#x20;   }



&#x20;   // Default numeric return

&#x20;   return {

&#x20;     format: "numeric",

&#x20;     promptText: {

&#x20;       en: `Calculate: ${groupSize} × ${numGroups}`,

&#x20;       ja: `つぎの 計算を しましょう： ${groupSize} × ${numGroups}`

&#x20;     },

&#x20;     visualizerType: null,

&#x20;     inputMode: "single\_number",

&#x20;     expected: { answer: total },

&#x20;     unitLabel: { en: "", ja: "" }

&#x20;   };

&#x20; },



&#x20; // 3. BILINGUAL VALIDATION HOOK

&#x20; validate(userResponse, expected) {

&#x20;   const isTotalCorrect = Number(userResponse.answer) === expected.answer;

&#x20;   if (expected.strictOrder \&\& userResponse.multiplicand !== undefined) {

&#x20;     const isOrderCorrect =

&#x20;       Number(userResponse.multiplicand) === expected.multiplicand \&\&

&#x20;       Number(userResponse.multiplier) === expected.multiplier;

&#x20;     const isSwapped =

&#x20;       Number(userResponse.multiplicand) === expected.multiplier \&\&

&#x20;       Number(userResponse.multiplier) === expected.multiplicand;



&#x20;     if (isTotalCorrect \&\& isSwapped \&\& expected.multiplicand !== expected.multiplier) {

&#x20;       return {

&#x20;         isCorrect: false,

&#x20;         isPedagogicalWarning: true,

&#x20;         feedback: {

&#x20;           en: `Your total (${expected.answer}) is right, but watch the order! In Japanese math, we write (Items in 1 group: ${expected.multiplicand}) × (Number of groups: ${expected.multiplier}). Try swapping them!`,

&#x20;           ja: `こたえの ${expected.answer} は合っていますが、しきの順番に気をつけよう！「1つ分の数（${expected.multiplicand}）× いくつ分（${expected.multiplier}）」の順番でかいてみよう！`

&#x20;         }

&#x20;       };

&#x20;     }

&#x20;     return { isCorrect: isTotalCorrect \&\& isOrderCorrect };

&#x20;   }

&#x20;   return { isCorrect: isTotalCorrect };

&#x20; },



&#x20; // 4. BILINGUAL CONCEPT DICTIONARY ENTRY (SANSŪ JITEN)

&#x20; dictionary: {

&#x20;   summary: {

&#x20;     en: "Multiplication finds the total fast when you have equal groups of the same size.",

&#x20;     ja: "同じ数のまとまりがいくつかあるとき、ぜんぶの数をはやく求める計算です。"

&#x20;   },

&#x20;   goldenRule: {

&#x20;     en: "(Number in 1 Group) × (Number of Groups) = Total",

&#x20;     ja: "「1つ分の数」 × 「いくつ分」 ＝ 「ぜんぶの数」"

&#x20;   },

&#x20;   steps: \[

&#x20;     {

&#x20;       title: { en: "Step 1: Find the '1 Group' number", ja: "ステップ1：「1つ分の数」をみつける" },

&#x20;       text: {

&#x20;         en: "Look for how many items are inside ONE plate, box, or bag. This number always goes FIRST.",

&#x20;         ja: "1まいのおさらや、1つの箱に何こ入っているかをさがします。この数をしきの最初に書きます。"

&#x20;       }

&#x20;     },

&#x20;     {

&#x20;       title: { en: "Step 2: Find 'How Many Groups'", ja: "ステップ2：「いくつ分」をみつける" },

&#x20;       text: {

&#x20;         en: "Count how many plates, boxes, or bags there are. This number goes SECOND.",

&#x20;         ja: "おさらや箱がいくつあるかを数えます。この数を「×」のうしろに書きます。"

&#x20;       }

&#x20;     },

&#x20;     {

&#x20;       title: { en: "Step 3: Multiply to find the Total", ja: "ステップ3：九九（または12×12）で答えを出す" },

&#x20;       text: {

&#x20;         en: "Use your multiplication table (up to 12×12) to calculate the final product.",

&#x20;         ja: "かけ算の九九（または12×12）を使って、ぜんぶの数を計算します。"

&#x20;       }

&#x20;     }

&#x20;   ],

&#x20;   workedExample: {

&#x20;     problem: {

&#x20;       en: "There are 4 bags with 3 apples in each bag. How many apples in total?",

&#x20;       ja: "ふくろが4つあります。1つのふくろにリンゴが3こずつ入っています。ぜんぶで何こですか？"

&#x20;     },

&#x20;     correctEquation: {

&#x20;       en: "3 × 4 = 12 (Answer: 12 apples)",

&#x20;       ja: "3 × 4 = 12 （こたえ：12こ）"

&#x20;     },

&#x20;     commonMistake: {

&#x20;       en: "Writing 4 × 3 = 12 means 4 apples in 3 bags! Always put the 'per bag' number first.",

&#x20;       ja: "4 × 3 = 12 と書くと「4こ入りのふくろが3つ」という意味になってしまいます。かならず「1つ分の数（3）」を先に書こう！"

&#x20;     }

&#x20;   }

&#x20; }

};

```



\---



\## PART 4: AUTHENTICATION, ALIAS CHILD ACCOUNTS \& FIRESTORE SCHEMA



\### 4.1 Child Alias Email Architecture (Parent-Tied Account)

Children do not need a real email address.

1\. \*\*Parent Sign-Up:\*\* The parent registers a normal Firebase Auth account using their real email (e.g., `james@example.com`) and password.

2\. \*\*Creating a Child Account:\*\* Inside the Parent Dashboard, the parent enters:

&#x20;  \* Child Display Name (e.g., `Leo`)

&#x20;  \* Child Login Username (e.g., `leo`)

&#x20;  \* Child 4-to-6 digit PIN/Password (e.g., `123456`)

&#x20;  \* Current School Grade (`1` to `6`)

3\. \*\*Under-the-Hood Alias Generation:\*\*

&#x20;  ```javascript

&#x20;  const cleanUsername = username.trim().toLowerCase().replace(/\[^a-z0-9]/g, '');

&#x20;  const parentShortUid = parentUser.uid.slice(0, 6).toLowerCase();

&#x20;  const childAliasEmail = `${cleanUsername}.${parentShortUid}@child.sansuquest.local`;

&#x20;  ```

4\. \*\*Kid-Friendly Login Screen:\*\*

&#x20;  \* On devices where the parent has logged in once, store the family's child profile cards (`{ displayName, username, childAliasEmail, avatar }`) in `localStorage`.

&#x20;  \* When the child opens the app, they see a \*\*"Who's Playing Today? / だれがプレイする？"\*\* screen where they tap their Avatar and enter their 4–6 digit PIN on a big colorful keypad.

&#x20;  \* On a brand-new device, a \*\*"Link Family Code / ファミリーコード入力"\*\* option takes `parentShortUid` + `username` + `PIN`.



\### 4.2 CRITICAL FIX: The Secondary Firebase App Pattern

\*\*Warning for Antigravity Agents:\*\* Calling `createUserWithEmailAndPassword(auth, ...)` on the primary `auth` instance immediately logs out the Parent and logs in as the Child. `/src/config/firebase.js` MUST initialize a secondary Firebase app instance exclusively for child account creation:



```javascript

// /src/config/firebase.js

import { initializeApp } from "firebase/app";

import { getAuth, createUserWithEmailAndPassword, signOut } from "firebase/auth";

import { getFirestore } from "firebase/firestore";



const firebaseConfig = {

&#x20; apiKey: import.meta.env.VITE\_FIREBASE\_API\_KEY,

&#x20; authDomain: import.meta.env.VITE\_FIREBASE\_AUTH\_DOMAIN,

&#x20; projectId: import.meta.env.VITE\_FIREBASE\_PROJECT\_ID,

&#x20; storageBucket: import.meta.env.VITE\_FIREBASE\_STORAGE\_BUCKET,

&#x20; messagingSenderId: import.meta.env.VITE\_FIREBASE\_MESSAGING\_SENDER\_ID,

&#x20; appId: import.meta.env.VITE\_FIREBASE\_APP\_ID

};



export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);



// Secondary App ONLY for Parent creating Child accounts without losing Parent session

const secondaryApp = initializeApp(firebaseConfig, "ChildCreationWorker");

const secondaryAuth = getAuth(secondaryApp);



export async function createChildAuthAccount(aliasEmail, pinPassword) {

&#x20; const userCredential = await createUserWithEmailAndPassword(secondaryAuth, aliasEmail, pinPassword);

&#x20; const childUid = userCredential.user.uid;

&#x20; await signOut(secondaryAuth);

&#x20; return childUid;

}

```



\### 4.3 Firestore Database Schema \& Security Rules



\#### Collections Structure:

\* `users/{uid}`

&#x20; \* `role`: `"parent"` | `"child"`

&#x20; \* `displayName`: string

&#x20; \* `email`: string (real email for parent, alias email for child)

&#x20; \* `parentUid`: string (null for parent, set to parent's `uid` for child)

&#x20; \* `familyCode`: string (first 6 chars of parent's `uid`)

&#x20; \* `preferredLang`: `"en"` | `"ja"`

&#x20; \* `preferredTheme`: `"light"` | `"dark"`

&#x20; \* `currentGrade`: number (1–6, for child)

&#x20; \* `points`: number (total XP/Stars earned)

&#x20; \* `coins`: number (spendable on Gachapon bonus stickers)

&#x20; \* `streakDays`: number

&#x20; \* `lastActiveDate`: string (`YYYY-MM-DD`)

\* `users/{childUid}/moduleOverrides/{moduleId}`

&#x20; \* Written by Parent from the Override Control Panel.

&#x20; \* Example: `{ maxMultiplier: 12, enforceStrictFactorOrder: true, digitsA: 3, updatedAt: Timestamp }`

\* `users/{childUid}/progress/{moduleId}`

&#x20; \* `attempts`: number, `correct`: number, `bestStreak`: number, `masteryStars`: number (0–3), `lastPlayed`: Timestamp

\* `users/{childUid}/stickers/{gradeNumber}`

&#x20; \* `unlockedIds`: array of strings (`\["G2\_S01", "G2\_S04", "G2\_BOSS\_12X12"]`)

&#x20; \* `placedStickers`: array of objects (`\[{ stickerId: "G2\_S01", x: 45, y: 60, scale: 1.1, rotation: -5 }]`)

\* `users/{childUid}/mistakes/{mistakeId}` (\*Machigai Nōto\* / まちがいノート)

&#x20; \* `moduleId`: string, `grade`: number, `problemSnapshot`: object, `childWrongAnswer`: any, `correctAnswer`: any, `resolved`: boolean, `timestamp`: Timestamp



\#### `firestore.rules`:

```javascript

rules\_version = '2';

service cloud.firestore {

&#x20; match /databases/{database}/documents {

&#x20;   function isSignedIn() {

&#x20;     return request.auth != null;

&#x20;   }

&#x20;   function isOwner(uid) {

&#x20;     return isSignedIn() \&\& request.auth.uid == uid;

&#x20;   }

&#x20;   function isParentOf(childUid) {

&#x20;     return isSignedIn() \&\&

&#x20;       get(/databases/$(database)/documents/users/$(childUid)).data.parentUid == request.auth.uid;

&#x20;   }



&#x20;   match /users/{userId} {

&#x20;     allow read: if isOwner(userId) || isParentOf(userId);

&#x20;     allow create: if isSignedIn();

&#x20;     allow update: if isOwner(userId) || isParentOf(userId);



&#x20;     match /{subcollection}/{docId} {

&#x20;       allow read, write: if isOwner(userId) || isParentOf(userId);

&#x20;     }

&#x20;   }

&#x20; }

}

```



\---



\## PART 5: POINTS SYSTEM \& GRADE-BY-GRADE COLLECTIBLE STICKER BOOK



\### 5.1 Points \& Scoring Mechanics

\* \*\*First-Try Correct:\*\* `+10 Points` \& `+2 Sticker Coins`

\* \*\*Streak Combo Multiplier:\*\* Every 5 consecutive correct answers activates `1.5x` Fever Mode (`+15 Points` per question) with celebratory particles.

\* \*\*Solved Using Concept Dictionary / Hint:\*\* `+5 Points` (Encourages learning how to solve rather than guessing).

\* \*\*Mistake Notebook (\*Machigai Nōto\*) Redemption:\*\* Fixing a previously missed problem awards \*\*`+20 Bonus Points`\*\*.



\### 5.2 Grade-by-Grade Collectible Sticker Book System (`StickerBookHub.jsx`)

Each of the 6 grades has its own dedicated, bilingual \*\*Sticker Book (シール帳)\*\* containing \*\*30 unique collectible stickers\*\* (180 stickers total) plus an interactive \*\*Play Scene Canvas\*\* where the child can peel, drag, resize, rotate, and arrange their earned stickers.



\#### The 6 Grade Themes (Bilingual EN / JA):

| Grade | Sticker Book Theme (EN / JA) | Sample Stickers \& Foil Boss Stickers |

| :--- | :--- | :--- |

| \*\*Grade 1 (小1)\*\* | \*\*Waku-Waku Forest / わくわくの森と虫たち\*\* | Kabutomushi (カブトムシ), Kuwagata (クワガタ), Red Panda (レッサーパンダ), \*\*Boss:\*\* Golden Hercules Beetle (黄金ヘラクレス) |

| \*\*Grade 2 (小2)\*\* | \*\*Deep Sea \& Kaiju / 深海と怪獣エクスプローラー\*\* | Giant Squid (ダイオウイカ), Submersible Mecha (しんかいメカ), \*\*Boss:\*\* Prismatic Kraken of the 12×12 Trench (12×12海溝の虹色クラーケン) |

| \*\*Grade 3 (小3)\*\* | \*\*Prehistoric Dino Kingdom / 恐竜キングダム\*\* | Triceratops (トリケラトプス), Mosasaurus (モササウルス), \*\*Boss:\*\* Holographic T-Rex King (ホログラム・ティラノキング) |

| \*\*Grade 4 (小4)\*\* | \*\*Galactic Space Odyssey / ギャラクシー宇宙探検\*\* | Saturn Cruiser (土星クルーザー), Lunar Rover (月面ローバー), \*\*Boss:\*\* Dreadnought Star Command (超銀河スターコマンド) |

| \*\*Grade 5 (小5)\*\* | \*\*Sengoku Samurai \& Castles / 戦国サムライと名城\*\* | Golden Shachihoko (金のしゃちほこ), Shinobi Master (忍びマスター), \*\*Boss:\*\* Shogun's Dragon Kabuto (将軍の龍兜) |

| \*\*Grade 6 (小6)\*\* | \*\*Cyber Mecha \& Mythic Legends / サイバーメカ＆神話伝説\*\* | Raijin Thunder Bot (雷神ロボ), Quantum Phoenix (量子フェニックス), \*\*Boss:\*\* Omega Infinity Mecha (オメガ・インフィニティ機神) |



\#### 4 Ways Stickers Are Unlocked Depending on Score:

1\. \*\*Score Milestone Unlocks:\*\* Every `100 Points` earned in a Grade unlocks the next \*\*Common Sticker\*\* for that Grade's book.

2\. \*\*Accuracy \& Streak Achievements:\*\* Scoring `100%` (10/10) on any module quiz unlocks that module's dedicated \*\*Silver Holographic Sticker\*\*. Completing a module with Parent Overrides raised above default unlocks a \*\*"Challenge Crusher / 超難問クリア"\*\* sticker.

3\. \*\*Domain \& Grade Boss Stickers:\*\* Earning at least 2 Stars on every module in Domain A, B, C, or D unlocks the \*\*Gold Prismatic Foil Boss Sticker\*\* (rendered with an interactive CSS rainbow shimmer shader that reacts to touch/tilt in both Light and Dark modes).

4\. \*\*Sticker Gachapon Machine (ガチャポン):\*\* Kids spend earned Sticker Coins to pull bonus decorative stickers for their Sticker Scene Canvas. Higher math accuracy boosts Rare/Holographic drop rates.



\---



\## PART 6: PARENT ADMIN DASHBOARD \& PRESET OVERRIDE ENGINE



\### 6.1 Parent Dashboard Features (`ParentDashboard.jsx` — Bilingual EN/JA)

1\. \*\*At-a-Glance KPI Cards:\*\* Total problems solved this week, overall accuracy percentage, current streak, and weakest/strongest domains.

2\. \*\*Domain Mastery Radar / Bar Chart:\*\* Visual breakdown across Domain A (Numbers/Calc), Domain B (Geometry), Domain C (Measurement/Relations), and Domain D (Data).

3\. \*\*Mistake Inspector:\*\* Displays the exact problems the child missed, showing the prompt (in EN or JA), what the child entered, and the error category.

4\. \*\*Quick Focus Pinning:\*\* Parent can toggle a \*"Today's Recommended Mission / 今日のおすすめミッション"\* pin on any module, placing it at the top of the child's home screen with a `2x Points` bounty.



\### 6.2 Dynamic Preset Override Control Panel (`OverrideControlPanel.jsx`)

Allows the parent to customize difficulty parameters for any module without editing code:

\* \*\*Number of Digits (`digitsA`, `digitsB`):\*\* Override Grade 2 2-digit addition/subtraction to \*\*3-digit\*\*, \*\*4-digit\*\*, or \*\*5-digit\*\* problems.

\* \*\*Regrouping / Carrying / Borrowing Mode:\*\* Force \*"No Carrying"\*, \*"Always Require Carrying"\*, or \*"Borrowing Across Zeros (e.g., 1000 - 468)"\*.

\* \*\*Multiplication Range:\*\* Slider from `1×1` up to `9×9` (Japanese \*Kuku\*), \*\*`12×12`\*\*, or `20×20`.

\* \*\*Question Modality Filter:\*\* Lock a module to \*"Written Word Problems Only"\*, \*"Visual Only"\*, or \*"Numeric Drills Only"\*.

\* \*\*Strict Pedagogical Rules Toggle:\*\* Toggle Japanese strict factor order (`Group Size × Groups`) ON or OFF.



\---



\## PART 7: VISUALIZERS, MOBILE UI/UX \& BILINGUAL CONCEPT DICTIONARY



\### 7.1 Mobile-First Responsive \& Theme Rules

\* \*\*Persistent Top Controls:\*\* The top bar on every screen includes the \*\*`\[EN | 日本語]`\*\* pill toggle and the \*\*`\[☀️ | 🌙]`\*\* Light/Dark mode toggle.

\* \*\*Viewport Lock During Drills:\*\* Drill screens use `min-h-\[100dvh] flex flex-col justify-between overflow-hidden` on mobile/tablet so the screen never scrolls or bounces while tapping numbers or drawing.

\* \*\*Zero Native Keyboard Popups:\*\* Never use standard `<input type="number">` on mobile. Always use the custom `<MathKeypad />` component docked at the bottom of the screen.

\* \*\*Theme-Adaptive Scratchpad (`<ScratchpadOverlay />`):\*\* A floating Pencil button toggles a transparent HTML5 `<canvas>` over the problem so the child can write carries or draw diagrams with their finger/stylus. Default pen color automatically adapts to Light Mode (`#1e293b`) and Dark Mode (`#38bdf8`).



\### 7.2 Core Interactive Visualizers (`/src/components/visualizers/`)

1\. \*\*`<CherrySplitVisualizer />` (Grade 1):\*\* Interactive node tree for \*Sakuranbo Keisan\* (さくらんぼ計算).

2\. \*\*`<HissanGridVisualizer />` (Grades 2–4):\*\* Authentic Japanese vertical calculation grid (\*Hissan\* / 筆算) with right-to-left digit entry, carry boxes (`くり上がり`), and tap-to-slash borrowing (`くり下がり`).

3\. \*\*`<TapeDiagramVisualizer />` (Grades 2–5):\*\* Dynamic horizontal bar model (\*Tape-zu\* / テープ図) with bilingual labels.

4\. \*\*`<DoubleNumberLineVisualizer />` (Grades 5–6):\*\* Synchronized dual-axis number line (\*Sū-chōsen\* / 数直線) aligning quantities with ratios/percentages.

5\. \*\*`<AnalogClockVisualizer />` (Grades 1–3):\*\* SVG clock with geared draggable hour and minute hands.

6\. \*\*`<GeometryCanvasVisualizer />` (Grades 2–6):\*\* SVG grid rendering polygons, angles with virtual protractor, circle radius/diameter, and 3D unfolding nets (\*tenkaizu\*).



\### 7.3 The Bilingual Concept Dictionary (\*Sansū Jiten\* / 算数辞典)

\* Accessible anytime from the main navigation bar \*\*AND\*\* via a glowing \*\*"How to Solve This / やり方を見る"\*\* button inside every active math problem.

\* Includes step-by-step animated worked examples and a \*\*"Common Traps / よくあるまちがい"\*\* callout box in both English and Japanese.



\---



\## PART 8: COMPLETE JAPANESE ELEMENTARY MATH CURRICULUM MATRIX (GRADES 1–6)



Antigravity agents must implement bilingual modules (`en` \& `ja`) covering all three activity modalities (\*\*Numeric\*\*, \*\*Visual\*\*, and \*\*Written Word Problems\*\*) across each grade below.



\### GRADE 1 (小学1年生)

\* \*\*G1-A1: Numbers to 10 \& 10-Friends (10までの数・10のまとまり)\*\* — Numeric 10-bonds, visual ten-frame trays, written bench/apple stories.

\* \*\*G1-A2: Single-Digit Addition \& Subtraction (たし算とひき算)\*\* — Combining (\*gappei\*), adding on (\*zōka\*), taking away (\*kyūjo\*), and comparison (\*hikaku\*).

\* \*\*G1-A3: Crossing-10 Addition \& Subtraction (くり上がりのあるたし算・くり下がりのあるひき算)\*\* — Interactive \*Sakuranbo Keisan\* cherry splits ($8 + 6$, $13 - 8$).

\* \*\*G1-A4: Three-Number Operations \& Ordinal Numbers (3つの数の計算・なんばんめ)\*\* — Chained operations ($9 - 4 + 3$) and front/back vs. total queue word problems.

\* \*\*G1-B1: 3D \& 2D Shapes (かたちあそび・かたちづくり)\*\* — Boxes, cans, spheres, and triangle pattern composition.

\* \*\*G1-C1: Length Comparison \& Analog Clocks (ながさくらべ・とけい)\*\* — Direct/arbitrary unit comparison and reading analog clocks.

\* \*\*G1-D1: Picture Graphs (えグラフ)\*\* — Sorting items and comparing category counts.



\### GRADE 2 (小学2年生)

\* \*\*G2-A1: Place Value to 10,000 (10000までの数)\*\* — Place value blocks, number lines, and inequality signs ($<, >$).

\* \*\*G2-A2: Vertical Addition \& Subtraction (たし算とひき算の筆算 — Overrideable to 3–5 Digits)\*\* — Stepped `<HissanGridVisualizer />` with multi-column carries and borrowing across zeros, plus Tape Diagram word problems.

\* \*\*G2-A3: Multiplication Mastery (かけ算 九九〜12×12)\*\* — Full $1\\times 1$ to $12\\times 12$ tables, visual arrays, missing factors, and strict `(Per Group) × (Groups)` word problems.

\* \*\*G2-A4: Simple Fractions (分数 $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}$)\*\* — Folding shapes and identifying equal parts.

\* \*\*G2-B1: Triangles, Quadrilaterals, Right Angles \& Boxes (三角形と四角形・箱の形)\*\* — Vertices (\*chōten\*), sides (\*hen\*), right angles (\*chokkaku\*), rectangles, squares, and 3D box components.

\* \*\*G2-C1: Length ($\\text{mm, cm, m}$), Capacity ($\\text{mL, dL, L}$), \& Time Duration (長さ・かさ・時刻と時間)\*\* — Unit conversions and elapsed time word problems.

\* \*\*G2-D1: Tally Tables \& Simple Graphs (表とグラフ)\*\* — Organizing data and reading basic tables.



\### GRADE 3 (小学3年生)

\* \*\*G3-A1: Large Numbers to 100 Million (一億までの数)\*\* — 4-digit Japanese myriad groupings (万) and $\\times 10, \\times 100, \\div 10$.

\* \*\*G3-A2: Multi-Digit Vertical Multiplication (かけ算の筆算)\*\* — $(2\\text{- or }3\\text{-digit}) \\times (1\\text{- or }2\\text{-digit})$ in `<HissanGridVisualizer />`.

\* \*\*G3-A3: Division with Remainders (あまりのあるわり算)\*\* — Calculation up to $12\\times 12$ facts + Written Remainder Interpretation: \*\*Round Up (\*Kiriage\*)\*\* for seating/containers vs. \*\*Round Down (\*Kirisute\*)\*\* for shopping budgets.

\* \*\*G3-A4: Decimals ($0.1$) \& Like-Denominator Fractions (小数と分数)\*\* — Decimal and fraction number lines, addition/subtraction ($2.6 + 1.8$, $\\frac{3}{7} + \\frac{2}{7}$).

\* \*\*G3-B1: Isosceles \& Equilateral Triangles, Circles \& Spheres (二等辺三角形・正三角形・円と球)\*\* — Radius, diameter, and triangle side properties.

\* \*\*G3-C1: Distance ($\\text{km}$) \& Mass ($\\text{g, kg, t}$) (道のりと距離・重さ)\*\* — Spring scale (\*hakari\*) reading and unit conversions.

\* \*\*G3-D1: Bar Graphs \& Two-Way Tables (棒グラフと表)\*\* — Reading varied axis increments and cross-tables.



\### GRADE 4 (小学4年生)

\* \*\*G4-A1: Huge Numbers (億・兆) \& Rounding (がい数・四捨五入)\*\* — \*Shikyū-gonyū\* rounding and min/max reverse-range word problems.

\* \*\*G4-A2: Long Division by 2-Digit Numbers (2けたでわるわり算の筆算)\*\* — Stepped long division in `<HissanGridVisualizer />`.

\* \*\*G4-A3: Order of Operations \& Distributive Law (計算のきまり・かっこを使った式)\*\* — Mixed operations with parentheses and mental math shortcuts.

\* \*\*G4-A4: Decimals (Hundredths/Thousandths) \& Mixed/Improper Fractions (小数×整数・小数÷整数・仮分数と帯分数)\*\* — Decimal operations by whole numbers and mixed number arithmetic.

\* \*\*G4-B1: Angles, Parallel/Perpendicular Lines, Quadrilaterals \& Cube Nets (角の大きさ・垂直と平行・四角形・直方体と立方体)\*\* — Protractor measurement, trapezoids, parallelograms, rhombuses, and 3D nets (\*tenkaizu\*).

\* \*\*G4-C1: Area (面積 $\\text{cm}^2, \\text{m}^2, \\text{a, ha, km}^2$)\*\* — Rectangles, squares, compound L-shapes, and unit conversions.

\* \*\*G4-D1: Line Graphs \& 2x2 Tables (折れ線グラフと二次元表)\*\* — Analyzing slope changes and completing contingency tables.



\### GRADE 5 (小学5年生)

\* \*\*G5-A1: Number Theory: Even/Odd, Factors, Multiples, GCD \& LCM (偶数と奇数・倍数と約数)\*\* — GCD (\*Saidaikōyakusū\*) and LCM (\*Saishōkōbaisū\*) drills and real-world scheduling/tiling problems.

\* \*\*G5-A2: Multiplying \& Dividing by Decimals (小数の倍・小数のかけ算とわり算)\*\* — $3.2 \\times 1.5$, $7.8 \\div 2.4$, and exact decimal remainder tracking.

\* \*\*G5-A3: Unlike Denominator Fractions (分数のたし算とひき算・約分と通分)\*\* — Simplifying (\*yakubun\*), common denominators (\*tsūbun\*), and fraction-decimal conversion.

\* \*\*G5-B1: Area of Polygons, Polygon Angles \& Circle Circumference (三角形・平行四辺形・台形・ひし形の面積・多角形の角・円周)\*\* — Polygon area formulas, angle sums, and $C = d \\times 3.14$.

\* \*\*G5-C1: Volume ($\\text{cm}^3, \\text{m}^3, \\text{L}$) \& Per-Unit Rates (体積・単位量あたりの大きさ)\*\* — 3D volume, water displacement, and population density.

\* \*\*G5-C2: Ratios, Percentages \& \*Wariai\* (割合と百分率・歩合)\*\* — `<DoubleNumberLineVisualizer />` for finding Compared Amount, Ratio, or Original Base Amount (including discounts/markups and \*wari/bu/rin\*).

\* \*\*G5-D1: Averages, Pie Charts \& Band Graphs (平均・円グラフと帯グラフ)\*\* — Calculating averages and percentage distributions.



\### GRADE 6 (小学6年生)

\* \*\*G6-A1: Fraction Multiplication, Division \& Mixed Chains (分数のかけ算とわり算)\*\* — Reciprocals (\*gyakusū\*), mixed fraction/decimal chains, and fraction rate word problems.

\* \*\*G6-B1: Symmetry, Circle Area, Prism/Cylinder Volume \& Scale Drawings (対称な図形・円の面積・角柱と円柱の体積・拡大図と縮図)\*\* — Line/point symmetry, circle and composite leaf areas, $\\text{Base Area} \\times \\text{Height}$, and map scale ratios.

\* \*\*G6-C1: Algebraic Letters ($x, y$), Direct/Inverse Proportion, Ratios ($a:b$) \& Speed (文字と式・比例と反比例・比・速さ)\*\* — Solving ratios, direct/inverse proportion tables and graphs, and Speed/Distance/Time (\*Jisoku, Bunsoku, Byōsoku\*).

\* \*\*G6-D1: Mean/Median/Mode, Histograms \& Combinatorics (データの調べ方・度数分布表とヒストグラム・場合の数)\*\* — Statistical measures and permutations/combinations using interactive tree diagrams (\*jushizu\*).



\---



\## PART 9: ANTIGRAVITY 2 MULTI-AGENT EXECUTION PLAN



Execute this project in \*\*5 sequential phases\*\* to ensure clean builds and zero context truncation:



\### Phase 1: Vite Scaffold, Bilingual/Theme Contexts \& Firebase Auth Core

\* Initialize Vite + React + Tailwind CSS project (`darkMode: 'class'` in `tailwind.config.js`).

\* Build `LanguageContext.jsx` (`EN` / `JA` toggle + `t()` helper) and `ThemeContext.jsx` (Light / Dark mode toggle + `localStorage` \& Firestore sync).

\* Build `/src/config/firebase.js` with Primary App and Secondary Child-Creation App.

\* Build `AuthContext.jsx`, Parent Login/Signup, Kid-Friendly Avatar + PIN Login screen, and `ChildAccountManager.jsx`.



\### Phase 2: Modular Plugin Engine, UI Shell, Custom Keypad \& Theme-Aware Scratchpad

\* Implement `/src/engine/ModuleRegistry.js`, `OverrideEngine.js`, and `ProblemRunner.jsx`.

\* Build `<Navbar />` with persistent `<LanguageToggle />` (`EN | 日本語`) and `<ThemeToggle />` (`☀️ | 🌙`).

\* Build `<MathKeypad />` and `<ScratchpadOverlay />` (with automatic Light/Dark ink color switching).

\* Build `<DictionaryModal />` (\*Sansū Jiten\*) that renders bilingual explanations and worked examples from any registered module.



\### Phase 3: Interactive Visualizers \& Gamification (Points + Bilingual Sticker Books)

\* Build the reusable visualizers in `/src/components/visualizers/` with full Light/Dark SVG support.

\* Build `/src/components/stickers/` (`stickerCatalog.js` with 30 bilingual stickers per grade, `StickerBookHub.jsx`, `StickerAlbumPage.jsx` with CSS holographic foil shaders, `StickerCanvasScene.jsx` drag-and-drop play scene, and the Gachapon machine).

\* Implement `MistakeNotebook.jsx` (\*Machigai Nōto\*) and `RewardEngine.js`.



\### Phase 4: Bilingual Curriculum Module Population (Grades 1–6)

\* Populate `/src/modules/grade1/` through `/src/modules/grade6/` adhering strictly to the bilingual `ProblemModule` contract in Part 3.1 and covering all curriculum units in Part 8 (including $12\\times 12$ multiplication and strict Japanese factor-order validation).



\### Phase 5: Parent Admin Dashboard \& Override Control Panel

\* Build `ParentDashboard.jsx` (bilingual analytics, domain mastery charts, Mistake Inspector, "Pin Mission" bounty toggle).

\* Build `OverrideControlPanel.jsx` that dynamically generates bilingual sliders/toggles from each module's `overrideSchema` and syncs overrides to Firestore (`users/{childUid}/moduleOverrides/{moduleId}`).

\* Verify mobile responsiveness and Light/Dark contrast across phone and tablet viewports, and output `firebase.json` and `firestore.rules`.



```

