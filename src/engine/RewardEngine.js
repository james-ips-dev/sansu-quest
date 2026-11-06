// /src/engine/RewardEngine.js
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../config/firebase";
import { stickerCatalog, getStickersByGrade } from "../components/stickers/stickerCatalog";
import { ModuleRegistry } from "./ModuleRegistry";

const LOCAL_PROGRESS_PREFIX = "sansu_progress_";
const LOCAL_STICKERS_PREFIX = "sansu_stickers_";
const LOCAL_MISTAKES_PREFIX = "sansu_mistakes_";

// --- PROGRESS STORAGE ---
export function getLocalProgress(childUid) {
  try {
    const raw = localStorage.getItem(`${LOCAL_PROGRESS_PREFIX}${childUid}`);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {};
}

export async function fetchChildProgress(childUid) {
  if (!childUid) return {};
  const local = getLocalProgress(childUid);
  try {
    const snap = await getDocs(collection(db, "users", childUid, "progress"));
    const merged = { ...local };
    snap.forEach((d) => {
      merged[d.id] = d.data();
    });
    localStorage.setItem(`${LOCAL_PROGRESS_PREFIX}${childUid}`, JSON.stringify(merged));
    return merged;
  } catch {
    return local;
  }
}

export async function recordModuleSession({
  childUid,
  moduleId,
  grade,
  attemptsCount,
  correctCount,
  bestStreak,
  usedHintCount = 0,
  isBounty = false,
  isRaisedOverride = false,
  isMistakeRedemption = false
}) {
  // 5.1 Points & Scoring Mechanics
  let earnedPoints = 0;
  let earnedCoins = 0;

  if (isMistakeRedemption) {
    earnedPoints = correctCount * 20;
    earnedCoins = correctCount * 3;
  } else {
    const normalCorrect = Math.max(0, correctCount - usedHintCount);
    const hintedCorrect = Math.min(correctCount, usedHintCount);
    earnedPoints += normalCorrect * 10 + hintedCorrect * 5;
    earnedCoins += normalCorrect * 2 + hintedCorrect * 1;

    // Fever combo bonus (1.5x points for answers beyond streak of 5)
    if (bestStreak >= 5) {
      const feverCount = bestStreak - 4;
      earnedPoints += feverCount * 5;
    }

    if (isBounty) {
      earnedPoints *= 2;
      earnedCoins *= 2;
    }
  }

  const accuracy = attemptsCount > 0 ? correctCount / attemptsCount : 0;
  let sessionStars = 0;
  if (accuracy >= 0.95) sessionStars = 3;
  else if (accuracy >= 0.75) sessionStars = 2;
  else if (accuracy >= 0.5) sessionStars = 1;

  const allProgress = getLocalProgress(childUid);
  const prev = allProgress[moduleId] || {
    attempts: 0,
    correct: 0,
    bestStreak: 0,
    masteryStars: 0,
    gradePointsEarned: 0
  };

  const updatedMod = {
    moduleId,
    grade,
    attempts: (prev.attempts || 0) + attemptsCount,
    correct: (prev.correct || 0) + correctCount,
    bestStreak: Math.max(prev.bestStreak || 0, bestStreak),
    masteryStars: Math.max(prev.masteryStars || 0, sessionStars),
    gradePointsEarned: (prev.gradePointsEarned || 0) + earnedPoints,
    lastPlayed: new Date().toISOString()
  };

  allProgress[moduleId] = updatedMod;
  try {
    localStorage.setItem(`${LOCAL_PROGRESS_PREFIX}${childUid}`, JSON.stringify(allProgress));
  } catch {
    // ignore
  }

  try {
    await setDoc(
      doc(db, "users", childUid, "progress", moduleId),
      {
        ...updatedMod,
        lastPlayed: serverTimestamp()
      },
      { merge: true }
    );
  } catch {
    // non-blocking
  }

  // Evaluate Sticker Unlocks for this Grade
  const newlyUnlockedStickers = await evaluateStickerUnlocks({
    childUid,
    grade,
    moduleId,
    accuracy,
    attemptsCount,
    isRaisedOverride,
    allProgress
  });

  return {
    earnedPoints,
    earnedCoins,
    sessionStars,
    updatedMod,
    newlyUnlockedStickers
  };
}

// --- STICKER ENGINE ---
export function getLocalStickersForGrade(childUid, grade) {
  try {
    const raw = localStorage.getItem(`${LOCAL_STICKERS_PREFIX}${childUid}_G${grade}`);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  // Starter sticker unlocked by default so kids can try the Play Scene immediately
  const starterId = `G${grade}_S01`;
  return {
    unlockedIds: [starterId],
    placedStickers: [
      { id: "initial_1", stickerId: starterId, x: 50, y: 55, scale: 1.1, rotation: 0 }
    ]
  };
}

export async function fetchStickersForGrade(childUid, grade) {
  const local = getLocalStickersForGrade(childUid, grade);
  if (!childUid) return local;
  try {
    const ref = doc(db, "users", childUid, "stickers", String(grade));
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      const merged = {
        unlockedIds: Array.from(new Set([...(local.unlockedIds || []), ...(data.unlockedIds || [])])),
        placedStickers: data.placedStickers || local.placedStickers || []
      };
      localStorage.setItem(`${LOCAL_STICKERS_PREFIX}${childUid}_G${grade}`, JSON.stringify(merged));
      return merged;
    }
  } catch {
    // fallback
  }
  return local;
}

export async function saveStickersForGrade(childUid, grade, stickerState) {
  if (!childUid) return;
  try {
    localStorage.setItem(
      `${LOCAL_STICKERS_PREFIX}${childUid}_G${grade}`,
      JSON.stringify(stickerState)
    );
  } catch {
    // ignore
  }
  try {
    await setDoc(doc(db, "users", childUid, "stickers", String(grade)), stickerState, {
      merge: true
    });
  } catch {
    // non-blocking
  }
}

async function evaluateStickerUnlocks({
  childUid,
  grade,
  accuracy,
  attemptsCount,
  isRaisedOverride,
  allProgress
}) {
  const gradeStickers = getStickersByGrade(grade);
  const currentStickerData = await fetchStickersForGrade(childUid, grade);
  const unlockedSet = new Set(currentStickerData.unlockedIds || []);
  const newlyUnlocked = [];

  const unlockOne = (stickerObj) => {
    if (stickerObj && !unlockedSet.has(stickerObj.id)) {
      unlockedSet.add(stickerObj.id);
      newlyUnlocked.push(stickerObj);
    }
  };

  // 1. Score Milestone Unlocks: Every 100 Points in a Grade unlocks the next Common Sticker
  const gradeMods = Object.values(allProgress).filter((p) => Number(p.grade) === Number(grade));
  const totalGradePoints = gradeMods.reduce((sum, m) => sum + (m.gradePointsEarned || 0), 0);
  const commonStickers = gradeStickers.filter((s) => s.rarity === "common");
  const milestoneCount = Math.min(commonStickers.length, 1 + Math.floor(totalGradePoints / 100));
  for (let i = 0; i < milestoneCount; i++) {
    unlockOne(commonStickers[i]);
  }

  // 2. Accuracy & Streak Achievements: 100% accuracy (or >= 5 questions all right) unlocks Silver Holographic Sticker
  const silverStickers = gradeStickers.filter((s) => s.rarity === "silver");
  if (accuracy === 1 && attemptsCount >= 5) {
    const nextSilver = silverStickers.find((s) => !unlockedSet.has(s.id));
    if (nextSilver) unlockOne(nextSilver);
  }

  // Challenge Crusher: completing with Parent Overrides raised above default
  if (isRaisedOverride && accuracy >= 0.7) {
    const nextSilver = silverStickers.find((s) => !unlockedSet.has(s.id));
    if (nextSilver) unlockOne(nextSilver);
  }

  // 3. Domain & Grade Boss Stickers: Earning >= 2 Stars on every module in a Domain unlocks Gold Prismatic Foil Boss
  const goldStickers = gradeStickers.filter((s) => s.rarity === "gold");
  const domains = ["A", "B", "C", "D"];
  domains.forEach((dom, idx) => {
    const domModules = ModuleRegistry.getByGradeAndDomain(grade, dom);
    if (domModules.length > 0) {
      const allTwoStars = domModules.every(
        (m) => (allProgress[m.id]?.masteryStars || 0) >= 2
      );
      if (allTwoStars && goldStickers[idx]) {
        unlockOne(goldStickers[idx]);
      }
    }
  });

  if (newlyUnlocked.length > 0) {
    await saveStickersForGrade(childUid, grade, {
      ...currentStickerData,
      unlockedIds: Array.from(unlockedSet)
    });
  }

  return newlyUnlocked;
}

export async function pullGachaponSticker(childUid, grade, overallAccuracy = 0.8) {
  const gradeStickers = getStickersByGrade(grade);
  const currentStickerData = await fetchStickersForGrade(childUid, grade);
  const unlockedSet = new Set(currentStickerData.unlockedIds || []);

  const locked = gradeStickers.filter((s) => !unlockedSet.has(s.id));
  const pool = locked.length > 0 ? locked : gradeStickers;

  // Higher math accuracy boosts Rare/Holographic drop rates
  const roll = Math.random() + (overallAccuracy > 0.85 ? 0.18 : 0);
  let targetRarity = "common";
  if (roll > 0.92) targetRarity = "gold";
  else if (roll > 0.65) targetRarity = "silver";

  let candidates = pool.filter((s) => s.rarity === targetRarity);
  if (candidates.length === 0) candidates = pool;

  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  const isNew = !unlockedSet.has(picked.id);
  unlockedSet.add(picked.id);

  await saveStickersForGrade(childUid, grade, {
    ...currentStickerData,
    unlockedIds: Array.from(unlockedSet)
  });

  return { sticker: picked, isNew };
}

// --- MISTAKE NOTEBOOK (MACHIGAI NŌTO) ---
export function getLocalMistakes(childUid) {
  try {
    const raw = localStorage.getItem(`${LOCAL_MISTAKES_PREFIX}${childUid}`);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return [];
}

export async function recordMistake({
  childUid,
  moduleId,
  grade,
  problemSnapshot,
  childWrongAnswer,
  correctAnswer,
  errorCategory = "calculation"
}) {
  if (!childUid) return;
  const mistakeId = `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const entry = {
    id: mistakeId,
    moduleId,
    grade,
    problemSnapshot,
    childWrongAnswer,
    correctAnswer,
    errorCategory,
    resolved: false,
    timestamp: new Date().toISOString()
  };

  const list = getLocalMistakes(childUid);
  const updated = [entry, ...list].slice(0, 100);
  try {
    localStorage.setItem(`${LOCAL_MISTAKES_PREFIX}${childUid}`, JSON.stringify(updated));
  } catch {
    // ignore
  }

  try {
    await setDoc(doc(db, "users", childUid, "mistakes", mistakeId), {
      ...entry,
      timestamp: serverTimestamp()
    });
  } catch {
    // non-blocking
  }
  return entry;
}

export async function resolveMistake(childUid, mistakeId) {
  if (!childUid || !mistakeId) return;
  const list = getLocalMistakes(childUid).map((m) =>
    m.id === mistakeId ? { ...m, resolved: true } : m
  );
  try {
    localStorage.setItem(`${LOCAL_MISTAKES_PREFIX}${childUid}`, JSON.stringify(list));
  } catch {
    // ignore
  }
  try {
    await setDoc(
      doc(db, "users", childUid, "mistakes", mistakeId),
      { resolved: true },
      { merge: true }
    );
  } catch {
    // non-blocking
  }
  return list;
}

export { stickerCatalog };
