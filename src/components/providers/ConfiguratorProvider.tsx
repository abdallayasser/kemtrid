"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  calculateScopeEstimate,
  type AddonId,
  type ModelId,
  type PricingTier,
  type ScopeEstimate,
} from "@/lib/configurator-math";

interface ConfiguratorContextValue {
  modelId: ModelId;
  setModelId: (id: ModelId) => void;
  pricingTier: PricingTier;
  setPricingTier: (tier: PricingTier) => void;
  selectedAddonIds: AddonId[];
  toggleAddon: (id: AddonId) => void;
  setSelectedAddonIds: (ids: AddonId[]) => void;
  estimate: ScopeEstimate;
  selectModelAndJump: (id: ModelId) => void;
}

const ConfiguratorContext = createContext<ConfiguratorContextValue | null>(
  null
);

export function ConfiguratorProvider({ children }: { children: ReactNode }) {
  const [modelId, setModelId] = useState<ModelId>("model-01");
  const [pricingTier, setPricingTier] = useState<PricingTier>("founding");
  const [selectedAddonIds, setSelectedAddonIds] = useState<AddonId[]>([]);

  const toggleAddon = useCallback((id: AddonId) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const selectModelAndJump = useCallback((id: ModelId) => {
    setModelId(id);
    const scopeEl = document.getElementById("scope");
    if (scopeEl) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      scopeEl.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
  }, []);

  const estimate = useMemo(
    () => calculateScopeEstimate(modelId, pricingTier, selectedAddonIds),
    [modelId, pricingTier, selectedAddonIds]
  );

  const value = useMemo(
    () => ({
      modelId,
      setModelId,
      pricingTier,
      setPricingTier,
      selectedAddonIds,
      toggleAddon,
      setSelectedAddonIds,
      estimate,
      selectModelAndJump,
    }),
    [
      modelId,
      pricingTier,
      selectedAddonIds,
      toggleAddon,
      estimate,
      selectModelAndJump,
    ]
  );

  return (
    <ConfiguratorContext.Provider value={value}>
      {children}
    </ConfiguratorContext.Provider>
  );
}

export function useConfigurator(): ConfiguratorContextValue {
  const ctx = useContext(ConfiguratorContext);
  if (!ctx) {
    throw new Error(
      "useConfigurator must be used within a ConfiguratorProvider"
    );
  }
  return ctx;
}
