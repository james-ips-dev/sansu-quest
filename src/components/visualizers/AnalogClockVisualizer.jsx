// /src/components/visualizers/AnalogClockVisualizer.jsx
import React from "react";

/**
 * Crisp Light/Dark adaptive SVG Analog Clock with geared Hour and Minute hands.
 * Hour hand advances proportionally with minutes just like a real Japanese school clock!
 */
export default function AnalogClockVisualizer({ hours = 3, minutes = 30 }) {
  const h = Number(hours) % 12;
  const m = Number(minutes) % 60;

  const minuteAngle = m * 6; // 360 / 60
  const hourAngle = h * 30 + m * 0.5; // 360 / 12 + proportional offset

  const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
    const rad = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad)
    };
  };

  const hourEnd = polarToCartesian(100, 100, 44, hourAngle);
  const minuteEnd = polarToCartesian(100, 100, 66, minuteAngle);

  return (
    <div className="flex flex-col items-center py-2 select-none">
      <svg
        viewBox="0 0 200 200"
        className="w-44 h-44 sm:w-52 sm:h-52 text-slate-800 dark:text-slate-100 drop-shadow-md"
      >
        {/* Outer Clock Rim */}
        <circle
          cx="100"
          cy="100"
          r="92"
          className="fill-white dark:fill-slate-900 stroke-amber-500 dark:stroke-sky-500"
          strokeWidth="7"
        />

        {/* 60 Minute Tick Marks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const isHourTick = i % 5 === 0;
          const p1 = polarToCartesian(100, 100, isHourTick ? 76 : 82, i * 6);
          const p2 = polarToCartesian(100, 100, 86, i * 6);
          return (
            <line
              key={i}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="currentColor"
              strokeWidth={isHourTick ? "3" : "1.2"}
              strokeLinecap="round"
              opacity={isHourTick ? "1" : "0.45"}
            />
          );
        })}

        {/* Numbers 1 to 12 */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => {
          const pos = polarToCartesian(100, 100, 63, num * 30);
          return (
            <text
              key={num}
              x={pos.x}
              y={pos.y + 5}
              textAnchor="middle"
              className="fill-current text-sm font-black"
            >
              {num}
            </text>
          );
        })}

        {/* Geared Short Hour Hand (Red/Coral) */}
        <line
          x1="100"
          y1="100"
          x2={hourEnd.x}
          y2={hourEnd.y}
          className="stroke-rose-500 dark:stroke-rose-400"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* Long Minute Hand (Blue/Sky) */}
        <line
          x1="100"
          y1="100"
          x2={minuteEnd.x}
          y2={minuteEnd.y}
          className="stroke-sky-600 dark:stroke-sky-400"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Center Pin */}
        <circle cx="100" cy="100" r="5.5" className="fill-amber-500 dark:fill-white" />
      </svg>
    </div>
  );
}
