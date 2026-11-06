// /src/App.jsx
import React, { useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  UserCheck,
  KeyRound,
  Delete,
  Play,
  Link2
} from "lucide-react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { SoundProvider, useSound } from "./context/SoundContext";
import Navbar from "./components/common/Navbar";
import StudentDashboard from "./components/student/StudentDashboard";
import MistakeNotebook from "./components/student/MistakeNotebook";
import StickerBookHub from "./components/stickers/StickerBookHub";
import ParentDashboard from "./components/parent/ParentDashboard";
import DictionaryModal from "./components/dictionary/DictionaryModal";
import ProblemRunner from "./engine/ProblemRunner";
import { uiStrings } from "./i18n/uiStrings";
import "./modules/index";

function AuthGatewayScreen() {
  const { t } = useLanguage();
  const {
    savedChildren,
    loginChildWithPin,
    loginParent,
    registerParent,
    startDemoSession,
    authError
  } = useAuth();
  const { playClick, playPop } = useSound();

  const [modeTab, setModeTab] = useState("kid"); // "kid" | "parent"
  const [selectedCard, setSelectedCard] = useState(savedChildren[0] || null);
  const [showFamilyLink, setShowFamilyLink] = useState(savedChildren.length === 0);
  const [familyCode, setFamilyCode] = useState("");
  const [kidUsername, setKidUsername] = useState("");
  const [pin, setPin] = useState("");

  // Parent Auth State
  const [isParentSignup, setIsParentSignup] = useState(false);
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [localErr, setLocalErr] = useState(null);

  const handlePinDigit = (d) => {
    playPop();
    if (pin.length < 6) setPin((p) => p + String(d));
  };

  const handleKidSubmit = async (e) => {
    e?.preventDefault();
    if (pin.length < 4) return;
    setBusy(true);
    setLocalErr(null);
    try {
      if (selectedCard && !showFamilyLink) {
        await loginChildWithPin({
          childAliasEmail: selectedCard.childAliasEmail,
          pin
        });
      } else {
        await loginChildWithPin({
          familyCode,
          username: kidUsername,
          pin
        });
      }
    } catch (err) {
      setLocalErr(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleParentSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setLocalErr(null);
    try {
      if (isParentSignup) {
        await registerParent(email, password, parentName);
      } else {
        await loginParent(email, password);
      }
    } catch (err) {
      setLocalErr(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Hero Welcome */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-sky-950 text-amber-700 dark:text-sky-300 text-xs font-black">
          <Sparkles className="w-4 h-4" />
          <span>{t(uiStrings.appTagline)}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          {t(uiStrings.auth.whoIsPlaying)}
        </h1>
        <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
          {t(uiStrings.auth.selectAvatarOrLogin)}
        </p>
      </div>

      {/* 1-Click Instant Demo Bar for Quick Evaluation */}
      <div className="p-4 rounded-3xl bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-indigo-500/15 border-2 border-amber-400/60 dark:border-sky-500/60 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-center sm:text-left">
          <div className="text-xs font-black uppercase text-amber-700 dark:text-sky-300">
            {t({ en: "⚡ Instant Quick-Start Mode", ja: "⚡ ワンクリック・クイック体験モード" })}
          </div>
          <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
            {t({
              en: "Jump straight into Grades 1–6 quests or test the Parent Override Dashboard right away!",
              ja: "すぐに小1〜小6の全クエストや、保護者の難易度カスタム画面を試せます！"
            })}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playClick();
              startDemoSession("child", 2);
            }}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-xs sm:text-sm shadow-md hover:scale-105 transition-transform flex items-center gap-1.5"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{t(uiStrings.auth.quickDemoChild)}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              startDemoSession("parent", 2);
            }}
            className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm shadow-md hover:scale-105 transition-transform flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t(uiStrings.auth.quickDemoParent)}</span>
          </button>
        </div>
      </div>

      {/* Mode Switcher Tabs: Kid Player vs Parent / Teacher */}
      <div className="flex justify-center">
        <div className="inline-flex bg-slate-200 dark:bg-slate-800 p-1.5 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              playClick();
              setModeTab("kid");
            }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
              modeTab === "kid"
                ? "bg-white dark:bg-slate-900 text-amber-600 dark:text-sky-400 shadow"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>{t(uiStrings.auth.kidTab)}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              setModeTab("parent");
            }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
              modeTab === "parent"
                ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t(uiStrings.auth.parentTab)}</span>
          </button>
        </div>
      </div>

      {/* KID LOGIN PANEL */}
      {modeTab === "kid" && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-6 shadow-xl max-w-xl mx-auto space-y-5">
          {/* Saved Child Avatar Cards */}
          {savedChildren.length > 0 && !showFamilyLink && (
            <div className="space-y-2">
              <label className="block text-xs font-black text-slate-500 dark:text-slate-400 text-center">
                {t({ en: "Tap Your Character Card:", ja: "じぶんのカードをタップしよう：" })}
              </label>
              <div className="flex flex-wrap justify-center gap-3">
                {savedChildren.map((card) => {
                  const isSel = selectedCard?.childAliasEmail === card.childAliasEmail;
                  return (
                    <button
                      key={card.childAliasEmail}
                      type="button"
                      onClick={() => {
                        playClick();
                        setSelectedCard(card);
                        setPin("");
                      }}
                      className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-1 min-w-[110px] transition-all ${
                        isSel
                          ? "border-amber-500 bg-amber-50 dark:bg-sky-950/60 scale-105 shadow-md"
                          : "border-slate-200 dark:border-slate-800 opacity-75"
                      }`}
                    >
                      <span className="text-4xl">{card.avatar || "🦁"}</span>
                      <span className="text-sm font-black text-slate-900 dark:text-white">
                        {card.displayName}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500">
                        {t(uiStrings.grades[card.currentGrade || 2]?.short)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Link Family Code Form (For New Devices) */}
          {showFamilyLink && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
                  {t(uiStrings.auth.familyCodeLabel)}
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={familyCode}
                  onChange={(e) => setFamilyCode(e.target.value.toLowerCase())}
                  placeholder="e.g. a1b2c3"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
                  {t(uiStrings.auth.usernameLabel)}
                </label>
                <input
                  type="text"
                  value={kidUsername}
                  onChange={(e) => setKidUsername(e.target.value.toLowerCase())}
                  placeholder="leo"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono font-bold text-sm"
                />
              </div>
            </div>
          )}

          {/* PIN Display + Colorful Keypad */}
          <div className="space-y-3">
            <div className="text-center">
              <span className="text-xs font-black text-slate-600 dark:text-slate-300">
                {selectedCard && !showFamilyLink
                  ? `${t(uiStrings.auth.enterPinFor)} ${selectedCard.displayName}`
                  : t(uiStrings.auth.pinLabel)}
              </span>
              <div className="mt-1.5 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-amber-400 dark:border-sky-500 flex items-center justify-center gap-2 font-mono text-2xl font-black tracking-widest">
                {pin ? "•".repeat(pin.length) : <span className="text-xs text-slate-400">PIN</span>}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => handlePinDigit(n)}
                  className="h-12 rounded-2xl bg-amber-50 hover:bg-amber-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-amber-200 dark:border-slate-700 font-mono font-black text-xl text-slate-800 dark:text-white active:scale-95 transition-transform"
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPin("")}
                className="h-12 rounded-2xl bg-slate-200 dark:bg-slate-800 text-xs font-black text-slate-600 dark:text-slate-300"
              >
                CLR
              </button>
              <button
                type="button"
                onClick={() => handlePinDigit(0)}
                className="h-12 rounded-2xl bg-amber-50 hover:bg-amber-100 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 font-mono font-black text-xl"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => setPin((p) => p.slice(0, -1))}
                className="h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 flex items-center justify-center"
              >
                <Delete className="w-5 h-5" />
              </button>
            </div>
          </div>

          {(localErr || authError) && (
            <div className="p-3 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold text-center">
              {localErr || authError}
            </div>
          )}

          <button
            type="button"
            disabled={busy || pin.length < 4}
            onClick={handleKidSubmit}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 dark:from-sky-500 dark:to-indigo-600 disabled:opacity-40 text-white font-black text-base shadow-lg hover:scale-[1.01] transition-transform"
          >
            {t(uiStrings.auth.loginBtn)}
          </button>

          {savedChildren.length > 0 && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowFamilyLink(!showFamilyLink)}
                className="text-xs font-extrabold text-indigo-600 dark:text-sky-400 inline-flex items-center gap-1 underline"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>
                  {showFamilyLink
                    ? t({ en: "Back to Saved Avatar Cards", ja: "保存されたアイコンカードにもどる" })
                    : t(uiStrings.auth.linkFamilyCode)}
                </span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* PARENT LOGIN / SIGNUP PANEL */}
      {modeTab === "parent" && (
        <form
          onSubmit={handleParentSubmit}
          className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-6 shadow-xl max-w-md mx-auto space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {isParentSignup
                  ? t(uiStrings.auth.parentSignupBtn)
                  : t(uiStrings.auth.parentLoginBtn)}
              </h2>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {t({
                  en: "Manage child accounts, inspect mistakes, and override module settings.",
                  ja: "お子様のアカウント作成、学習分析、難易度カスタムを行います。"
                })}
              </p>
            </div>
          </div>

          {isParentSignup && (
            <div>
              <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
                {t(uiStrings.auth.displayNameLabel)}
              </label>
              <input
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="Parent / 保護者"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
              {t(uiStrings.auth.emailLabel)}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parent@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
              {t(uiStrings.auth.passwordLabel)}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-sm"
            />
          </div>

          {(localErr || authError) && (
            <div className="p-3 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold">
              {localErr || authError}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-sm shadow-lg hover:opacity-95"
          >
            {isParentSignup
              ? t(uiStrings.auth.parentSignupBtn)
              : t(uiStrings.auth.parentLoginBtn)}
          </button>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setIsParentSignup(!isParentSignup)}
              className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 underline"
            >
              {isParentSignup ? t(uiStrings.auth.haveAccount) : t(uiStrings.auth.needAccount)}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function MainAppShell() {
  const { userProfile, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("map"); // "map" | "stickers" | "mistakes" | "parent"
  const [activeModule, setActiveModule] = useState(null);
  const [dictOpen, setDictOpen] = useState(false);
  const [dictModuleId, setDictModuleId] = useState(null);

  React.useEffect(() => {
    if (userProfile?.role === "parent") {
      setActiveTab("parent");
    } else if (userProfile?.role === "child") {
      setActiveTab("map");
    }
  }, [userProfile?.role]);

  const handleOpenDictionary = (modId = null) => {
    setDictModuleId(modId || activeModule?.id || null);
    setDictOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-amber-50/40 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDictionary={() => handleOpenDictionary(null)}
        inActiveProblem={Boolean(activeModule)}
        onExitProblem={() => setActiveModule(null)}
      />

      <main className="flex-1">
        {!userProfile ? (
          <AuthGatewayScreen />
        ) : activeModule ? (
          <ProblemRunner
            moduleDef={activeModule}
            onExit={() => setActiveModule(null)}
            onOpenDictionary={handleOpenDictionary}
          />
        ) : activeTab === "stickers" ? (
          <StickerBookHub />
        ) : activeTab === "mistakes" ? (
          <MistakeNotebook onOpenDictionary={handleOpenDictionary} />
        ) : activeTab === "parent" ? (
          <ParentDashboard />
        ) : (
          <StudentDashboard
            onSelectModule={(mod) => setActiveModule(mod)}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenDictionary={handleOpenDictionary}
          />
        )}
      </main>

      <DictionaryModal
        isOpen={dictOpen}
        onClose={() => setDictOpen(false)}
        initialModuleId={dictModuleId}
        initialGrade={userProfile?.currentGrade || null}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SoundProvider>
          <AuthProvider>
            <MainAppShell />
          </AuthProvider>
        </SoundProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
