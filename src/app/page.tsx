import { GridShell } from "@/components/layout/GridShell";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ArchitectureProcessSection } from "@/components/sections/ArchitectureProcessSection";
import { ElevationCompareSection } from "@/components/sections/ElevationCompareSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ModelsGridSection } from "@/components/sections/ModelsGridSection";
import { MonolithFooterSection } from "@/components/sections/MonolithFooterSection";
import { PerformanceTelemetrySection } from "@/components/sections/PerformanceTelemetrySection";
import { ScopeConfiguratorSection } from "@/components/sections/ScopeConfiguratorSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-obsidian)] text-[var(--text-alabaster)]">
      <SiteHeader />
      <GridShell>
        {/* Solid z-10 curtain layer covering sticky footer on qualifying viewports */}
        <main className="relative z-10 bg-[var(--bg-obsidian)]">
          <HeroSection />
          <ElevationCompareSection />
          <ModelsGridSection />
          <PerformanceTelemetrySection />
          <ArchitectureProcessSection />
          <ScopeConfiguratorSection />
        </main>
        <MonolithFooterSection />
      </GridShell>
    </div>
  );
}
