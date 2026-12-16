"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { acoustics } from "@/lib/acoustics";

export type StudioMode = "flagship" | "blueprint";

interface BlueprintContextValue {
  mode: StudioMode;
  setMode: (mode: StudioMode) => void;
  toggleMode: () => void;
}

const BlueprintContext = createContext<BlueprintContextValue>({
  mode: "flagship",
  setMode: () => {},
  toggleMode: () => {},
});

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  ) {
    return true;
  }
  return Boolean(target.closest("input, textarea, select, [contenteditable]"));
}

export function BlueprintProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<StudioMode>("flagship");

  const applyMode = useCallback((next: StudioMode) => {
    const commit = () => {
      setModeState(next);
      document.documentElement.dataset.mode = next;
    };

    acoustics.playModeSwitch();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (!reduced && typeof docWithVT.startViewTransition === "function") {
      docWithVT.startViewTransition(commit);
    } else {
      commit();
    }
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => {
      const next: StudioMode = prev === "flagship" ? "blueprint" : "flagship";
      document.documentElement.dataset.mode = next;
      acoustics.playModeSwitch();
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;
      if (e.key === "b" || e.key === "B") {
        e.preventDefault();
        toggleMode();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleMode]);

  const value = useMemo(
    () => ({
      mode,
      setMode: applyMode,
      toggleMode,
    }),
    [mode, applyMode, toggleMode]
  );

  return (
    <BlueprintContext.Provider value={value}>
      {children}
    </BlueprintContext.Provider>
  );
}

export function useBlueprint() {
  return useContext(BlueprintContext);
}
