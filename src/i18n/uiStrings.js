// /src/i18n/uiStrings.js
export const uiStrings = {
  appName: {
    en: "SANSŪ QUEST",
    ja: "算数クエスト"
  },
  appTagline: {
    en: "Bilingual Elementary Math Adventure (Grades 1–6)",
    ja: "バイリンガル小学生算数アドベンチャー（小1〜小6）"
  },
  nav: {
    worldMap: { en: "Quest Map", ja: "クエストマップ" },
    stickerBook: { en: "Sticker Book", ja: "シール帳" },
    mistakes: { en: "Mistake Note", ja: "まちがいノート" },
    dictionary: { en: "Math Dictionary", ja: "算数辞典" },
    parentHub: { en: "Parent Hub", ja: "保護者管理" },
    logout: { en: "Switch User", ja: "ユーザー切替" },
    soundOn: { en: "Sound ON", ja: "音 ON" },
    soundOff: { en: "Muted", ja: "消音" }
  },
  grades: {
    1: { en: "Grade 1", ja: "小学1年生", short: { en: "G1", ja: "小1" }, theme: { en: "Waku-Waku Forest", ja: "わくわくの森と虫たち" } },
    2: { en: "Grade 2", ja: "小学2年生", short: { en: "G2", ja: "小2" }, theme: { en: "Deep Sea & Kaiju", ja: "深海と怪獣エクスプローラー" } },
    3: { en: "Grade 3", ja: "小学3年生", short: { en: "G3", ja: "小3" }, theme: { en: "Prehistoric Dino Kingdom", ja: "恐竜キングダム" } },
    4: { en: "Grade 4", ja: "小学4年生", short: { en: "G4", ja: "小4" }, theme: { en: "Galactic Space Odyssey", ja: "ギャラクシー宇宙探検" } },
    5: { en: "Grade 5", ja: "小学5年生", short: { en: "G5", ja: "小5" }, theme: { en: "Sengoku Samurai & Castles", ja: "戦国サムライと名城" } },
    6: { en: "Grade 6", ja: "小学6年生", short: { en: "G6", ja: "小6" }, theme: { en: "Cyber Mecha & Mythic Legends", ja: "サイバーメカ＆神話伝説" } }
  },
  domains: {
    ALL: { en: "All Domains", ja: "すべての領域" },
    A: { en: "A: Numbers & Calculation", ja: "A：数と計算" },
    B: { en: "B: Shapes & Geometry", ja: "B：図形" },
    C: { en: "C: Measurement & Relations", ja: "C：測定・変化と関係" },
    D: { en: "D: Data & Relations", ja: "D：データの活用" }
  },
  auth: {
    whoIsPlaying: { en: "Who's Playing Today?", ja: "きょうは だれが プレイする？" },
    selectAvatarOrLogin: { en: "Tap your character card or sign in as a Parent", ja: "じぶんのアイコンをタップするか、保護者ログインしてください" },
    kidTab: { en: "Kid Player Login", ja: "キッズログイン" },
    parentTab: { en: "Parent / Teacher", ja: "保護者・先生" },
    enterPinFor: { en: "Enter Secret PIN for", ja: "の暗証番号（PIN）を入力" },
    linkFamilyCode: { en: "Link Family Code (New Device)", ja: "ファミリーコードで追加（新しい端末）" },
    familyCodeLabel: { en: "6-Character Family Code", ja: "6けたのファミリーコード" },
    usernameLabel: { en: "Kid Username", ja: "キッズのログインID" },
    pinLabel: { en: "4–6 Digit PIN", ja: "4〜6けたの暗証番号（PIN）" },
    emailLabel: { en: "Parent Email Address", ja: "保護者のメールアドレス" },
    passwordLabel: { en: "Password", ja: "パスワード" },
    displayNameLabel: { en: "Parent Name", ja: "保護者のお名前" },
    loginBtn: { en: "Start Adventure!", ja: "ぼうけんをはじめる！" },
    parentLoginBtn: { en: "Sign In to Parent Hub", ja: "保護者ダッシュボードへ" },
    parentSignupBtn: { en: "Create Parent Account", ja: "保護者アカウントを作成" },
    needAccount: { en: "New here? Create a Parent Account", ja: "はじめてですか？ 保護者アカウントを作成" },
    haveAccount: { en: "Already have an account? Sign In", ja: "すでにアカウントをお持ちの方はこちら" },
    quickDemoChild: { en: "Instant Play (Demo Student)", ja: "すぐにあそぶ（デモ児童モード）" },
    quickDemoParent: { en: "Instant Demo Parent", ja: "デモ保護者モードで試す" }
  },
  runner: {
    question: { en: "Question", ja: "もんだい" },
    howToSolve: { en: "How to Solve This", ja: "やり方を見る" },
    scratchpad: { en: "Scratchpad", ja: "メモ・筆算ペン" },
    clearInk: { en: "Clear Ink", ja: "メモを消す" },
    submit: { en: "Check Answer!", ja: "こたえあわせ！" },
    nextQuestion: { en: "Next Problem →", ja: "つぎのもんだいへ →" },
    finishQuest: { en: "Complete Quest! 🎉", ja: "クエストクリア！ 🎉" },
    correctTitle: { en: "Awesome! Correct!", ja: "大せいかい！すごい！" },
    wrongTitle: { en: "Not quite! Let's check:", ja: "おしい！もういちど見てみよう：" },
    pedagogicalTitle: { en: "Check the Equation Order!", ja: "しきの順番に気をつけよう！" },
    feverMode: { en: "🔥 1.5x FEVER COMBO!", ja: "🔥 1.5倍 フィーバーコンボ中！" },
    bountyActive: { en: "⭐ 2x PARENT MISSION BOUNTY", ja: "⭐ 2倍ボーナス！今日のおすすめミッション" },
    equationLabel: { en: "Equation (Shiki)", ja: "しき（式）" },
    answerLabel: { en: "Answer (Kotae)", ja: "こたえ（答え）" },
    quotientLabel: { en: "Quotient", ja: "商（こたえ）" },
    remainderLabel: { en: "Remainder (Amari)", ja: "あまり" },
    numeratorLabel: { en: "Numerator (Top)", ja: "分子（うえ）" },
    denominatorLabel: { en: "Denominator (Bottom)", ja: "分母（した）" }
  },
  stickers: {
    hubTitle: { en: "Collectible Sticker Book & Play Scenes", ja: "コレクションシール帳＆プレイステージ" },
    albumTab: { en: "Sticker Album (30)", ja: "シール図鑑（30種）" },
    sceneTab: { en: "Play Scene Canvas", ja: "シールあそびステージ" },
    gachaTab: { en: "Sticker Gachapon", ja: "シールガチャポン" },
    pullGacha: { en: "Spin Gachapon (10 Coins)", ja: "ガチャをまわす（10コイン）" },
    rarityCommon: { en: "Common", ja: "ノーマル" },
    raritySilver: { en: "Silver Foil", ja: "シルバーホイル" },
    rarityGold: { en: "Prismatic Boss Foil", ja: "ゴールドプリズム・ボス" }
  }
};
