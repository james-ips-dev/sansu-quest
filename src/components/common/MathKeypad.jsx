// /src/components/common/MathKeypad.jsx
import React from "react";
import { Delete, Check, RotateCcw } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useSound } from "../../context/SoundContext";
import { uiStrings } from "../../i18n/uiStrings";

/**
 * Custom touch keypad that eliminates native mobile keyboard popups.
 * Supports:
 * - Numeric digits 0-9, decimal point (.), minus (-)
 * - Multi-field focus switching (e.g., [multiplicand] × [multiplier] = [answer], or [quotient] R [remainder], or [numerator]/[denominator])
 * - Choice buttons when problem.inputMode === "choice"
 */
export default function MathKeypad({
  inputMode = "single_number",
  activeField = "answer",
  setActiveField,
  values = {},
  onChangeValue,
  onClearAll,
  onSubmit,
  disabled = false,
  choices = null,
  unitLabel = null
}) {
  const { t } = useLanguage();
  const { playClick, playPop } = useSound();

  const handleDigit = (char) => {
    if (disabled) return;
    playPop();
    const current = String(values[activeField] ?? "");
    if (char === "." && current.includes(".")) return;
    if (current.length >= 9) return;
    const next = current === "0" && char !== "." ? String(char) : current + String(char);
    onChangeValue(activeField, next);
  };

  const handleBackspace = () => {
    if (disabled) return;
    playClick();
    const current = String(values[activeField] ?? "");
    onChangeValue(activeField, current.slice(0, -1));
  };

  // If multiple-choice or comparison (<, =, >) mode
  if (inputMode === "choice" && Array.isArray(choices) && choices.length > 0) {
    return (
      <div className="w-full bg-white/95 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800 px-3 py-3 sm:px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {choices.map((choiceItem, idx) => {
              const val = typeof choiceItem === "object" && choiceItem.value !== undefined ? choiceItem.value : choiceItem;
              const label = typeof choiceItem === "object" && choiceItem.label !== undefined ? t(choiceItem.label) : t(choiceItem);
              const isSelected = String(values.answer) === String(val);
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    playPop();
                    onChangeValue("answer", val);
                  }}
                  className={`py-3 px-4 rounded-2xl font-black text-base sm:text-lg border-2 transition-all active:scale-95 ${
                    isSelected
                      ? "bg-amber-500 dark:bg-sky-500 text-white border-amber-600 dark:border-sky-400 shadow-md scale-[1.02]"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-amber-400 dark:hover:border-sky-400"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            disabled={disabled || values.answer === undefined || values.answer === ""}
            onClick={onSubmit}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-40 text-white font-black text-base sm:text-lg shadow-md flex items-center justify-center gap-2 transition-all active:scale-98"
          >
            <Check className="w-5 h-5 stroke-[3]" />
            {t(uiStrings.runner.submit)}
          </button>
        </div>
      </div>
    );
  }

  // Render active input display bar + custom numeric keypad
  return (
    <div className="w-full bg-white/95 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800 px-3 py-2.5 sm:px-6 shadow-lg">
      <div className="max-w-3xl mx-auto flex flex-col gap-2">
        {/* Input Slots Display Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-1">
          {inputMode === "equation_and_answer" && (
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 mr-1">
                {t(uiStrings.runner.equationLabel)}:
              </span>
              <button
                type="button"
                onClick={() => setActiveField("multiplicand")}
                className={`min-w-[60px] h-11 px-3 rounded-xl font-mono font-black text-lg sm:text-xl border-2 flex items-center justify-center transition-all ${
                  activeField === "multiplicand"
                    ? "border-amber-500 dark:border-sky-400 bg-amber-50 dark:bg-sky-950/60 ring-2 ring-amber-400/40 dark:ring-sky-400/40"
                    : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                }`}
              >
                {values.multiplicand || "?"}
              </button>
              <span className="font-black text-xl text-slate-600 dark:text-slate-300">×</span>
              <button
                type="button"
                onClick={() => setActiveField("multiplier")}
                className={`min-w-[60px] h-11 px-3 rounded-xl font-mono font-black text-lg sm:text-xl border-2 flex items-center justify-center transition-all ${
                  activeField === "multiplier"
                    ? "border-amber-500 dark:border-sky-400 bg-amber-50 dark:bg-sky-950/60 ring-2 ring-amber-400/40 dark:ring-sky-400/40"
                    : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                }`}
              >
                {values.multiplier || "?"}
              </button>
              <span className="font-black text-xl text-slate-600 dark:text-slate-300">=</span>
              <button
                type="button"
                onClick={() => setActiveField("answer")}
                className={`min-w-[76px] h-11 px-3 rounded-xl font-mono font-black text-lg sm:text-xl border-2 flex items-center justify-center transition-all ${
                  activeField === "answer"
                    ? "border-amber-500 dark:border-sky-400 bg-amber-50 dark:bg-sky-950/60 ring-2 ring-amber-400/40 dark:ring-sky-400/40"
                    : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                }`}
              >
                {values.answer || "?"}
              </button>
              {unitLabel && t(unitLabel) && (
                <span className="text-sm font-extrabold text-slate-600 dark:text-slate-300">
                  {t(unitLabel)}
                </span>
              )}
            </div>
          )}

          {inputMode === "quotient_and_remainder" && (
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                {t(uiStrings.runner.quotientLabel)}:
              </span>
              <button
                type="button"
                onClick={() => setActiveField("quotient")}
                className={`min-w-[68px] h-11 px-3 rounded-xl font-mono font-black text-lg sm:text-xl border-2 flex items-center justify-center ${
                  activeField === "quotient"
                    ? "border-amber-500 dark:border-sky-400 bg-amber-50 dark:bg-sky-950/60 ring-2 ring-amber-400/40"
                    : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                }`}
              >
                {values.quotient || "?"}
              </button>
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 ml-1">
                {t(uiStrings.runner.remainderLabel)} (R):
              </span>
              <button
                type="button"
                onClick={() => setActiveField("remainder")}
                className={`min-w-[68px] h-11 px-3 rounded-xl font-mono font-black text-lg sm:text-xl border-2 flex items-center justify-center ${
                  activeField === "remainder"
                    ? "border-amber-500 dark:border-sky-400 bg-amber-50 dark:bg-sky-950/60 ring-2 ring-amber-400/40"
                    : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                }`}
              >
                {values.remainder ?? "0"}
              </button>
            </div>
          )}

          {inputMode === "fraction" && (
            <div className="flex items-center gap-3 justify-center">
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                {t(uiStrings.runner.answerLabel)}:
              </span>
              <div className="inline-flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveField("numerator")}
                  className={`min-w-[64px] h-9 px-3 rounded-lg font-mono font-black text-base border-2 flex items-center justify-center ${
                    activeField === "numerator"
                      ? "border-amber-500 dark:border-sky-400 bg-amber-50 dark:bg-sky-950/60"
                      : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  }`}
                >
                  {values.numerator || "?"}
                </button>
                <div className="w-16 h-0.5 bg-slate-800 dark:bg-slate-200 rounded-full" />
                <button
                  type="button"
                  onClick={() => setActiveField("denominator")}
                  className={`min-w-[64px] h-9 px-3 rounded-lg font-mono font-black text-base border-2 flex items-center justify-center ${
                    activeField === "denominator"
                      ? "border-amber-500 dark:border-sky-400 bg-amber-50 dark:bg-sky-950/60"
                      : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  }`}
                >
                  {values.denominator || "?"}
                </button>
              </div>
              {unitLabel && t(unitLabel) && (
                <span className="text-sm font-extrabold text-slate-600 dark:text-slate-300">
                  {t(unitLabel)}
                </span>
              )}
            </div>
          )}

          {(inputMode === "single_number" || !inputMode) && (
            <div className="flex items-center gap-2 justify-center">
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                {t(uiStrings.runner.answerLabel)}:
              </span>
              <button
                type="button"
                onClick={() => setActiveField("answer")}
                className="min-w-[110px] h-11 px-4 rounded-xl font-mono font-black text-xl border-2 border-amber-500 dark:border-sky-400 bg-amber-50 dark:bg-sky-950/60 flex items-center justify-center shadow-inner"
              >
                {values.answer !== undefined && values.answer !== "" ? values.answer : "?"}
              </button>
              {unitLabel && t(unitLabel) && (
                <span className="text-sm font-extrabold text-slate-600 dark:text-slate-300">
                  {t(unitLabel)}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Keypad Grid: 2 Rows on Tablet/Desktop, Compact 4x4 on Phone */}
        <div className="grid grid-cols-7 sm:grid-cols-10 gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
            <button
              key={num}
              type="button"
              disabled={disabled}
              onClick={() => handleDigit(num)}
              className="h-11 sm:h-12 rounded-xl bg-slate-100 hover:bg-amber-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 font-mono font-black text-lg sm:text-xl text-slate-800 dark:text-slate-100 shadow-sm active:scale-95 transition-all"
            >
              {num}
            </button>
          ))}

          {/* Decimal Point */}
          <button
            type="button"
            disabled={disabled}
            onClick={() => handleDigit(".")}
            className="h-11 sm:h-12 rounded-xl bg-slate-100 hover:bg-amber-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 font-mono font-black text-xl text-slate-800 dark:text-slate-100 active:scale-95 transition-all"
          >
            .
          </button>

          {/* Backspace */}
          <button
            type="button"
            disabled={disabled}
            onClick={handleBackspace}
            title="Backspace"
            className="h-11 sm:h-12 rounded-xl bg-rose-100 hover:bg-rose-200 dark:bg-rose-950/60 dark:hover:bg-rose-900/70 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 flex items-center justify-center active:scale-95 transition-all"
          >
            <Delete className="w-5 h-5" />
          </button>

          {/* Clear All */}
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              playClick();
              onClearAll();
            }}
            title="Clear"
            className="h-11 sm:h-12 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center active:scale-95 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Submit Answer Button */}
          <button
            type="button"
            disabled={disabled}
            onClick={onSubmit}
            className="col-span-4 sm:col-span-7 h-11 sm:h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-40 text-white font-black text-sm sm:text-base shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <Check className="w-5 h-5 stroke-[3]" />
            <span>{t(uiStrings.runner.submit)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
