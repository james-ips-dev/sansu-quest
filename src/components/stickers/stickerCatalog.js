// /src/components/stickers/stickerCatalog.js

/**
 * 180 Bilingual Collectible Stickers across Grades 1–6 (30 stickers per Grade:
 * 20 Common, 6 Silver Foil, 4 Gold Prismatic Boss Stickers).
 */

const gradeRawData = {
  1: {
    theme: { en: "Waku-Waku Forest & Bugs", ja: "わくわくの森と虫たち" },
    bgGradient: "from-emerald-600 via-green-500 to-lime-400",
    sceneBg: "linear-gradient(180deg, #dcfce7 0%, #bbf7d0 55%, #4ade80 100%)",
    sceneDarkBg: "linear-gradient(180deg, #064e3b 0%, #065f46 55%, #047857 100%)",
    items: [
      // 20 Common
      ["🪲", "Kabutomushi Beetle", "カブトムシ", "common"],
      ["🪲", "Kuwagata Stag", "ノコギリクワガタ", "common"],
      ["🐼", "Red Panda", "レッサーパンダ", "common"],
      ["🐿️", "Acorn Squirrel", "どんぐりリス", "common"],
      ["🦋", "Swallowtail Butterfly", "アゲハチョウ", "common"],
      ["🐞", "Seven-Spot Ladybug", "ナナホシテントウ", "common"],
      ["🐸", "Rain Tree Frog", "アマガエル", "common"],
      ["🦊", "Forest Kitsune", "森のキツネ", "common"],
      ["🦉", "Sleepy Owl", "フクロウ博士", "common"],
      ["🐝", "Honey Bee Worker", "ミツバチ", "common"],
      ["🐇", "Clover Bunny", "クローバーうさぎ", "common"],
      ["🦔", "Spiky Hedgehog", "ハリネズミ", "common"],
      ["🍄", "Lucky Toadstool", "ラッキーきのこ", "common"],
      ["🌻", "Sunny Sunflower", "ひまわり", "common"],
      ["🍒", "Sakuranbo Twins", "さくらんぼツインズ", "common"],
      ["🐢", "Pond Turtle", "池のカメさん", "common"],
      ["🦌", "Spotted Fawn", "バンビ鹿", "common"],
      ["🐛", "Hungry Caterpillar", "はらぺこあおむし", "common"],
      ["🦗", "Jumping Grasshopper", "トノサマバッタ", "common"],
      ["🍀", "Four-Leaf Clover", "四つ葉のクローバー", "common"],
      // 6 Silver Holographic
      ["✨🦋", "Morpho Jewel Wing", "モルフォ蝶（銀ホイル）", "silver"],
      ["✨🪲", "Rainbow Stag Beetle", "ニジイロクワガタ", "silver"],
      ["✨🦊", "Silver Tail Fox", "銀ぎつね", "silver"],
      ["✨🦉", "Clockwork Great Owl", "時計塔の大フクロウ", "silver"],
      ["✨🍒", "10-Bond Cherry Crown", "さくらんぼ計算クラウン", "silver"],
      ["✨🏆", "G1 Challenge Crusher", "小1・超難問クリア章", "silver"],
      // 4 Gold Prismatic Boss
      ["👑🪲", "Golden Hercules Beetle", "黄金ヘラクレスオオカブト", "gold"],
      ["👑🦊", "Forest Guardian Spirit", "わくわく森の守護神", "gold"],
      ["👑🕰️", "Master of Time Dragonfly", "時のオニヤンマ王", "gold"],
      ["👑🌳", "World Tree Monarch", "世界樹のキングエンブレム", "gold"]
    ]
  },
  2: {
    theme: { en: "Deep Sea & Kaiju Explorer", ja: "深海と怪獣エクスプローラー" },
    bgGradient: "from-cyan-600 via-sky-600 to-blue-700",
    sceneBg: "linear-gradient(180deg, #bae6fd 0%, #38bdf8 50%, #0369a1 100%)",
    sceneDarkBg: "linear-gradient(180deg, #082f49 0%, #0c4a6e 50%, #020617 100%)",
    items: [
      ["🦑", "Giant Squid", "ダイオウイカ", "common"],
      ["🤿", "Submersible Mecha", "しんかいメカ", "common"],
      ["🦈", "Hammerhead Shark", "シュモクザメ", "common"],
      ["🐙", "Takoyaki Octopus", "たこやきオクトパス", "common"],
      ["🐡", "Pufferfish Balloon", "ハリセンボン", "common"],
      ["🐬", "Sonic Dolphin", "ソニックイルカ", "common"],
      ["🐳", "Blue Whale Cruiser", "シロナガスクジラ", "common"],
      ["🦀", "Spider Crab Tank", "タカアシガニ", "common"],
      ["🪼", "Neon Jellyfish", "ネオンクラゲ", "common"],
      ["🐠", "Clownfish Scout", "カクレクマノミ", "common"],
      ["🐢", "Emerald Sea Turtle", "ウミガメ", "common"],
      ["🦭", "Arctic Seal", "アザラシ隊長", "common"],
      ["🐚", "Nautilus Shell", "オウムガイ", "common"],
      ["⚓", "Sunken Anchor", "海底のイカリ", "common"],
      ["🪸", "Coral Reef Castle", "サンゴの城", "common"],
      ["🦐", "Mantis Shrimp Punch", "モンハナシャコ", "common"],
      ["🐟", "Lantern Anglerfish", "チョウチンアンコウ", "common"],
      ["🌊", "Whirlpool Vortex", "うずしお", "common"],
      ["🧭", "Deep Trench Compass", "深海コンパス", "common"],
      ["💎", "Abyssal Pearl", "深海パール", "common"],
      // 6 Silver
      ["✨🦈", "Cyber Megalodon", "サイバー・メガロドン", "silver"],
      ["✨🤿", "Nautilus Sub Mk-II", "ノーチラス潜水艦", "silver"],
      ["✨🐉", "Sea Serpent Leviathan", "海竜リヴァイアサン", "silver"],
      ["✨🧮", "Hissan Master Medal", "筆算マスター銀章", "silver"],
      ["✨✖️", "Kuku 9×9 Champion", "九九パーフェクト銀章", "silver"],
      ["✨🏆", "G2 Challenge Crusher", "小2・超難問クリア章", "silver"],
      // 4 Gold Boss
      ["👑🦑", "Prismatic Kraken of the 12×12 Trench", "12×12海溝の虹色クラーケン", "gold"],
      ["👑🦖", "Trench Kaiju King Gojira", "深海怪獣キング", "gold"],
      ["👑🔱", "Poseidon Trident Sovereign", "ポセイドンの黄金鉾", "gold"],
      ["👑🐋", "Astral Whale Emperor", "銀河クジラ皇帝", "gold"]
    ]
  },
  3: {
    theme: { en: "Prehistoric Dino Kingdom", ja: "恐竜キングダム" },
    bgGradient: "from-amber-600 via-orange-600 to-red-600",
    sceneBg: "linear-gradient(180deg, #fef3c7 0%, #fcd34d 55%, #d97706 100%)",
    sceneDarkBg: "linear-gradient(180deg, #451a03 0%, #78350f 55%, #1c1917 100%)",
    items: [
      ["🦖", "Tyrannosaurus Rex", "ティラノサウルス", "common"],
      ["🦕", "Triceratops Shield", "トリケラトプス", "common"],
      ["🐊", "Mosasaurus Sea Dino", "モササウルス", "common"],
      ["🦕", "Brachiosaurus Giant", "ブラキオサウルス", "common"],
      ["🦅", "Pteranodon Sky Glider", "プテラノドン", "common"],
      ["🦎", "Stegosaurus Spike", "ステゴサウルス", "common"],
      ["🦖", "Velociraptor Sprinter", "ヴェロキラプトル", "common"],
      ["🛡️", "Ankylosaurus Hammer", "アンキロサウルス", "common"],
      ["🦖", "Spinosaurus Fin", "スピノサウルス", "common"],
      ["🦴", "Golden Fossil Bone", "恐竜の化石", "common"],
      ["🌋", "Magma Volcano", "マグマ火山", "common"],
      ["🥚", "Spotted Dino Egg", "恐竜のたまご", "common"],
      ["🌴", "Jurassic Cycad Tree", "ジュラ紀のソテツ", "common"],
      ["🐚", "Ancient Ammonite", "アンモナイト", "common"],
      ["🦣", "Woolly Mammoth", "マンモス", "common"],
      ["🐯", "Saber-Tooth Tiger", "サーベルタイガー", "common"],
      ["☄️", "Dino Meteorite", "いん石", "common"],
      ["🧭", "Paleo Explorer Hat", "探検家のぼうし", "common"],
      ["⛏️", "Fossil Pickaxe", "発掘ピッケル", "common"],
      ["🐾", "Giant Dino Footprint", "巨大なあしあと", "common"],
      // 6 Silver
      ["✨🦖", "Armor-Plated Allosaurus", "アーマー・アロサウルス", "silver"],
      ["✨🦅", "Sonic Quetzalcoatlus", "ケツァルコアトルス", "silver"],
      ["✨🐊", "Abyssal Kronosaurus", "クロノサウルス", "silver"],
      ["✨➗", "Remainder Wizard Crest", "あまりのわり算マスター", "silver"],
      ["✨⭕", "Compass Circle Maestro", "円と球のコンパス銀章", "silver"],
      ["✨🏆", "G3 Challenge Crusher", "小3・超難問クリア章", "silver"],
      // 4 Gold Boss
      ["👑🦖", "Holographic T-Rex King", "ホログラム・ティラノキング", "gold"],
      ["👑🦕", "Golden Giganotosaurus", "黄金ギガノトサウルス", "gold"],
      ["👑🐉", "Primeval Dragon Rex", "太古のドラゴンレックス", "gold"],
      ["👑🌋", "Pangea Crown Fossil", "パンゲア大陸の覇者", "gold"]
    ]
  },
  4: {
    theme: { en: "Galactic Space Odyssey", ja: "ギャラクシー宇宙探検" },
    bgGradient: "from-indigo-600 via-purple-600 to-slate-900",
    sceneBg: "linear-gradient(180deg, #e0e7ff 0%, #818cf8 55%, #312e81 100%)",
    sceneDarkBg: "linear-gradient(180deg, #020617 0%, #1e1b4b 55%, #0f172a 100%)",
    items: [
      ["🚀", "Saturn Cruiser Rocket", "土星クルーザーロケット", "common"],
      ["🛞", "Lunar Rover Buggy", "月面ローバー", "common"],
      ["👨‍🚀", "Starlight Astronaut", "宇宙飛行士", "common"],
      ["🪐", "Ringed Planet Saturn", "わっかのある土星", "common"],
      ["🛸", "Cosmic UFO Saucer", "未確認飛行物体UFO", "common"],
      ["🛰️", "Orbital Satellite", "人工衛星", "common"],
      ["🌕", "Full Moon Base", "月面基地", "common"],
      ["☄️", "Halley's Comet", "ハレーすい星", "common"],
      ["🌌", "Andromeda Nebula", "アンドロメダ星雲", "common"],
      ["🔭", "Space Telescope", "宇宙望遠鏡", "common"],
      ["🤖", "Astro Helper Bot", "アストロ・ロボ", "common"],
      ["☀️", "Solar Flare Sun", "太陽フレア", "common"],
      ["🌍", "Blue Planet Earth", "青き地球", "common"],
      ["🔴", "Mars Colony Dome", "火星コロニー", "common"],
      ["⚡", "Laser Blaster", "スペースレーザー", "common"],
      ["🛡️", "Plasma Energy Shield", "プラズマシールド", "common"],
      ["💎", "Starlight Crystal", "スタークリスタル", "common"],
      ["📡", "Deep Space Radar", "深宇宙レーダー", "common"],
      ["🌠", "Shooting Star Wish", "流れ星", "common"],
      ["🕳️", "Gravity Wormhole", "ワームホール", "common"],
      // 6 Silver
      ["✨🚀", "Hyperdrive Warp Interceptor", "ワープ戦闘機", "silver"],
      ["✨🛰️", "Orbital Dyson Station", "ダイソン宇宙ステーション", "silver"],
      ["✨🤖", "Galactic Mech Pilot", "銀河メカパイロット", "silver"],
      ["✨📐", "Protractor Angle Ace", "分度器・角度マスター銀章", "silver"],
      ["✨📦", "3D Cube Net Architect", "展開図マイスター銀章", "silver"],
      ["✨🏆", "G4 Challenge Crusher", "小4・超難問クリア章", "silver"],
      // 4 Gold Boss
      ["👑🛸", "Dreadnought Star Command", "超銀河スターコマンド母艦", "gold"],
      ["👑🌌", "Supernova Phoenix", "超新星フェニックス", "gold"],
      ["👑🪐", "Emperor of the Billion Stars", "一億・一兆の銀河皇帝", "gold"],
      ["👑🚀", "Omega Dyson Sphere", "オメガ・ダイソンスフィア", "gold"]
    ]
  },
  5: {
    theme: { en: "Sengoku Samurai & Castles", ja: "戦国サムライと名城" },
    bgGradient: "from-rose-600 via-amber-600 to-stone-800",
    sceneBg: "linear-gradient(180deg, #ffe4e6 0%, #fda4af 50%, #f59e0b 100%)",
    sceneDarkBg: "linear-gradient(180deg, #4c0519 0%, #1c1917 60%, #090d16 100%)",
    items: [
      ["🏯", "Golden Shachihoko Castle", "金のしゃちほこ城", "common"],
      ["🥷", "Shinobi Shadow Master", "忍びマスター", "common"],
      ["⚔️", "Samurai Katana Twin", "名刀カタナ", "common"],
      ["🪖", "Crescent Moon Kabuto", "三日月兜（かぶと）", "common"],
      ["🐎", "Warhorse Stallion", "戦国の名馬", "common"],
      ["🏮", "Festival Paper Lantern", "提灯（ちょうちん）", "common"],
      ["🌸", "Cherry Blossom Storm", "桜吹雪", "common"],
      ["🎯", "Kyudo Archery Bow", "弓道の名手", "common"],
      ["📜", "Secret Ninja Scroll", "秘伝の巻物", "common"],
      ["✴️", "Steel Shuriken Star", "手裏剣（しゅりけん）", "common"],
      ["🥁", "Taiko War Drum", "陣太鼓（じんだいこ）", "common"],
      ["扇", "General's Iron Fan", "軍配（ぐんばい）", "common"],
      ["⛩️", "Vermilion Torii Gate", "朱塗りの鳥居", "common"],
      ["🦊", "Inari Guardian Fox", "お稲荷さん", "common"],
      ["🍵", "Golden Tea Bowl", "黄金の茶室", "common"],
      ["🪙", "Koban Gold Coin", "千両箱と小判", "common"],
      ["🎋", "Bamboo Forest Dojo", "竹林の道場", "common"],
      ["🗻", "Mount Fuji Sunrise", "赤富士", "common"],
      ["🦅", "Shogun's Falcon", "将軍の鷹", "common"],
      ["🌊", "Great Wave Crest", "青海波（せいがいは）", "common"],
      // 6 Silver
      ["✨🥷", "Grandmaster Koga Ninja", "甲賀流・上忍ホイル", "silver"],
      ["✨🏯", "Floating Sky Tenshukaku", "天空の天守閣", "silver"],
      ["✨⚔️", "Muramasa Spirit Blade", "妖刀・村正", "silver"],
      ["✨％", "Wariai & Percentage Daimyo", "割合・百分率の大名銀章", "silver"],
      ["✨➗", "GCD & LCM Strategist", "約数・倍数の軍師銀章", "silver"],
      ["✨🏆", "G5 Challenge Crusher", "小5・超難問クリア章", "silver"],
      // 4 Gold Boss
      ["👑🪖", "Shogun's Dragon Kabuto", "将軍の龍兜（黄金プリズム）", "gold"],
      ["👑🐉", "Golden Ryujin Sky Dragon", "黄金の龍神", "gold"],
      ["👑🏯", "Unification Tenka-Fubu Seal", "天下布武・黄金印", "gold"],
      ["👑⚔️", "Crimson Samurai Susanoo", "紅蓮の武神スサノオ", "gold"]
    ]
  },
  6: {
    theme: { en: "Cyber Mecha & Mythic Legends", ja: "サイバーメカ＆神話伝説" },
    bgGradient: "from-fuchsia-600 via-violet-600 to-cyan-500",
    sceneBg: "linear-gradient(180deg, #f3e8ff 0%, #c084fc 50%, #38bdf8 100%)",
    sceneDarkBg: "linear-gradient(180deg, #090d16 0%, #2e1065 55%, #083344 100%)",
    items: [
      ["🤖", "Raijin Thunder Bot", "雷神ロボ", "common"],
      ["🦅", "Quantum Phoenix", "量子フェニックス", "common"],
      ["🌪️", "Fujin Wind Mecha", "風神メカ", "common"],
      ["🐺", "Cyber Fenrir Wolf", "サイバー・フェンリル", "common"],
      ["🐉", "Neon Cyber Dragon", "ネオン・サイバードラゴン", "common"],
      ["🦄", "Holo Pegasus Wing", "ホログラム・ペガサス", "common"],
      ["⚡", "Plasma Railgun", "プラズマレールガン", "common"],
      ["🛡️", "Aegis Nano Shield", "イージス・ナノシールド", "common"],
      ["🧬", "Infinity DNA Core", "インフィニティ・コア", "common"],
      ["🕶️", "HUD Tactical Visor", "電脳スカウター", "common"],
      ["🏍️", "Neon Light Cycle", "ネオン・ライトバイク", "common"],
      ["🗡️", "Photon Saber Blade", "フォトン・セイバー", "common"],
      ["🔮", "Oracle AI Sphere", "オラクルAIスフィア", "common"],
      ["🪽", "Seraphim Thruster", "セラフィム・ウイング", "common"],
      ["🦁", "Mecha Sphinx Guardian", "メカ・スフィンクス", "common"],
      ["🐍", "Ouroboros Circuit", "ウロボロス回路", "common"],
      ["🏛️", "Valhalla Cyber Citadel", "ヴァルハラ電脳城", "common"],
      ["⏳", "Chronos Time Gear", "クロノスの時空歯車", "common"],
      ["🎼", "Harmonic Synth Harp", "アポロンの電子ハープ", "common"],
      ["🌌", "Singularity Matrix", "シンギュラリティ結晶", "common"],
      // 6 Silver
      ["✨🤖", "Valkyrie Strike Frame", "ヴァルキリー・ストライク", "silver"],
      ["✨🐉", "Bahamut Zero Overdrive", "バハムート・ゼロ", "silver"],
      ["✨⚡", "Thor Mjolnir Reactor", "トール・ミョルニル機関", "silver"],
      ["✨➗", "Fraction Reciprocal Sage", "逆数・分数計算マスター銀章", "silver"],
      ["✨🏎️", "Speed & Proportion Mach-10", "速さと比例マッハ銀章", "silver"],
      ["✨🏆", "G6 Challenge Crusher", "小6・超難問クリア章", "silver"],
      // 4 Gold Boss
      ["👑🤖", "Omega Infinity Mecha", "オメガ・インフィニティ機神", "gold"],
      ["👑🦅", "Celestial Amaterasu Prime", "天照（アマテラス）・プライム", "gold"],
      ["👑🐉", "Chronos Dragon of Eternity", "時空神クロノス・ドラゴン", "gold"],
      ["👑🎓", "Grand Master of Sansu Quest", "算数クエスト・グランドマスター", "gold"]
    ]
  }
};

export const stickerCatalog = [];

Object.entries(gradeRawData).forEach(([gradeKey, data]) => {
  const grade = Number(gradeKey);
  data.items.forEach((item, idx) => {
    const numStr = String(idx + 1).padStart(2, "0");
    stickerCatalog.push({
      id: `G${grade}_S${numStr}`,
      grade,
      index: idx + 1,
      emoji: item[0],
      name: {
        en: item[1],
        ja: item[2]
      },
      rarity: item[3]
    });
  });
});

export function getStickersByGrade(grade) {
  return stickerCatalog.filter((s) => s.grade === Number(grade));
}

export function getGradeStickerTheme(grade) {
  return gradeRawData[Number(grade)] || gradeRawData[2];
}
