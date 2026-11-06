// /src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp
} from "firebase/firestore";
import {
  auth,
  db,
  createChildAuthAccount,
  generateChildAliasEmail
} from "../config/firebase";

const AuthContext = createContext(null);

const LOCAL_PROFILES_KEY = "sansu_family_children";
const LOCAL_USER_STATE_PREFIX = "sansu_user_data_";
const DEMO_SESSION_KEY = "sansu_active_demo_uid";

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getSavedChildCards() {
  try {
    const raw = localStorage.getItem(LOCAL_PROFILES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return [];
}

function saveChildCardLocally(card) {
  try {
    const existing = getSavedChildCards();
    const filtered = existing.filter(
      (c) => c.childAliasEmail !== card.childAliasEmail && c.uid !== card.uid
    );
    const updated = [card, ...filtered];
    localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function loadLocalUserData(uid) {
  try {
    const raw = localStorage.getItem(`${LOCAL_USER_STATE_PREFIX}${uid}`);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return null;
}

export function saveLocalUserData(uid, data) {
  try {
    const existing = loadLocalUserData(uid) || {};
    const merged = { ...existing, ...data };
    localStorage.setItem(`${LOCAL_USER_STATE_PREFIX}${uid}`, JSON.stringify(merged));
    return merged;
  } catch {
    return data;
  }
}

export function AuthProvider({ children }) {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savedChildren, setSavedChildren] = useState(() => getSavedChildCards());
  const [familyChildren, setFamilyChildren] = useState([]);
  const [activeChildForParent, setActiveChildForParent] = useState(null);
  const [authError, setAuthError] = useState(null);

  // Sync a user profile from Firestore + localStorage
  const fetchOrInitUserProfile = useCallback(async (firebaseUser) => {
    const uid = firebaseUser.uid;
    const localCopy = loadLocalUserData(uid);
    try {
      const ref = doc(db, "users", uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = { uid, ...snap.data() };
        // Update daily streak if child
        const today = getTodayStr();
        if (data.lastActiveDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          const nextStreak = data.lastActiveDate === yesterday ? (data.streakDays || 1) + 1 : 1;
          data.streakDays = nextStreak;
          data.lastActiveDate = today;
          updateDoc(ref, { streakDays: nextStreak, lastActiveDate: today }).catch(() => {});
        }
        saveLocalUserData(uid, data);
        return data;
      }
    } catch {
      // Fallback to local copy if Firestore rules/network block
    }

    if (localCopy) {
      return { uid, ...localCopy };
    }

    // Default fallback profile if doc wasn't created yet
    const isChildAlias = firebaseUser.email?.endsWith("@child.sansuquest.local");
    const fallback = {
      uid,
      role: isChildAlias ? "child" : "parent",
      displayName: firebaseUser.displayName || (isChildAlias ? "Explorer" : "Parent"),
      email: firebaseUser.email || "",
      parentUid: null,
      familyCode: uid.slice(0, 6).toLowerCase(),
      preferredLang: localStorage.getItem("sansu_lang") || "ja",
      preferredTheme: localStorage.getItem("sansu_theme") || "light",
      currentGrade: 2,
      points: 0,
      coins: 20,
      streakDays: 1,
      lastActiveDate: getTodayStr(),
      pinnedModules: []
    };
    saveLocalUserData(uid, fallback);
    return fallback;
  }, []);

  // Load children belonging to a parent
  const refreshFamilyChildren = useCallback(async (parentUid) => {
    if (!parentUid) return;
    const localCards = getSavedChildCards().filter(
      (c) => !c.parentUid || c.parentUid === parentUid
    );
    try {
      const q = query(collection(db, "users"), where("parentUid", "==", parentUid));
      const snap = await getDocs(q);
      const docs = [];
      snap.forEach((d) => {
        const cData = { uid: d.id, ...d.data() };
        docs.push(cData);
        saveLocalUserData(d.id, cData);
        saveChildCardLocally({
          uid: d.id,
          displayName: cData.displayName,
          username: cData.username || cData.displayName?.toLowerCase(),
          childAliasEmail: cData.email,
          avatar: cData.avatar || "🦁",
          currentGrade: cData.currentGrade || 2,
          parentUid: cData.parentUid
        });
      });
      setSavedChildren(getSavedChildCards());
      if (docs.length > 0) {
        setFamilyChildren(docs);
        setActiveChildForParent((prev) => prev || docs[0]);
        return;
      }
    } catch {
      // fallback to local cards
    }
    const hydrated = localCards.map((c) => loadLocalUserData(c.uid) || c);
    setFamilyChildren(hydrated);
    if (hydrated.length > 0) {
      setActiveChildForParent((prev) => prev || hydrated[0]);
    }
  }, []);

  useEffect(() => {
    // Check if there's an active demo session first
    const demoUid = sessionStorage.getItem(DEMO_SESSION_KEY);
    if (demoUid) {
      const demoProfile = loadLocalUserData(demoUid);
      if (demoProfile) {
        setUserProfile(demoProfile);
        if (demoProfile.role === "parent") {
          refreshFamilyChildren(demoProfile.uid);
        }
        setLoading(false);
        return;
      }
    }

    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const profile = await fetchOrInitUserProfile(fbUser);
        setUserProfile(profile);
        if (profile.role === "parent") {
          await refreshFamilyChildren(profile.uid);
        }
      } else {
        const currentDemo = sessionStorage.getItem(DEMO_SESSION_KEY);
        if (!currentDemo) {
          setUserProfile(null);
        }
      }
      setLoading(false);
    });
    return () => unsub();
  }, [fetchOrInitUserProfile, refreshFamilyChildren]);

  // Parent Sign-Up
  const registerParent = async (email, password, displayName) => {
    setAuthError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const uid = cred.user.uid;
      const familyCode = uid.slice(0, 6).toLowerCase();
      const profile = {
        uid,
        role: "parent",
        displayName: displayName.trim() || "Parent",
        email: email.trim(),
        parentUid: null,
        familyCode,
        preferredLang: localStorage.getItem("sansu_lang") || "ja",
        preferredTheme: localStorage.getItem("sansu_theme") || "light",
        createdAt: new Date().toISOString()
      };
      saveLocalUserData(uid, profile);
      try {
        await setDoc(doc(db, "users", uid), {
          ...profile,
          createdAt: serverTimestamp()
        });
      } catch {
        // non-blocking if firestore rules not published yet
      }
      setUserProfile(profile);
      return profile;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Parent Login
  const loginParent = async (email, password) => {
    setAuthError(null);
    sessionStorage.removeItem(DEMO_SESSION_KEY);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      const profile = await fetchOrInitUserProfile(cred.user);
      setUserProfile(profile);
      if (profile.role === "parent") {
        await refreshFamilyChildren(profile.uid);
      }
      return profile;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Create Child Account from Parent Dashboard using Secondary Firebase App
  const createChildAccount = async ({ displayName, username, pin, currentGrade, avatar = "🦊" }) => {
    setAuthError(null);
    if (!userProfile) throw new Error("Parent must be signed in");
    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!cleanUsername) throw new Error("Invalid username");
    // Firebase requires at least 6 characters for password; pad 4-5 digit PINs deterministically
    const formattedPassword = String(pin).length < 6 ? `sq_${pin}` : String(pin);
    const aliasEmail = generateChildAliasEmail(cleanUsername, userProfile.uid);

    let childUid = `child_${cleanUsername}_${userProfile.uid.slice(0, 6)}`;
    try {
      childUid = await createChildAuthAccount(aliasEmail, formattedPassword);
    } catch (err) {
      // If demo parent or Firebase Auth rejects duplicate, allow local creation if in demo mode
      if (!userProfile.isDemo && err.code !== "auth/email-already-in-use") {
        setAuthError(err.message);
        throw err;
      }
    }

    const childProfile = {
      uid: childUid,
      role: "child",
      displayName: displayName.trim(),
      username: cleanUsername,
      email: aliasEmail,
      avatar,
      pinHint: String(pin), // Stored locally for demo/fallback verification
      parentUid: userProfile.uid,
      familyCode: userProfile.familyCode || userProfile.uid.slice(0, 6).toLowerCase(),
      preferredLang: userProfile.preferredLang || "ja",
      preferredTheme: userProfile.preferredTheme || "light",
      currentGrade: Number(currentGrade) || 2,
      points: 0,
      coins: 20,
      streakDays: 1,
      lastActiveDate: getTodayStr(),
      pinnedModules: []
    };

    saveLocalUserData(childUid, childProfile);
    const updatedCards = saveChildCardLocally({
      uid: childUid,
      displayName: childProfile.displayName,
      username: cleanUsername,
      childAliasEmail: aliasEmail,
      avatar,
      currentGrade: childProfile.currentGrade,
      parentUid: userProfile.uid,
      pinHint: String(pin)
    });
    setSavedChildren(updatedCards);

    try {
      const { pinHint, ...firestoreSafe } = childProfile;
      await setDoc(doc(db, "users", childUid), {
        ...firestoreSafe,
        createdAt: serverTimestamp()
      });
    } catch {
      // non-blocking
    }

    await refreshFamilyChildren(userProfile.uid);
    return childProfile;
  };

  // Kid Login via Avatar Card or Family Code + Username + PIN
  const loginChildWithPin = async ({ childAliasEmail, familyCode, username, pin }) => {
    setAuthError(null);
    sessionStorage.removeItem(DEMO_SESSION_KEY);
    const emailToUse =
      childAliasEmail ||
      `${String(username).trim().toLowerCase().replace(/[^a-z0-9]/g, "")}.${String(familyCode)
        .trim()
        .toLowerCase()}@child.sansuquest.local`;

    const formattedPassword = String(pin).length < 6 ? `sq_${pin}` : String(pin);

    try {
      // Try real Firebase Auth first (both padded and raw PIN)
      let cred;
      try {
        cred = await signInWithEmailAndPassword(auth, emailToUse, formattedPassword);
      } catch {
        cred = await signInWithEmailAndPassword(auth, emailToUse, String(pin));
      }
      const profile = await fetchOrInitUserProfile(cred.user);
      saveChildCardLocally({
        uid: profile.uid,
        displayName: profile.displayName,
        username: profile.username || emailToUse.split(".")[0],
        childAliasEmail: emailToUse,
        avatar: profile.avatar || "🦊",
        currentGrade: profile.currentGrade || 2,
        parentUid: profile.parentUid
      });
      setSavedChildren(getSavedChildCards());
      setUserProfile(profile);
      return profile;
    } catch (err) {
      // Check local demo/saved child card fallback
      const matchingCard = getSavedChildCards().find(
        (c) => c.childAliasEmail === emailToUse && (!c.pinHint || c.pinHint === String(pin))
      );
      if (matchingCard) {
        const localProf = loadLocalUserData(matchingCard.uid) || {
          uid: matchingCard.uid,
          role: "child",
          displayName: matchingCard.displayName,
          username: matchingCard.username,
          email: matchingCard.childAliasEmail,
          avatar: matchingCard.avatar || "🦊",
          currentGrade: matchingCard.currentGrade || 2,
          points: 120,
          coins: 30,
          streakDays: 3,
          lastActiveDate: getTodayStr(),
          isDemo: true
        };
        saveLocalUserData(localProf.uid, localProf);
        sessionStorage.setItem(DEMO_SESSION_KEY, localProf.uid);
        setUserProfile(localProf);
        return localProf;
      }
      setAuthError(err.message);
      throw err;
    }
  };

  // Instant Demo Mode for 1-Click Testing (Child or Parent)
  const startDemoSession = async (role = "child", grade = 2) => {
    setAuthError(null);
    const demoChildUid = "demo_child_leo";
    const demoParentUid = "demo_parent_admin";

    let childData = loadLocalUserData(demoChildUid);
    if (!childData) {
      childData = {
        uid: demoChildUid,
        role: "child",
        displayName: "Leo / レオ",
        username: "leo",
        email: "leo.demopa@child.sansuquest.local",
        avatar: "🦁",
        pinHint: "1234",
        parentUid: demoParentUid,
        familyCode: "demopa",
        preferredLang: localStorage.getItem("sansu_lang") || "ja",
        preferredTheme: localStorage.getItem("sansu_theme") || "light",
        currentGrade: grade,
        points: 240,
        coins: 45,
        streakDays: 5,
        lastActiveDate: getTodayStr(),
        pinnedModules: ["G2_MULT_KUKU_12X12", "G2_HISSAN_ADD_SUB"],
        isDemo: true
      };
      saveLocalUserData(demoChildUid, childData);
      saveChildCardLocally({
        uid: demoChildUid,
        displayName: childData.displayName,
        username: "leo",
        childAliasEmail: childData.email,
        avatar: "🦁",
        currentGrade: grade,
        parentUid: demoParentUid,
        pinHint: "1234"
      });
      setSavedChildren(getSavedChildCards());
    }

    if (role === "child") {
      sessionStorage.setItem(DEMO_SESSION_KEY, demoChildUid);
      setUserProfile(childData);
      return childData;
    } else {
      let parentData = loadLocalUserData(demoParentUid);
      if (!parentData) {
        parentData = {
          uid: demoParentUid,
          role: "parent",
          displayName: "Parent Admin / 保護者",
          email: "parent@sansuquest.local",
          familyCode: "demopa",
          preferredLang: localStorage.getItem("sansu_lang") || "ja",
          preferredTheme: localStorage.getItem("sansu_theme") || "light",
          isDemo: true
        };
        saveLocalUserData(demoParentUid, parentData);
      }
      sessionStorage.setItem(DEMO_SESSION_KEY, demoParentUid);
      setUserProfile(parentData);
      setFamilyChildren([childData]);
      setActiveChildForParent(childData);
      return parentData;
    }
  };

  // Update active user profile (points, coins, grade, pins, etc.)
  const updateProfileData = useCallback(
    async (updates, targetUid = null) => {
      const uid = targetUid || userProfile?.uid;
      if (!uid) return;
      const merged = saveLocalUserData(uid, updates);
      if (!targetUid || targetUid === userProfile?.uid) {
        setUserProfile((prev) => (prev ? { ...prev, ...updates } : merged));
      }
      if (activeChildForParent?.uid === uid) {
        setActiveChildForParent((prev) => (prev ? { ...prev, ...updates } : merged));
      }
      setFamilyChildren((prev) =>
        prev.map((c) => (c.uid === uid ? { ...c, ...updates } : c))
      );
      try {
        await updateDoc(doc(db, "users", uid), updates);
      } catch {
        // non-blocking
      }
    },
    [userProfile, activeChildForParent]
  );

  const logout = async () => {
    sessionStorage.removeItem(DEMO_SESSION_KEY);
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
    setUserProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        userProfile,
        loading,
        authError,
        savedChildren,
        familyChildren,
        activeChildForParent,
        setActiveChildForParent,
        registerParent,
        loginParent,
        createChildAccount,
        loginChildWithPin,
        startDemoSession,
        updateProfileData,
        refreshFamilyChildren,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
