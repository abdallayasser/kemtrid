"use client";

import { useEffect, useState } from "react";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { KemtridLockup } from "@/components/brand/KemtridBrand";
import { useAcoustics } from "@/components/providers/AcousticsProvider";
import { useBlueprint } from "@/components/providers/BlueprintProvider";
import { NAV_SECTIONS } from "@/content/site-copy";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [activeIndex, setActiveIndex] = useState("01");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { mode, setMode } = useBlueprint();
  const { sfxEnabled, toggleSfx } = useAcoustics();

  useEffect(() => {
    const updateScrollState = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("section[data-section-index]")
      );
      const triggerLine = window.innerHeight * 0.35;
      let current = "01";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = sec.dataset.sectionIndex || current;
        }
      }
      setActiveIndex(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-grid)] bg-[var(--bg-obsidian)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 border-x border-[var(--border-grid)] px-5 sm:px-8 lg:px-10">
        <a
          href="#overview"
          aria-label="Kemtrid home"
          className="flex items-center shrink-0 focus-visible:outline-offset-4"
        >
          <KemtridLockup />
        </a>

        {/* Desktop Anchor Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {NAV_SECTIONS.slice(1, 6).map((item) => {
            const isActive = item.index === activeIndex;
            return (
              <a
                key={item.id}
                href={item.href}
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.15em] transition-colors py-1 whitespace-nowrap",
                  isActive
                    ? "text-[var(--accent-brass)]"
                    : "text-[var(--text-limestone)] hover:text-[var(--text-alabaster)]"
                )}
              >
                <span className="mr-1 opacity-60">{item.index}</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Flagship/Blueprint Toggle + SFX Toggle + Section Index + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* [ FLAGSHIP | BLUEPRINT ] Precision Toggle */}
          <div
            role="group"
            aria-label="View mode toggle (Keyboard shortcut: B)"
            data-testid="blueprint-toggle"
            className="hidden md:inline-flex items-center border border-[var(--border-grid)] bg-[var(--bg-silt)] p-0.5 font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            <button
              type="button"
              onClick={() => setMode("flagship")}
              aria-pressed={mode === "flagship"}
              className={cn(
                "px-2.5 py-1 transition-colors cursor-pointer",
                mode === "flagship"
                  ? "bg-[var(--text-alabaster)] text-[var(--bg-obsidian)] font-medium"
                  : "text-[var(--text-limestone)] hover:text-[var(--text-alabaster)]"
              )}
            >
              FLAGSHIP
            </button>
            <button
              type="button"
              onClick={() => setMode("blueprint")}
              aria-pressed={mode === "blueprint"}
              className={cn(
                "px-2.5 py-1 transition-colors cursor-pointer",
                mode === "blueprint"
                  ? "bg-[var(--accent-brass)] text-[var(--bg-obsidian)] font-medium"
                  : "text-[var(--text-limestone)] hover:text-[var(--text-alabaster)]"
              )}
            >
              BLUEPRINT
            </button>
          </div>

          {/* Muted-by-Default Micro-Acoustics Toggle */}
          <button
            type="button"
            onClick={toggleSfx}
            data-testid="sfx-toggle"
            aria-pressed={sfxEnabled}
            aria-label={sfxEnabled ? "Mute mechanical acoustics" : "Enable mechanical acoustics"}
            className={cn(
              "hidden sm:inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer",
              sfxEnabled
                ? "border-[var(--accent-brass)] bg-[var(--accent-brass)]/15 text-[var(--accent-brass)]"
                : "border-[var(--border-grid)] bg-[var(--bg-silt)] text-[var(--text-limestone)] hover:text-[var(--text-alabaster)]"
            )}
          >
            {sfxEnabled ? (
              <Volume2 className="h-3 w-3" />
            ) : (
              <VolumeX className="h-3 w-3" />
            )}
            <span>{sfxEnabled ? "SFX: ON" : "SFX: OFF"}</span>
          </button>

          <div className="hidden 2xl:flex items-center gap-2 border border-[var(--border-grid)] bg-[var(--bg-silt)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)] tabular-nums-strict">
            <span className="h-1.5 w-1.5 bg-[var(--accent-brass)]" />
            <span>SEC {activeIndex} / 07</span>
          </div>

          <a
            href="#scope"
            data-cursor="configure"
            className="hidden sm:inline-flex items-center border border-[var(--accent-brass)] bg-[var(--accent-brass)] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--bg-obsidian)] transition-colors hover:bg-[var(--text-alabaster)] hover:border-[var(--text-alabaster)] whitespace-nowrap"
          >
            Configure Sprint
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden h-9 w-9 border border-[var(--border-grid)] bg-[var(--bg-silt)] flex items-center justify-center text-[var(--text-alabaster)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-5 py-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center border border-[var(--border-grid)] bg-[var(--bg-silt)] p-0.5 font-mono text-[10px] uppercase tracking-[0.14em]">
              <button
                type="button"
                onClick={() => setMode("flagship")}
                className={cn(
                  "px-2.5 py-1 cursor-pointer",
                  mode === "flagship"
                    ? "bg-[var(--text-alabaster)] text-[var(--bg-obsidian)] font-medium"
                    : "text-[var(--text-limestone)]"
                )}
              >
                FLAGSHIP
              </button>
              <button
                type="button"
                onClick={() => setMode("blueprint")}
                className={cn(
                  "px-2.5 py-1 cursor-pointer",
                  mode === "blueprint"
                    ? "bg-[var(--accent-brass)] text-[var(--bg-obsidian)] font-medium"
                    : "text-[var(--text-limestone)]"
                )}
              >
                BLUEPRINT
              </button>
            </div>

            <button
              type="button"
              onClick={toggleSfx}
              className="inline-flex items-center gap-1.5 border border-[var(--border-grid)] bg-[var(--bg-silt)] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-limestone)] cursor-pointer"
            >
              {sfxEnabled ? (
                <Volume2 className="h-3 w-3 text-[var(--accent-brass)]" />
              ) : (
                <VolumeX className="h-3 w-3" />
              )}
              <span>{sfxEnabled ? "SFX: ON" : "SFX: OFF"}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "border border-[var(--border-grid)] bg-[var(--bg-silt)] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em]",
                  item.index === activeIndex
                    ? "border-[var(--accent-brass)] text-[var(--accent-brass)]"
                    : "text-[var(--text-alabaster)]"
                )}
              >
                {`${item.index} // ${item.label}`}
              </a>
            ))}
          </div>
          <a
            href="#scope"
            onClick={() => setMobileOpen(false)}
            className="block w-full border border-[var(--accent-brass)] bg-[var(--accent-brass)] py-3 text-center font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--bg-obsidian)]"
          >
            Configure Your Sprint
          </a>
        </nav>
      ) : null}

      {/* Bottom 1px Burnished Brass Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-[var(--accent-brass)] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
