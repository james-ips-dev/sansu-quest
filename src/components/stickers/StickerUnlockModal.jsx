// /src/components/stickers/StickerUnlockModal.jsx
import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { Sparkles, Check } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useSound } from "../../context/SoundContext";
import { uiStrings } from "../../i18n/uiStrings";

export default function StickerUnlockModal({ stickers = [], onClose }) {
  const { t } = useLanguage();
  const { playStickerUnlock } = useSound();

  useEffect(() => {
    if (stickers.length > 0) {
      playStickerUnlock();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore confetti error
      }
    }
  }, [stickers, playStickerUnlock]);

  if (!stickers || stickers.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl border-4 border-amber-400 dark:border-sky-400 shadow-2xl p-6 text-center space-y-5 animate-bounce-once">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-sky-950 text-amber-700 dark:text-sky-300 text-xs font-black">
          <Sparkles className="w-4 h-4" />
          <span>{t({ en: "NEW STICKER UNLOCKED!", ja: "あたらしいシールをゲット！" })}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 max-h-72 overflow-y-auto p-2">
          {stickers.map((s) => {
            const foilClass =
              s.rarity === "gold"
                ? "sticker-foil-gold border-amber-400"
                : s.rarity === "silver"
                ? "sticker-foil-silver border-sky-300"
                : "bg-amber-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700";

            return (
              <div
                key={s.id}
                className={`p-5 rounded-3xl border-4 shadow-lg flex flex-col items-center gap-2 ${foilClass}`}
              >
                <div className="text-5xl sm:text-6xl drop-shadow-md animate-float">
                  {s.emoji}
                </div>
                <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  {t(s.name)}
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-black/15 text-slate-900 dark:text-white">
                  {s.rarity === "gold"
                    ? t(uiStrings.stickers.rarityGold)
                    : s.rarity === "silver"
                    ? t(uiStrings.stickers.raritySilver)
                    : t(uiStrings.stickers.rarityCommon)}
                </span>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 dark:from-sky-500 dark:to-indigo-600 text-white font-black text-base shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
        >
          <Check className="w-5 h-5 stroke-[3]" />
          <span>{t({ en: "Put in My Sticker Book!", ja: "シール帳にしまう！" })}</span>
        </button>
      </div>
    </div>
  );
}
