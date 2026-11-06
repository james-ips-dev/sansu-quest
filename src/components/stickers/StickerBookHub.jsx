// /src/components/stickers/StickerBookHub.jsx
import React, { useState, useEffect, useCallback } from "react";
import { Sparkles, Layers, Gift, Coins } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useSound } from "../../context/SoundContext";
import {
  getStickersByGrade,
  getGradeStickerTheme
} from "./stickerCatalog";
import {
  fetchStickersForGrade,
  saveStickersForGrade,
  pullGachaponSticker
} from "../../engine/RewardEngine";
import StickerAlbumPage from "./StickerAlbumPage";
import StickerCanvasScene from "./StickerCanvasScene";
import StickerUnlockModal from "./StickerUnlockModal";
import { uiStrings } from "../../i18n/uiStrings";

export default function StickerBookHub() {
  const { t } = useLanguage();
  const { userProfile, activeChildForParent, updateProfileData } = useAuth();
  const { playClick } = useSound();

  const targetUser =
    userProfile?.role === "parent" && activeChildForParent
      ? activeChildForParent
      : userProfile;

  const [selectedGrade, setSelectedGrade] = useState(targetUser?.currentGrade || 2);
  const [subTab, setSubTab] = useState("album"); // "album" | "scene" | "gacha"
  const [stickerData, setStickerData] = useState({ unlockedIds: [], placedStickers: [] });
  const [modalStickers, setModalStickers] = useState([]);

  const loadGradeStickers = useCallback(async () => {
    if (!targetUser?.uid) return;
    const data = await fetchStickersForGrade(targetUser.uid, selectedGrade);
    setStickerData(data);
  }, [targetUser?.uid, selectedGrade]);

  useEffect(() => {
    loadGradeStickers();
  }, [loadGradeStickers]);

  const gradeStickers = getStickersByGrade(selectedGrade);
  const themeInfo = getGradeStickerTheme(selectedGrade);
  const unlockedCount = stickerData.unlockedIds?.length || 0;
  const unlockedStickerObjects = gradeStickers.filter((s) =>
    stickerData.unlockedIds?.includes(s.id)
  );

  const handleUpdatePlaced = async (nextPlaced) => {
    const updated = { ...stickerData, placedStickers: nextPlaced };
    setStickerData(updated);
    if (targetUser?.uid) {
      await saveStickersForGrade(targetUser.uid, selectedGrade, updated);
    }
  };

  const handleSendToScene = async (stickerObj) => {
    playClick();
    const newInst = {
      id: `p_${Date.now()}`,
      stickerId: stickerObj.id,
      x: 50,
      y: 50,
      scale: 1.2,
      rotation: 0
    };
    await handleUpdatePlaced([...(stickerData.placedStickers || []), newInst]);
    setSubTab("scene");
  };

  const handleGachaPull = async () => {
    const currentCoins = targetUser?.coins || 0;
    if (currentCoins < 10) return;
    await updateProfileData({ coins: currentCoins - 10 }, targetUser.uid);
    const { sticker } = await pullGachaponSticker(targetUser.uid, selectedGrade, 0.85);
    await loadGradeStickers();
    setModalStickers([sticker]);
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Header Banner */}
      <div
        className={`rounded-3xl p-5 sm:p-6 bg-gradient-to-r ${themeInfo.bgGradient} text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
      >
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-black mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t(uiStrings.stickers.hubTitle)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            {t(uiStrings.grades[selectedGrade])} — {t(themeInfo.theme)}
          </h1>
          <p className="text-xs sm:text-sm text-white/90 font-bold mt-1">
            {t({
              en: `Collected: ${unlockedCount} / 30 Stickers (${Math.round((unlockedCount / 30) * 100)}%)`,
              ja: `あつめたシール： ${unlockedCount} / 30 まい (${Math.round((unlockedCount / 30) * 100)}%)`
            })}
          </p>
        </div>

        {/* Progress Ring & Coins */}
        <div className="flex items-center gap-3 self-start sm:self-center">
          <div className="px-4 py-2.5 rounded-2xl bg-black/25 backdrop-blur-sm border border-white/20 flex items-center gap-2">
            <Coins className="w-5 h-5 text-yellow-300" />
            <div>
              <div className="text-[10px] font-bold uppercase text-white/80">
                {t({ en: "Sticker Coins", ja: "シールコイン" })}
              </div>
              <div className="text-lg font-black">{targetUser?.coins || 0}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grade 1-6 Selector Tabs + Sub-Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[1, 2, 3, 4, 5, 6].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                playClick();
                setSelectedGrade(g);
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black transition-all shrink-0 ${
                selectedGrade === g
                  ? "bg-amber-500 dark:bg-sky-500 text-white shadow-md scale-105"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
              }`}
            >
              {t(uiStrings.grades[g].short)}
            </button>
          ))}
        </div>

        <div className="inline-flex bg-slate-200/80 dark:bg-slate-800 p-1 rounded-2xl self-start">
          <button
            type="button"
            onClick={() => {
              playClick();
              setSubTab("album");
            }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              subTab === "album"
                ? "bg-white dark:bg-slate-900 text-amber-600 dark:text-sky-400 shadow-sm"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t(uiStrings.stickers.albumTab)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setSubTab("scene");
            }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              subTab === "scene"
                ? "bg-white dark:bg-slate-900 text-amber-600 dark:text-sky-400 shadow-sm"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t(uiStrings.stickers.sceneTab)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setSubTab("gacha");
            }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              subTab === "gacha"
                ? "bg-white dark:bg-slate-900 text-amber-600 dark:text-sky-400 shadow-sm"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Gift className="w-3.5 h-3.5" />
            <span>{t(uiStrings.stickers.gachaTab)}</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {subTab === "album" && (
        <StickerAlbumPage
          stickers={gradeStickers}
          unlockedIds={stickerData.unlockedIds || []}
          onSendToScene={handleSendToScene}
        />
      )}

      {subTab === "scene" && (
        <StickerCanvasScene
          grade={selectedGrade}
          unlockedStickers={unlockedStickerObjects}
          placedStickers={stickerData.placedStickers || []}
          onUpdatePlaced={handleUpdatePlaced}
        />
      )}

      {subTab === "gacha" && (
        <div className="max-w-lg mx-auto bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-6 text-center space-y-5 shadow-lg">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-amber-400 via-pink-500 to-indigo-600 flex items-center justify-center text-5xl shadow-lg animate-float">
            🔮
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {t({
                en: "Miracle Sticker Gachapon Machine",
                ja: "ミラクル・シールガチャポン"
              })}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 mt-1">
              {t({
                en: "Spend 10 Sticker Coins to pull a mystery capsule! High math accuracy boosts Holographic & Prismatic Boss drop rates!",
                ja: "10コインで1回ガチャがまわせるよ！算数の正答率が高いと、レアな銀ホイル・黄金ボスシールの確率がアップ！"
              })}
            </p>
          </div>

          <button
            type="button"
            disabled={(targetUser?.coins || 0) < 10}
            onClick={handleGachaPull}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 disabled:opacity-40 text-white font-black text-base sm:text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Coins className="w-5 h-5" />
            <span>{t(uiStrings.stickers.pullGacha)}</span>
          </button>

          {(targetUser?.coins || 0) < 10 && (
            <p className="text-xs font-extrabold text-rose-500">
              {t({
                en: "Solve more math quests to earn Sticker Coins (+2 coins per correct answer)!",
                ja: "クエストをといてコインをあつめよう！（1問せいかいで＋2コイン）"
              })}
            </p>
          )}
        </div>
      )}

      <StickerUnlockModal
        stickers={modalStickers}
        onClose={() => setModalStickers([])}
      />
    </div>
  );
}
