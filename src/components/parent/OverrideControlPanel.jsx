// /src/components/parent/OverrideControlPanel.jsx
import React, { useState, useEffect } from "react";
import { Sliders, Pin, Check, RotateCcw } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useSound } from "../../context/SoundContext";
import { ModuleRegistry } from "../../engine/ModuleRegistry";
import {
  getEffectiveConfig,
  saveModuleOverride
} from "../../engine/OverrideEngine";
import { uiStrings } from "../../i18n/uiStrings";

/**
 * Dynamic Preset Override Control Panel
 * Auto-generates bilingual sliders, selects, and toggles from each module's `overrideSchema`
 * and allows pinning modules as "Today's Recommended Mission (2x Points)".
 */
export default function OverrideControlPanel() {
  const { t } = useLanguage();
  const { userProfile, activeChildForParent, updateProfileData } = useAuth();
  const { playClick, playCorrect } = useSound();

  const targetChild = activeChildForParent || userProfile;
  const [selectedGrade, setSelectedGrade] = useState(targetChild?.currentGrade || 2);
  const [configsByModule, setConfigsByModule] = useState({});
  const [savedBannerId, setSavedBannerId] = useState(null);

  const gradeModules = ModuleRegistry.getByGrade(selectedGrade);
  const pinnedList = targetChild?.pinnedModules || [];

  useEffect(() => {
    let mounted = true;
    async function loadConfigs() {
      const mods = ModuleRegistry.getByGrade(selectedGrade);
      const map = {};
      for (const m of mods) {
        map[m.id] = await getEffectiveConfig(targetChild?.uid, m);
      }
      if (mounted) setConfigsByModule(map);
    }
    loadConfigs();
    return () => {
      mounted = false;
    };
  }, [selectedGrade, targetChild?.uid]);

  const handleFieldChange = async (moduleDef, key, value) => {
    const current = configsByModule[moduleDef.id] || { ...moduleDef.defaultConfig };
    const updated = { ...current, [key]: value };
    setConfigsByModule((prev) => ({ ...prev, [moduleDef.id]: updated }));
    if (targetChild?.uid) {
      await saveModuleOverride(targetChild.uid, moduleDef.id, updated);
      playCorrect();
      setSavedBannerId(moduleDef.id);
      setTimeout(() => setSavedBannerId(null), 1600);
    }
  };

  const handleResetModule = async (moduleDef) => {
    playClick();
    const defaults = { ...moduleDef.defaultConfig };
    setConfigsByModule((prev) => ({ ...prev, [moduleDef.id]: defaults }));
    if (targetChild?.uid) {
      await saveModuleOverride(targetChild.uid, moduleDef.id, defaults);
    }
  };

  const togglePinMission = async (moduleId) => {
    playClick();
    const exists = pinnedList.includes(moduleId);
    const nextPinned = exists
      ? pinnedList.filter((id) => id !== moduleId)
      : [...pinnedList, moduleId];
    await updateProfileData({ pinnedModules: nextPinned }, targetChild?.uid);
  };

  return (
    <div className="space-y-5">
      {/* Grade Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-amber-500" />
            <span>
              {t({
                en: `Difficulty Overrides & Mission Pins for ${targetChild?.displayName || "Student"}`,
                ja: `${targetChild?.displayName || "お子様"} 用の難易度カスタム＆おすすめミッション設定`
              })}
            </span>
          </h3>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {t({
              en: "Raise multiplication to 12×12, increase Hissan digits up to 5 digits, enforce strict Japanese factor order, or pin a 2x XP mission!",
              ja: "九九を12×12に拡張したり、筆算のけた数を3〜5けたに増やしたり、「今日のおすすめ（2倍ボーナス）」をピン留めできます。"
            })}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                playClick();
                setSelectedGrade(g);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                selectedGrade === g
                  ? "bg-amber-500 dark:bg-sky-500 text-white shadow"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {t(uiStrings.grades[g].short)}
            </button>
          ))}
        </div>
      </div>

      {/* Module Override Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gradeModules.map((mod) => {
          const cfg = configsByModule[mod.id] || mod.defaultConfig || {};
          const schema = mod.overrideSchema || [];
          const isPinned = pinnedList.includes(mod.id);

          return (
            <div
              key={mod.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      G{mod.grade}-{mod.domain}
                    </span>
                    <h4 className="text-base font-black text-slate-900 dark:text-white mt-1">
                      {t(mod.title)}
                    </h4>
                  </div>

                  {/* Pin Mission Toggle */}
                  <button
                    type="button"
                    onClick={() => togglePinMission(mod.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                      isPinned
                        ? "bg-emerald-600 text-white shadow"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-50"
                    }`}
                  >
                    <Pin className="w-3.5 h-3.5" />
                    <span>
                      {isPinned
                        ? t({ en: "Pinned (2x XP)", ja: "おすすめピン中" })
                        : t({ en: "Pin Mission", ja: "おすすめにピン留め" })}
                    </span>
                  </button>
                </div>

                {/* Schema Controls */}
                {schema.length === 0 ? (
                  <p className="text-xs font-bold text-slate-400 italic py-2">
                    {t({
                      en: "Standard curriculum parameters active. You can pin this module above for 2x XP!",
                      ja: "標準カリキュラム設定で動作します（右上のボタンで2倍ボーナスミッションに指定可能）。"
                    })}
                  </p>
                ) : (
                  <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    {schema.map((field) => {
                      const val = cfg[field.key] ?? mod.defaultConfig?.[field.key];
                      return (
                        <div key={field.key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 dark:text-slate-200">
                            <span>{t(field.label)}</span>
                            {field.type === "slider" && (
                              <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-sky-950 text-amber-800 dark:text-sky-300 font-mono font-black">
                                {val}
                              </span>
                            )}
                          </div>

                          {field.type === "slider" && (
                            <input
                              type="range"
                              min={field.min}
                              max={field.max}
                              step={field.step || 1}
                              value={Number(val) || field.min}
                              onChange={(e) =>
                                handleFieldChange(mod, field.key, Number(e.target.value))
                              }
                              className="w-full accent-amber-500 dark:accent-sky-400 cursor-pointer"
                            />
                          )}

                          {field.type === "boolean" && (
                            <button
                              type="button"
                              onClick={() => handleFieldChange(mod, field.key, !val)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all ${
                                val
                                  ? "bg-emerald-600 text-white border-emerald-600"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700"
                              }`}
                            >
                              {val ? "ON ✓" : "OFF"}
                            </button>
                          )}

                          {field.type === "select" && (
                            <select
                              value={val}
                              onChange={(e) => {
                                const raw = e.target.value;
                                const parsed = !Number.isNaN(Number(raw)) ? Number(raw) : raw;
                                handleFieldChange(mod, field.key, parsed);
                              }}
                              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold"
                            >
                              {(field.options || []).map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {t(opt.label)}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {schema.length > 0 && (
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleResetModule(mod)}
                    className="text-xs font-bold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t({ en: "Reset to Default", ja: "初期設定にもどす" })}</span>
                  </button>

                  {savedBannerId === mod.id && (
                    <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      {t({ en: "Saved!", ja: "保存しました！" })}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
