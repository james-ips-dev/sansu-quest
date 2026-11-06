// /src/components/common/ScratchpadOverlay.jsx
import React, { useRef, useEffect, useState, useCallback } from "react";
import { Pencil, Trash2, Eraser, X } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { uiStrings } from "../../i18n/uiStrings";

/**
 * Transparent finger/stylus HTML5 <canvas> overlay.
 * Automatically switches default pen ink between Deep Navy (#1e293b) in Light Mode
 * and Bright Chalk Cyan (#38bdf8) in Dark Mode so handwriting is always high-contrast!
 */
export default function ScratchpadOverlay({ isOpen, onClose, problemSeed }) {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  // Default ink adapts to Light/Dark theme
  const defaultInk = isDark ? "#38bdf8" : "#1e293b";
  const [inkColor, setInkColor] = useState(defaultInk);
  const [isEraser, setIsEraser] = useState(false);

  // Automatically switch ink when theme toggles
  useEffect(() => {
    setInkColor(isDark ? "#38bdf8" : "#1e293b");
  }, [isDark]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  // Clear scratchpad when moving to a new problem
  useEffect(() => {
    clearCanvas();
  }, [problemSeed, clearCanvas]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (canvas.width !== rect.width || canvas.height !== rect.height) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [isOpen]);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDraw = (e) => {
    if (!isOpen) return;
    isDrawingRef.current = true;
    lastPosRef.current = getPoint(e);
  };

  const moveDraw = (e) => {
    if (!isOpen || !isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const pt = getPoint(e);

    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (isEraser) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 24;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = inkColor;
      ctx.lineWidth = 3.5;
    }
    ctx.stroke();
    lastPosRef.current = pt;
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const palette = isDark
    ? [
        { color: "#38bdf8", label: "Chalk Cyan" },
        { color: "#facc15", label: "Neon Yellow" },
        { color: "#f472b6", label: "Coral Pink" },
        { color: "#4ade80", label: "Mint Green" }
      ]
    : [
        { color: "#1e293b", label: "Deep Navy" },
        { color: "#ef4444", label: "Teacher Red" },
        { color: "#2563eb", label: "Royal Blue" },
        { color: "#16a34a", label: "Forest Green" }
      ];

  return (
    <div
      className={` inset-0 z-20 ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      style={{ position: "absolute" }}
    >
      <canvas
        ref={canvasRef}
        onMouseDown={startDraw}
        onMouseMove={moveDraw}
        onMouseUp={endDraw}
        onMouseLeave={endDraw}
        onTouchStart={startDraw}
        onTouchMove={moveDraw}
        onTouchEnd={endDraw}
        className="w-full h-full touch-none-canvas"
      />

      {isOpen && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/95 dark:bg-slate-900/95 px-3 py-1.5 rounded-full shadow-lg border border-slate-300 dark:border-slate-700">
          <Pencil className="w-3.5 h-3.5 text-amber-500 dark:text-sky-400 mr-1" />
          {palette.map((p) => (
            <button
              key={p.color}
              type="button"
              onClick={() => {
                setIsEraser(false);
                setInkColor(p.color);
              }}
              className={`w-6 h-6 rounded-full border-2 transition-transform ${
                !isEraser && inkColor === p.color
                  ? "scale-125 border-amber-500 dark:border-white"
                  : "border-transparent opacity-80"
              }`}
              style={{ backgroundColor: p.color }}
              title={p.label}
            />
          ))}
          <button
            type="button"
            onClick={() => setIsEraser(!isEraser)}
            className={`p-1.5 rounded-full text-xs font-bold transition-colors ${
              isEraser
                ? "bg-amber-500 text-white"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
            title="Eraser"
          >
            <Eraser className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={clearCanvas}
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-300 text-xs font-extrabold hover:bg-rose-200"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t(uiStrings.runner.clearInk)}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-slate-500 hover:text-slate-800 dark:hover:text-white"
            title="Close Scratchpad"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
