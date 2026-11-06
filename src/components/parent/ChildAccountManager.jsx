// /src/components/parent/ChildAccountManager.jsx
import React, { useState } from "react";
import { UserPlus, Check, Copy, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useSound } from "../../context/SoundContext";
import { uiStrings } from "../../i18n/uiStrings";

const AVATAR_OPTIONS = ["🦁", "🦊", "🐼", "🐰", "🦖", "🦄", "🐬", "🦉", "🚀", "🥷"];

export default function ChildAccountManager() {
  const { t } = useLanguage();
  const {
    userProfile,
    familyChildren,
    activeChildForParent,
    setActiveChildForParent,
    createChildAccount
  } = useAuth();
  const { playClick, playCorrect } = useSound();

  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("1234");
  const [currentGrade, setCurrentGrade] = useState(2);
  const [avatar, setAvatar] = useState("🦁");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const familyCode = userProfile?.familyCode || userProfile?.uid?.slice(0, 6)?.toLowerCase() || "demopa";

  const handleCopyCode = () => {
    playClick();
    navigator.clipboard?.writeText(familyCode).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCreateChild = async (e) => {
    e.preventDefault();
    if (!displayName.trim() || !username.trim() || String(pin).length < 4) return;
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const created = await createChildAccount({
        displayName,
        username,
        pin,
        currentGrade,
        avatar
      });
      playCorrect();
      setActiveChildForParent(created);
      setDisplayName("");
      setUsername("");
      setStatusMsg({
        type: "success",
        text: {
          en: `Created child account for ${created.displayName}! Alias: ${created.email}`,
          ja: `${created.displayName} さんのキッズアカウントを作成しました！`
        }
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: {
          en: `Error: ${err.message}`,
          ja: `エラー： ${err.message}`
        }
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left: Existing Child Accounts & Family Code */}
      <div className="space-y-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                {t({ en: "Family Code (For New Devices)", ja: "ファミリーコード（別端末ログイン用）" })}
              </h3>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {t({
                  en: "Enter this 6-character code + Kid Username + PIN on any tablet or phone.",
                  ja: "タブレット等で「ファミリーコード＋ID＋暗証番号」を入力するとキッズログインできます。"
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="px-4 py-2 rounded-2xl bg-amber-100 dark:bg-sky-950 text-amber-800 dark:text-sky-300 font-mono font-black text-base flex items-center gap-2 border border-amber-300 dark:border-sky-700"
            >
              <span>{familyCode}</span>
              {copiedCode ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h3 className="text-lg font-black text-slate-900 dark:text-white">
            {t({ en: "Linked Child Profiles", ja: "登録済みのキッズアカウント" })}
          </h3>

          {familyChildren.length === 0 ? (
            <p className="text-xs font-bold text-slate-400 py-4">
              {t({
                en: "No child accounts yet. Use the form to create one!",
                ja: "まだキッズアカウントがありません。右のフォームから作成してください。"
              })}
            </p>
          ) : (
            <div className="space-y-2.5">
              {familyChildren.map((child) => {
                const isSelected = activeChildForParent?.uid === child.uid;
                return (
                  <button
                    key={child.uid}
                    type="button"
                    onClick={() => {
                      playClick();
                      setActiveChildForParent(child);
                    }}
                    className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40"
                        : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{child.avatar || "🦁"}</span>
                      <div>
                        <div className="font-black text-base text-slate-900 dark:text-white">
                          {child.displayName}
                        </div>
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          ID: <span className="font-mono">{child.username}</span> •{" "}
                          {t(uiStrings.grades[child.currentGrade || 2])} • {child.points || 0} XP
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-black">
                        {t({ en: "Managing", ja: "選択中" })}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right: Create New Child Account Form (Uses Secondary Firebase App!) */}
      <form
        onSubmit={handleCreateChild}
        className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              {t({ en: "Add a Child Player Account", ja: "あたらしいキッズアカウントを作成" })}
            </h3>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {t({
                en: "No email needed for your child — we automatically create a parent-tied alias.",
                ja: "お子様のメールアドレスは不要です（保護者紐づけIDを自動発行します）。"
              })}
            </p>
          </div>
        </div>

        {/* Avatar Picker */}
        <div>
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1.5">
            {t({ en: "Choose Avatar Icon", ja: "アイコンをえらぶ" })}
          </label>
          <div className="flex flex-wrap gap-2">
            {AVATAR_OPTIONS.map((emo) => (
              <button
                key={emo}
                type="button"
                onClick={() => setAvatar(emo)}
                className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center border-2 transition-transform ${
                  avatar === emo
                    ? "border-amber-500 bg-amber-50 dark:bg-sky-950 scale-110"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                {emo}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
              {t({ en: "Child Display Name (e.g., Leo)", ja: "お子様の表示名（例：レオ）" })}
            </label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Leo / レオ"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
              {t({ en: "Login Username (Letters/Numbers)", ja: "ログインID（半角英数字）" })}
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, ""))}
              placeholder="leo"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono font-bold text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
              {t({ en: "4–6 Digit Secret PIN", ja: "暗証番号 PIN（4〜6けたの数字）" })}
            </label>
            <input
              type="text"
              required
              minLength={4}
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, ""))}
              placeholder="1234"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono font-bold text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-600 dark:text-slate-300 mb-1">
              {t({ en: "Current School Grade", ja: "現在の学年（小1〜小6）" })}
            </label>
            <select
              value={currentGrade}
              onChange={(e) => setCurrentGrade(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-sm"
            >
              {[1, 2, 3, 4, 5, 6].map((g) => (
                <option key={g} value={g}>
                  {t(uiStrings.grades[g])}
                </option>
              ))}
            </select>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`p-3 rounded-xl text-xs font-bold ${
              statusMsg.type === "success"
                ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200"
                : "bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200"
            }`}
          >
            {t(statusMsg.text)}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-sm shadow-md hover:opacity-95 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>
            {submitting
              ? t({ en: "Creating...", ja: "作成中..." })
              : t({ en: "Create Child Account", ja: "キッズアカウントを作成する" })}
          </span>
        </button>
      </form>
    </div>
  );
}
