"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { acoustics } from "@/lib/acoustics";

interface AcousticsContextValue {
  sfxEnabled: boolean;
  toggleSfx: () => void;
}

const AcousticsContext = createContext<AcousticsContextValue>({
  sfxEnabled: false,
  toggleSfx: () => {},
});

export function AcousticsProvider({ children }: { children: ReactNode }) {
  const [sfxEnabled, setSfxEnabled] = useState(false);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      acoustics.setEnabled(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      sfxEnabled,
      toggleSfx,
    }),
    [sfxEnabled, toggleSfx]
  );

  return (
    <AcousticsContext.Provider value={value}>
      {children}
    </AcousticsContext.Provider>
  );
}

export function useAcoustics() {
  return useContext(AcousticsContext);
}
