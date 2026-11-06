// /src/engine/OverrideEngine.js
import { doc, getDoc, setDoc, getDocs, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebase";

const LOCAL_OVERRIDES_PREFIX = "sansu_overrides_";

function getLocalOverrides(childUid) {
  try {
    const raw = localStorage.getItem(`${LOCAL_OVERRIDES_PREFIX}${childUid}`);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {};
}

function setLocalOverride(childUid, moduleId, overrideObj) {
  try {
    const all = getLocalOverrides(childUid);
    all[moduleId] = overrideObj;
    localStorage.setItem(`${LOCAL_OVERRIDES_PREFIX}${childUid}`, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export async function getEffectiveConfig(childUid, moduleDef) {
  const defaultCfg = { ...(moduleDef?.defaultConfig || {}) };
  if (!childUid || !moduleDef?.id) return defaultCfg;

  const localAll = getLocalOverrides(childUid);
  const localMod = localAll[moduleDef.id] || {};

  try {
    const ref = doc(db, "users", childUid, "moduleOverrides", moduleDef.id);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      setLocalOverride(childUid, moduleDef.id, data);
      return { ...defaultCfg, ...data };
    }
  } catch {
    // fallback to local
  }

  return { ...defaultCfg, ...localMod };
}

export async function saveModuleOverride(childUid, moduleId, overrideValues) {
  if (!childUid || !moduleId) return;
  const payload = {
    ...overrideValues,
    updatedAt: new Date().toISOString()
  };
  setLocalOverride(childUid, moduleId, payload);
  try {
    const ref = doc(db, "users", childUid, "moduleOverrides", moduleId);
    await setDoc(
      ref,
      {
        ...overrideValues,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch {
    // non-blocking
  }
  return payload;
}

export async function getAllOverridesForChild(childUid) {
  if (!childUid) return {};
  const localAll = getLocalOverrides(childUid);
  try {
    const snap = await getDocs(collection(db, "users", childUid, "moduleOverrides"));
    const result = { ...localAll };
    snap.forEach((d) => {
      result[d.id] = d.data();
      setLocalOverride(childUid, d.id, d.data());
    });
    return result;
  } catch {
    return localAll;
  }
}

export function isConfigRaisedAboveDefault(defaultConfig = {}, effectiveConfig = {}) {
  for (const key of Object.keys(defaultConfig)) {
    const defVal = defaultConfig[key];
    const effVal = effectiveConfig[key];
    if (typeof defVal === "number" && typeof effVal === "number" && effVal > defVal) {
      return true;
    }
    if (typeof defVal === "boolean" && defVal === false && effVal === true) {
      return true;
    }
  }
  return false;
}
