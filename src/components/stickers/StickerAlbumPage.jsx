// /src/components/stickers/StickerAlbumPage.jsx
import React from "react";
import { Lock, PlusCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { uiStrings } from "../../i18n/uiStrings";

export default function StickerAlbumPage({
  stickers = [],
  unlockedIds = [],
  onSendToScene
}) {
  const { t } = useLanguage();
  const unlockedSet = new Set(unlockedIds);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
      {stickers.map((s) => {
        const isUnlocked = unlockedSet.has(s.id);
        const foilClass =
          !isUnlocked
            ? "bg-slate-100 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-65"
            : s.rarity === "gold"
            ? "sticker-foil-gold border-amber-400 shadow-md"
            : s.rarity === "silver"
            ? "sticker-foil-silver border-sky-400 shadow-sm"
            : "bg-white dark:bg-slate-800 border-amber-200 dark:border-slate-700 shadow-sm";

        return (
          <div
            key={s.id}
            className={`relative rounded-2xl border-2 p-3 flex flex-col items-center text-center justify-between transition-all hover:scale-[1.02] ${foilClass}`}
          >
            <div className="w-full flex items-center justify-between text-[10px] font-black opacity-75 mb-1">
              <span>#{String(s.index).padStart(2, "0")}</span>
              <span>
                {s.rarity === "gold"
                  ? "★ BOSS"
                  : s.rarity === "silver"
                  ? "✦ FOIL"
                  : "●"}
              </span>
            </div>

            <div className="my-2 h-14 flex items-center justify-center">
              {isUnlocked ? (
                <span className="text-4xl sm:text-5xl drop-shadow select-none">
                  {s.emoji}
                </span>
              ) : (
                <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                  <Lock className="w-5 h-5" />
                </div>
              )}
            </div>

            <div className="w-full">
              <div className="text-xs font-black text-slate-900 dark:text-white leading-tight line-clamp-2">
                {isUnlocked ? t(s.name) : "???"}
              </div>
              {isUnlocked && onSendToScene && (
                <button
                  type="button"
                  onClick={() => onSendToScene(s)}
                  className="mt-2 w-full py-1 px-2 rounded-lg bg-slate-900/80 dark:bg-white/90 text-white dark:text-slate-900 text-[10px] font-extrabold flex items-center justify-center gap-1 hover:opacity-90"
                >
                  <PlusCircle className="w-3 h-3" />
                  <span>{t({ en: "Place on Scene", ja: "ステージにはる" })}</span>
                </button>
              )}
              {!isUnlocked && (
                <div className="mt-1 text-[10px] font-bold text-slate-400">
                  {s.rarity === "gold"
                    ? t(uiStrings.stickers.rarityGold)
                    : s.rarity === "silver"
                    ? t(uiStrings.stickers.raritySilver)
                    : t(uiStrings.stickers.rarityCommon)}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
