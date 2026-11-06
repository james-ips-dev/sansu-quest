// /src/context/SoundContext.jsx
import React, { createContext, useContext, useState, useCallback, useRef } from "react";

const SoundContext = createContext(null);

export function SoundProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem("sansu_sound");
      return saved !== "off";
    } catch {
      return true;
    }
  });

  const audioCtxRef = useRef(null);

  const getCtx = useCallback(() => {
    if (!soundEnabled) return null;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtxRef.current = new AudioContextClass();
        }
      }
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, [soundEnabled]);

  const playTone = useCallback(
    (freq, duration = 0.1, type = "sine", delay = 0, volume = 0.12) => {
      const ctx = getCtx();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

        gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + duration);
      } catch {
        // ignore audio errors
      }
    },
    [getCtx]
  );

  const playClick = useCallback(() => {
    playTone(520, 0.05, "triangle", 0, 0.08);
  }, [playTone]);

  const playPop = useCallback(() => {
    playTone(680, 0.07, "sine", 0, 0.1);
  }, [playTone]);

  const playCorrect = useCallback(() => {
    playTone(523.25, 0.12, "triangle", 0, 0.14); // C5
    playTone(659.25, 0.12, "triangle", 0.09, 0.14); // E5
    playTone(783.99, 0.15, "triangle", 0.18, 0.15); // G5
    playTone(1046.5, 0.28, "sine", 0.27, 0.16); // C6
  }, [playTone]);

  const playWrong = useCallback(() => {
    playTone(280, 0.16, "sawtooth", 0, 0.09);
    playTone(220, 0.25, "sawtooth", 0.14, 0.09);
  }, [playTone]);

  const playFever = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => playTone(n, 0.14, "triangle", idx * 0.07, 0.15));
  }, [playTone]);

  const playStickerUnlock = useCallback(() => {
    const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51];
    notes.forEach((n, idx) => playTone(n, 0.18, "sine", idx * 0.08, 0.15));
  }, [playTone]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("sansu_sound", next ? "on" : "off");
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <SoundContext.Provider
      value={{
        soundEnabled,
        toggleSound,
        playClick,
        playPop,
        playCorrect,
        playWrong,
        playFever,
        playStickerUnlock
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used within a SoundProvider");
  return ctx;
}
