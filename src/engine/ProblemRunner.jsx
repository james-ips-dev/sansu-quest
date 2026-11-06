// /src/engine/ProblemRunner.jsx
import React, { useState, useEffect, useCallback } from "react";
import confetti from "canvas-confetti";
import {
  ArrowLeft,
  BookOpen,
  Pencil,
  Flame,
  Star,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Trophy
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { useSound } from "../context/SoundContext";
import { getEffectiveConfig, isConfigRaisedAboveDefault } from "./OverrideEngine";
import { recordModuleSession, recordMistake } from "./RewardEngine";
import MathKeypad from "../components/common/MathKeypad";
import ScratchpadOverlay from "../components/common/ScratchpadOverlay";
import CherrySplitVisualizer from "../components/visualizers/CherrySplitVisualizer";
import HissanGridVisualizer from "../components/visualizers/HissanGridVisualizer";
import TapeDiagramVisualizer from "../components/visualizers/TapeDiagramVisualizer";
import DoubleNumberLineVisualizer from "../components/visualizers/DoubleNumberLineVisualizer";
import AnalogClockVisualizer from "../components/visualizers/AnalogClockVisualizer";
import GeometryCanvasVisualizer from "../components/visualizers/GeometryCanvasVisualizer";
import FractionBarVisualizer from "../components/visualizers/FractionBarVisualizer";
import StickerUnlockModal from "../components/stickers/StickerUnlockModal";
import { uiStrings } from "../i18n/uiStrings";

const TOTAL_QUESTIONS_PER_QUEST = 5;

export default function ProblemRunner({
  moduleDef,
  onExit,
  onOpenDictionary,
  customMistakeProblem = null,
  onMistakeResolved = null
}) {
  const { t } = useLanguage();
  const { userProfile, activeChildForParent, updateProfileData } = useAuth();
  const { playCorrect, playWrong, playFever, playClick } = useSound();

  const targetUser =
    userProfile?.role === "parent" && activeChildForParent
      ? activeChildForParent
      : userProfile;

  const [config, setConfig] = useState(moduleDef?.defaultConfig || {});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [problem, setProblem] = useState(null);
  const [values, setValues] = useState({});
  const [activeField, setActiveField] = useState("answer");
  const [scratchpadOpen, setScratchpadOpen] = useState(false);

  // Feedback & Scoring State
  const [feedbackState, setFeedbackState] = useState(null); // { isCorrect, isPedagogicalWarning, message }
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [usedHintCount, setUsedHintCount] = useState(0);
  const [usedHintThisQ, setUsedHintThisQ] = useState(false);
  const [questComplete, setQuestComplete] = useState(false);
  const [questSummary, setQuestSummary] = useState(null);
  const [unlockedStickers, setUnlockedStickers] = useState([]);

  const isBounty = Boolean(targetUser?.pinnedModules?.includes(moduleDef?.id));

  // Initialize default activeField based on problem.inputMode
  const resetInputsForProblem = useCallback((prob) => {
    if (!prob) return;
    if (prob.inputMode === "equation_and_answer") {
      setValues({ multiplicand: "", multiplier: "", answer: "" });
      setActiveField("multiplicand");
    } else if (prob.inputMode === "quotient_and_remainder") {
      setValues({ quotient: "", remainder: "0" });
      setActiveField("quotient");
    } else if (prob.inputMode === "fraction") {
      setValues({ numerator: "", denominator: "" });
      setActiveField("numerator");
    } else {
      setValues({ answer: "" });
      setActiveField("answer");
    }
    setFeedbackState(null);
    setUsedHintThisQ(false);
  }, []);

  // Load effective config (merging Parent Overrides) & generate first problem
  useEffect(() => {
    let mounted = true;
    async function init() {
      if (customMistakeProblem) {
        setProblem(customMistakeProblem);
        resetInputsForProblem(customMistakeProblem);
        return;
      }
      const eff = await getEffectiveConfig(targetUser?.uid, moduleDef);
      if (!mounted) return;
      setConfig(eff);
      const firstProb = moduleDef.generateProblem(eff);
      setProblem(firstProb);
      resetInputsForProblem(firstProb);
    }
    init();
    return () => {
      mounted = false;
    };
  }, [moduleDef, targetUser?.uid, customMistakeProblem, resetInputsForProblem]);

  const handleChangeValue = (field, val) => {
    setValues((prev) => ({ ...prev, [field]: val }));
  };

  const handleClearAll = () => {
    resetInputsForProblem(problem);
  };

  const handleOpenHowToSolve = () => {
    playClick();
    if (!usedHintThisQ) {
      setUsedHintThisQ(true);
      setUsedHintCount((c) => c + 1);
    }
    onOpenDictionary(moduleDef.id);
  };

  // Validate User Response
  const handleSubmit = async () => {
    if (!problem || feedbackState?.isCorrect) return;

    let result;
    if (typeof moduleDef.validate === "function") {
      result = moduleDef.validate(values, problem.expected, problem);
    } else {
      const isOk = String(values.answer).trim() === String(problem.expected?.answer).trim();
      result = { isCorrect: isOk };
    }

    if (result.isCorrect) {
      const nextStreak = streak + 1;
      const nextBest = Math.max(bestStreak, nextStreak);
      setStreak(nextStreak);
      setBestStreak(nextBest);
      setCorrectCount((c) => c + 1);

      if (nextStreak >= 5) {
        playFever();
      } else {
        playCorrect();
      }

      try {
        confetti({
          particleCount: nextStreak >= 5 ? 55 : 28,
          spread: 60,
          origin: { y: 0.75 }
        });
      } catch {
        // ignore
      }

      setFeedbackState({
        isCorrect: true,
        isPedagogicalWarning: false,
        message:
          result.feedback || {
            en: "Spot on! Great mathematical thinking!",
            ja: "大せいかい！バッチリできたね！"
          }
      });

      if (customMistakeProblem && onMistakeResolved) {
        await onMistakeResolved();
      }
    } else if (result.isPedagogicalWarning) {
      playWrong();
      setFeedbackState({
        isCorrect: false,
        isPedagogicalWarning: true,
        message: result.feedback
      });
    } else {
      playWrong();
      setStreak(0);
      const fallbackMsg = result.feedback || {
        en: `Correct answer: ${
          problem.expected?.answer ??
          (problem.expected?.quotient !== undefined
            ? `${problem.expected.quotient} R ${problem.expected.remainder}`
            : problem.expected?.numerator !== undefined
            ? `${problem.expected.numerator}/${problem.expected.denominator}`
            : "")
        }`,
        ja: `ただしいこたえ： ${
          problem.expected?.answer ??
          (problem.expected?.quotient !== undefined
            ? `${problem.expected.quotient} あまり ${problem.expected.remainder}`
            : problem.expected?.numerator !== undefined
            ? `${problem.expected.numerator}/${problem.expected.denominator}`
            : "")
        }`
      };

      setFeedbackState({
        isCorrect: false,
        isPedagogicalWarning: false,
        message: fallbackMsg
      });

      // Log into Mistake Notebook (Machigai Nōto)
      if (!customMistakeProblem && targetUser?.uid) {
        await recordMistake({
          childUid: targetUser.uid,
          moduleId: moduleDef.id,
          grade: moduleDef.grade,
          problemSnapshot: problem,
          childWrongAnswer: values,
          correctAnswer: problem.expected,
          errorCategory: problem.format || "calculation"
        });
      }
    }
  };

  // Advance to next question or finish quest
  const handleNext = async () => {
    playClick();
    if (customMistakeProblem) {
      onExit();
      return;
    }

    if (questionIndex + 1 < TOTAL_QUESTIONS_PER_QUEST) {
      const nextProb = moduleDef.generateProblem(config);
      setQuestionIndex((q) => q + 1);
      setProblem(nextProb);
      resetInputsForProblem(nextProb);
    } else {
      // Complete Quest & Calculate Rewards
      const isRaised = isConfigRaisedAboveDefault(moduleDef.defaultConfig, config);
      const summary = await recordModuleSession({
        childUid: targetUser?.uid,
        moduleId: moduleDef.id,
        grade: moduleDef.grade,
        attemptsCount: TOTAL_QUESTIONS_PER_QUEST,
        correctCount,
        bestStreak,
        usedHintCount,
        isBounty,
        isRaisedOverride: isRaised,
        isMistakeRedemption: false
      });

      if (targetUser?.uid) {
        await updateProfileData(
          {
            points: (targetUser.points || 0) + summary.earnedPoints,
            coins: (targetUser.coins || 0) + summary.earnedCoins
          },
          targetUser.uid
        );
      }

      setQuestSummary(summary);
      if (summary.newlyUnlockedStickers?.length > 0) {
        setUnlockedStickers(summary.newlyUnlockedStickers);
      }
      setQuestComplete(true);
    }
  };

  // Render Visualizer dynamically
  const renderVisualizer = () => {
    if (!problem?.visualizerType) return null;
    const props = problem.visualizerProps || {};
    switch (problem.visualizerType) {
      case "CherrySplitVisualizer":
        return <CherrySplitVisualizer {...props} />;
      case "HissanGridVisualizer":
        return <HissanGridVisualizer {...props} />;
      case "GroupingPlateVisualizer":
        return <TapeDiagramVisualizer mode="groups" {...props} />;
      case "TapeDiagramVisualizer":
        return <TapeDiagramVisualizer mode="tape" {...props} />;
      case "DoubleNumberLineVisualizer":
        return <DoubleNumberLineVisualizer {...props} />;
      case "AnalogClockVisualizer":
        return <AnalogClockVisualizer {...props} />;
      case "GeometryCanvasVisualizer":
        return <GeometryCanvasVisualizer {...props} />;
      case "FractionBarVisualizer":
        return <FractionBarVisualizer {...props} />;
      default:
        return null;
    }
  };

  // Quest Summary Screen
  if (questComplete && questSummary) {
    return (
      <div className="max-w-lg mx-auto px-4 py-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-4 border-amber-400 dark:border-sky-500 p-6 text-center space-y-5 shadow-2xl">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-lg">
            <Trophy className="w-11 h-11" />
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {t({ en: "Quest Complete!", ja: "クエストクリア！" })}
            </h2>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-1">
              {t(moduleDef.title)}
            </p>
          </div>

          {/* Mastery Stars */}
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-10 h-10 transition-transform ${
                  s <= questSummary.sessionStars
                    ? "text-amber-400 fill-amber-400 scale-110 drop-shadow"
                    : "text-slate-300 dark:text-slate-700"
                }`}
              />
            ))}
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {t({ en: "Score", ja: "せいかい" })}
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white">
                {correctCount} / {TOTAL_QUESTIONS_PER_QUEST}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {t({ en: "XP Earned", ja: "獲得ポイント" })}
              </div>
              <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                +{questSummary.earnedPoints}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-yellow-50 dark:bg-slate-800 border border-yellow-200 dark:border-slate-700">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {t({ en: "Coins", ja: "コイン" })}
              </div>
              <div className="text-xl font-black text-yellow-600 dark:text-yellow-400">
                +{questSummary.earnedCoins}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 dark:from-sky-500 dark:to-indigo-600 text-white font-black text-base shadow-lg hover:scale-[1.02] transition-transform"
          >
            {t({ en: "Back to Quest Map", ja: "クエストマップへもどる" })}
          </button>
        </div>

        <StickerUnlockModal
          stickers={unlockedStickers}
          onClose={() => setUnlockedStickers([])}
        />
      </div>
    );
  }

  if (!problem) return null;

  return (
    <div className="min-h-[calc(100dvh-4rem)] flex flex-col justify-between overflow-hidden">
      {/* Top Sub-Header Bar */}
      <div className="max-w-4xl w-full mx-auto px-3 sm:px-6 pt-3 pb-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-300 hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t({ en: "Exit", ja: "もどる" })}</span>
        </button>

        {/* Progress Dots */}
        {!customMistakeProblem && (
          <div className="flex items-center gap-1.5">
            {Array.from({ length: TOTAL_QUESTIONS_PER_QUEST }).map((_, idx) => (
              <div
                key={idx}
                className={`h-2.5 rounded-full transition-all ${
                  idx === questionIndex
                    ? "w-7 bg-amber-500 dark:bg-sky-400"
                    : idx < questionIndex
                    ? "w-2.5 bg-emerald-500"
                    : "w-2.5 bg-slate-300 dark:bg-slate-700"
                }`}
              />
            ))}
          </div>
        )}

        {/* Right Action Pills: Scratchpad + How to Solve This */}
        <div className="flex items-center gap-2">
          {streak >= 5 && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white text-xs font-black animate-pulse">
              <Flame className="w-3.5 h-3.5" />
              {t(uiStrings.runner.feverMode)}
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              playClick();
              setScratchpadOpen(!scratchpadOpen);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${
              scratchpadOpen
                ? "bg-amber-500 dark:bg-sky-500 text-white border-amber-600 dark:border-sky-400 shadow"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700"
            }`}
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>{t(uiStrings.runner.scratchpad)}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenHowToSolve}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-xs font-extrabold shadow-md hover:scale-105 transition-transform"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t(uiStrings.runner.howToSolve)}</span>
          </button>
        </div>
      </div>

      {/* Main Problem Stage with Scratchpad Overlay */}
      <div className="relative flex-1 max-w-4xl w-full mx-auto px-3 sm:px-6 py-2 flex flex-col justify-center">
        <ScratchpadOverlay
          isOpen={scratchpadOpen}
          onClose={() => setScratchpadOpen(false)}
          problemSeed={questionIndex}
        />

        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-lg p-4 sm:p-6 space-y-4">
          {/* Module Badge & Bounty Tag */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-100 dark:bg-sky-950 text-amber-800 dark:text-sky-300">
                {t(moduleDef.title)}
              </span>
              {isBounty && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                  {t(uiStrings.runner.bountyActive)}
                </span>
              )}
            </div>
            <span className="text-xs font-extrabold text-slate-400">
              {customMistakeProblem
                ? t({ en: "Mistake Redemption (+20 pts)", ja: "まちがいノート復習（+20pt）" })
                : `${t(uiStrings.runner.question)} ${questionIndex + 1} / ${TOTAL_QUESTIONS_PER_QUEST}`}
            </span>
          </div>

          {/* Bilingual Problem Prompt (Live Switchable EN ⇄ JA!) */}
          <div className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-relaxed text-center py-1">
            {t(problem.promptText)}
          </div>

          {/* Interactive Math Visualizer */}
          {renderVisualizer()}

          {/* Optional Hint text */}
          {problem.hint && usedHintThisQ && (
            <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-xs sm:text-sm font-bold text-indigo-800 dark:text-indigo-200 text-center">
              💡 {t(problem.hint)}
            </div>
          )}

          {/* Feedback Banner */}
          {feedbackState && (
            <div
              className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row items-center justify-between gap-3 ${
                feedbackState.isCorrect
                  ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-900 dark:text-emerald-100"
                  : feedbackState.isPedagogicalWarning
                  ? "bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-100"
                  : "bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-900 dark:text-rose-100"
              }`}
            >
              <div className="flex items-start gap-2.5">
                {feedbackState.isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-sm font-black">
                    {feedbackState.isCorrect
                      ? t(uiStrings.runner.correctTitle)
                      : feedbackState.isPedagogicalWarning
                      ? t(uiStrings.runner.pedagogicalTitle)
                      : t(uiStrings.runner.wrongTitle)}
                  </div>
                  <div className="text-xs sm:text-sm font-bold mt-0.5">
                    {t(feedbackState.message)}
                  </div>
                </div>
              </div>

              {!feedbackState.isPedagogicalWarning && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="shrink-0 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-sm flex items-center gap-1.5 shadow hover:scale-105 transition-transform"
                >
                  <span>
                    {questionIndex + 1 < TOTAL_QUESTIONS_PER_QUEST && !customMistakeProblem
                      ? t(uiStrings.runner.nextQuestion)
                      : t(uiStrings.runner.finishQuest)}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Docked Custom Math Keypad */}
      <MathKeypad
        inputMode={problem.inputMode || "single_number"}
        activeField={activeField}
        setActiveField={setActiveField}
        values={values}
        onChangeValue={handleChangeValue}
        onClearAll={handleClearAll}
        onSubmit={handleSubmit}
        disabled={Boolean(feedbackState && !feedbackState.isPedagogicalWarning)}
        choices={problem.choices}
        unitLabel={problem.unitLabel}
      />
    </div>
  );
}
