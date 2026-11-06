// /src/components/dictionary/DictionaryModal.jsx
import React, { useState, useMemo } from "react";
import { BookOpen, Search, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { ModuleRegistry } from "../../engine/ModuleRegistry";
import WorkedExamplePlayer from "./WorkedExamplePlayer";
import LanguageToggle from "../common/LanguageToggle";
import { uiStrings } from "../../i18n/uiStrings";

export default function DictionaryModal({ isOpen, onClose, initialModuleId = null, initialGrade = null }) {
  const { t } = useLanguage();
  const allModules = useMemo(() => ModuleRegistry.getAll(), [isOpen]);

  const [selectedGrade, setSelectedGrade] = useState(initialGrade || "ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedModId, setSelectedModId] = useState(initialModuleId || allModules[0]?.id);

  React.useEffect(() => {
    if (initialModuleId) {
      setSelectedModId(initialModuleId);
    }
  }, [initialModuleId]);

  if (!isOpen) return null;

  const filteredModules = allModules.filter((m) => {
    if (selectedGrade !== "ALL" && Number(m.grade) !== Number(selectedGrade)) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const titleEn = (m.title?.en || "").toLowerCase();
    const titleJa = (m.title?.ja || "").toLowerCase();
    const subEn = (m.subtitle?.en || "").toLowerCase();
    const subJa = (m.subtitle?.ja || "").toLowerCase();
    return titleEn.includes(q) || titleJa.includes(q) || subEn.includes(q) || subJa.includes(q);
  });

  const activeModule =
    ModuleRegistry.getById(selectedModId) || filteredModules[0] || allModules[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-6">
      <div className="bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[90dvh] rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/20">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black">
                {t({
                  en: "SANSŪ JITEN — Bilingual Math Concept Dictionary",
                  ja: "算数辞典（さんすうじてん）— やり方・公式ガイド"
                })}
              </h2>
              <p className="text-xs text-indigo-100 font-semibold">
                {t({
                  en: "Switch EN / 日本語 anytime to compare math terms in both languages!",
                  ja: "英語と日本語をきりかえて、算数のことばと解き方をかくにんしよう！"
                })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Sidebar: Search & Topic Selector */}
          <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50/70 dark:bg-slate-950/40 max-h-52 md:max-h-none">
            <div className="p-3 space-y-2 border-b border-slate-200 dark:border-slate-800">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t({ en: "Search topic (e.g., Kuku, Fraction)...", ja: "キーワードで検索（例：九九、筆算、分数）" })}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Grade Filter Pills */}
              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedGrade("ALL")}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-black shrink-0 ${
                    selectedGrade === "ALL"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {t({ en: "All", ja: "全学年" })}
                </button>
                {[1, 2, 3, 4, 5, 6].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setSelectedGrade(g)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-black shrink-0 ${
                      Number(selectedGrade) === g
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {t(uiStrings.grades[g].short)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredModules.map((m) => {
                const isSelected = activeModule?.id === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedModId(m.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-start gap-2 ${
                      isSelected
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "hover:bg-slate-200/70 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-black shrink-0 mt-0.5 ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300"
                      }`}
                    >
                      G{m.grade}-{m.domain}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold truncate">{t(m.title)}</div>
                      <div
                        className={`text-[10px] truncate ${
                          isSelected ? "text-indigo-100" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {m.title.en} / {m.title.ja}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Content: Selected Topic Details */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {activeModule ? (
              <div className="space-y-4">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      {t(uiStrings.grades[activeModule.grade]?.short)} • {t(uiStrings.domains[activeModule.domain])}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {t(activeModule.title)}
                  </h3>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                    EN: {activeModule.title?.en} | JA: {activeModule.title?.ja}
                  </p>
                  {activeModule.dictionary?.summary && (
                    <p className="mt-2 text-sm sm:text-base font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 p-3 rounded-xl">
                      {t(activeModule.dictionary.summary)}
                    </p>
                  )}
                </div>

                <WorkedExamplePlayer
                  dictionary={activeModule.dictionary}
                  moduleDef={activeModule}
                />
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 font-bold">
                {t({ en: "Select a math topic from the list", ja: "左のリストから単元をえらんでください" })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
