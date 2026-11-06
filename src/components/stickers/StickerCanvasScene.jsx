// /src/components/stickers/StickerCanvasScene.jsx
import React, { useState, useRef } from "react";
import { RotateCw, ZoomIn, ZoomOut, Trash2, Plus } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { useSound } from "../../context/SoundContext";
import { getGradeStickerTheme } from "./stickerCatalog";

/**
 * Interactive Play Scene Canvas where kids peel, drag, resize, rotate, and arrange their earned stickers!
 */
export default function StickerCanvasScene({
  grade = 2,
  unlockedStickers = [],
  placedStickers = [],
  onUpdatePlaced
}) {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const { playPop, playClick } = useSound();
  const containerRef = useRef(null);
  const [selectedInstanceId, setSelectedInstanceId] = useState(null);
  const draggingRef = useRef(null);

  const themeInfo = getGradeStickerTheme(grade);

  const addStickerToScene = (sticker) => {
    playPop();
    const newInst = {
      id: `p_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      stickerId: sticker.id,
      x: 25 + Math.floor(Math.random() * 50),
      y: 25 + Math.floor(Math.random() * 50),
      scale: 1.1,
      rotation: 0
    };
    const next = [...placedStickers, newInst];
    onUpdatePlaced(next);
    setSelectedInstanceId(newInst.id);
  };

  const handlePointerDown = (e, instId) => {
    e.stopPropagation();
    setSelectedInstanceId(instId);
    draggingRef.current = instId;
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const pctX = Math.min(92, Math.max(8, Math.round(((clientX - rect.left) / rect.width) * 100)));
    const pctY = Math.min(90, Math.max(10, Math.round(((clientY - rect.top) / rect.height) * 100)));

    const next = placedStickers.map((p) =>
      p.id === draggingRef.current ? { ...p, x: pctX, y: pctY } : p
    );
    onUpdatePlaced(next);
  };

  const handlePointerUp = () => {
    draggingRef.current = null;
  };

  const modifySelected = (deltaScale = 0, deltaRot = 0) => {
    if (!selectedInstanceId) return;
    playClick();
    const next = placedStickers.map((p) =>
      p.id === selectedInstanceId
        ? {
            ...p,
            scale: Math.min(2.4, Math.max(0.6, Number((p.scale + deltaScale).toFixed(2)))),
            rotation: (p.rotation + deltaRot) % 360
          }
        : p
    );
    onUpdatePlaced(next);
  };

  const removeSelected = () => {
    if (!selectedInstanceId) return;
    playClick();
    const next = placedStickers.filter((p) => p.id !== selectedInstanceId);
    onUpdatePlaced(next);
    setSelectedInstanceId(null);
  };

  const stickerMap = new Map(unlockedStickers.map((s) => [s.id, s]));

  return (
    <div className="space-y-4">
      {/* Interactive Stage */}
      <div
        ref={containerRef}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
        onClick={() => setSelectedInstanceId(null)}
        style={{
          background: isDark ? themeInfo.sceneDarkBg : themeInfo.sceneBg
        }}
        className="relative w-full h-80 sm:h-96 rounded-3xl border-4 border-amber-400/80 dark:border-sky-500/70 shadow-inner overflow-hidden touch-none-canvas select-none"
      >
        <div className="absolute top-3 left-4 px-3 py-1 rounded-full bg-black/35 backdrop-blur-sm text-white text-xs font-black pointer-events-none">
          {t(themeInfo.theme)} — {t({ en: "Drag stickers to decorate!", ja: "シールをドラッグしてかざろう！" })}
        </div>

        {placedStickers.map((item) => {
          const def = stickerMap.get(item.stickerId);
          if (!def) return null;
          const isSelected = selectedInstanceId === item.id;
          return (
            <div
              key={item.id}
              onMouseDown={(e) => handlePointerDown(e, item.id)}
              onTouchStart={(e) => handlePointerDown(e, item.id)}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                transform: `translate(-50%, -50%) scale(${item.scale || 1}) rotate(${item.rotation || 0}deg)`
              }}
              className={`absolute cursor-grab active:cursor-grabbing p-2 rounded-2xl transition-shadow ${
                isSelected ? "ring-4 ring-white bg-white/25 shadow-xl z-20" : "z-10"
              }`}
            >
              <span className="text-4xl sm:text-5xl drop-shadow-lg block select-none">
                {def.emoji}
              </span>
            </div>
          );
        })}

        {/* Floating Transform Controls for Selected Sticker */}
        {selectedInstanceId && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-900/90 text-white px-4 py-2 rounded-full shadow-xl border border-white/20 z-30"
          >
            <button
              type="button"
              onClick={() => modifySelected(0.2, 0)}
              className="p-1.5 hover:bg-white/20 rounded-full"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => modifySelected(-0.2, 0)}
              className="p-1.5 hover:bg-white/20 rounded-full"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => modifySelected(0, 20)}
              className="p-1.5 hover:bg-white/20 rounded-full"
              title="Rotate"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={removeSelected}
              className="p-1.5 bg-rose-600 hover:bg-rose-500 rounded-full"
              title="Peel Off"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Sticker Tray to Tap & Add */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="text-xs font-black text-slate-600 dark:text-slate-300 mb-2">
          {t({
            en: "Tap any unlocked sticker below to add it to your scene:",
            ja: "持っているシールをタップしてステージに追加しよう："
          })}
        </div>
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
          {unlockedStickers.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => addStickerToScene(s)}
              className="shrink-0 px-3 py-2 rounded-2xl bg-amber-50 dark:bg-slate-800 border-2 border-amber-300 dark:border-slate-700 hover:scale-105 transition-transform flex items-center gap-1.5"
            >
              <span className="text-2xl">{s.emoji}</span>
              <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                {t(s.name)}
              </span>
              <Plus className="w-3.5 h-3.5 text-amber-600 dark:text-sky-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
