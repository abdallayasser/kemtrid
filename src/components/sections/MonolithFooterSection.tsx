"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { KemtridMark } from "@/components/brand/KemtridBrand";
import { Crosshair } from "@/components/layout/GridShell";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { FOOTER_COPY, NAV_SECTIONS, SITE_META } from "@/content/site-copy";
import { cn } from "@/lib/utils";

function formatZoneTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--:--";
  }
}

export function MonolithFooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const [curtainEnabled, setCurtainEnabled] = useState(false);
  const [clocks, setClocks] = useState<{ cet: string; eet: string }>({
    cet: "--:--:--",
    eet: "--:--:--",
  });

  // Live synchronized studio clocks (EU // CET and MENA // EET)
  useEffect(() => {
    const tick = () => {
      setClocks({
        cet: formatZoneTime("Europe/Berlin"),
        eet: formatZoneTime("Africa/Cairo"),
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Viewport-fit conditional curtain reveal: only sticky when footer fits cleanly inside viewport
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const evaluate = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isDesktop = window.innerWidth >= 1024;
      const height = footer.offsetHeight;
      const fitsViewport = height > 0 && height + 68 <= window.innerHeight;
      setCurtainEnabled(isDesktop && fitsViewport && !reduced);
    };

    evaluate();
    const ro = new ResizeObserver(evaluate);
    ro.observe(footer);
    window.addEventListener("resize", evaluate, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", evaluate);
    };
  }, []);

  // Subtle vertical parallax on full-bleed SVG wordmark when curtain opens
  useEffect(() => {
    const wordmark = wordmarkRef.current;
    if (!wordmark) return;
    if (!curtainEnabled) {
      wordmark.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const doc = document.documentElement;
      const remaining = Math.max(
        0,
        doc.scrollHeight - window.innerHeight - window.scrollY
      );
      const shift = Math.min(28, remaining * 0.06);
      wordmark.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [curtainEnabled]);

  return (
    <footer
      ref={footerRef}
      data-curtain-mode={curtainEnabled ? "sticky" : "static"}
      className={cn(
        "bg-[var(--bg-obsidian)] border-t border-[var(--border-grid)]",
        curtainEnabled ? "lg:sticky lg:bottom-0 lg:z-0" : "relative z-10"
      )}
    >
      <section
        id="contact"
        data-section-index="07"
        className="relative px-5 sm:px-8 lg:px-12 pt-14 sm:pt-16 pb-8"
      >
        <Crosshair className="absolute -top-[7px] -left-[5px]" />
        <Crosshair className="absolute -top-[7px] -right-[5px]" />

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-grid)] pb-3 mb-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              <ScrambleText text={FOOTER_COPY.eyebrow} />
            </span>
            <span className="blueprint-only items-center border border-[#C8A464]/45 bg-[#C8A464]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#C8A464]">
              {curtainEnabled
                ? "Curtain: Sticky z-0 (Viewport Fit Verified)"
                : "Curtain: Safe Static Fallback"}
            </span>
          </div>

          <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-limestone)] tabular-nums-strict">
            <span data-testid="clock-cet">{`EU // CET ${clocks.cet}`}</span>
            <span data-testid="clock-eet" className="hidden sm:inline">
              {`MENA // EET ${clocks.eet}`}
            </span>
            <span>07 / 07</span>
          </div>
        </div>

        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-[var(--border-grid)]">
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-3">
                <KemtridMark monochrome className="h-5 w-auto" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-limestone)]">
                  {SITE_META.location}
                </span>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-limestone)]">
                {FOOTER_COPY.statement}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton radius={10}>
                <a
                  href="#scope"
                  data-cursor="configure"
                  className="inline-flex items-center gap-2 border border-[var(--accent-brass)] bg-[var(--accent-brass)] px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--bg-obsidian)] hover:bg-[var(--text-alabaster)] hover:border-[var(--text-alabaster)] transition-colors"
                >
                  <span>Initiate Founding Sprint</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MagneticButton>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 border border-[var(--border-grid-strong)] bg-[var(--bg-silt)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-alabaster)] hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)] transition-colors"
              >
                <span>{SITE_META.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Kemtrid Continuity Retainer Panel */}
          <div className="optical-border-card lg:col-span-4 border border-[var(--border-grid)] bg-[var(--bg-silt)] p-5 flex flex-col justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                {FOOTER_COPY.continuityBadge}
              </span>
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[var(--text-alabaster)]">
                  {SITE_META.continuity.name}
                </h3>
                <span className="font-mono text-sm font-semibold text-[var(--accent-brass)] tabular-nums-strict">
                  {SITE_META.continuity.priceLabel}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-limestone)]">
                {SITE_META.continuity.description}
              </p>
            </div>
            <div className="border-t border-[var(--border-grid)] pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-limestone)]">
              NO LONG-TERM LOCK-IN // CANCEL ANY CYCLE
            </div>
          </div>

          {/* Index Links */}
          <div className="optical-border-card lg:col-span-3 border border-[var(--border-grid)] bg-[var(--bg-silt)] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)] mb-2.5">
              SECTION INDEX
            </div>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-1.5">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-limestone)] hover:text-[var(--accent-brass)] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span>{item.index}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Edge-to-Edge Monumental SVG Wordmark */}
        <div className="py-5 sm:py-6 overflow-hidden select-none">
          <div ref={wordmarkRef} className="will-change-transform">
            <svg
              viewBox="0 0 1200 170"
              className="w-full h-auto block"
              aria-hidden="true"
            >
              <text
                x="600"
                y="142"
                textAnchor="middle"
                fill="rgba(243, 240, 232, 0.085)"
                fontFamily="var(--font-display)"
                fontSize="162"
                fontWeight="600"
                letterSpacing="26"
              >
                KEMTRID
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom Copyright Rail */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[var(--border-grid)] pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
          <span>{FOOTER_COPY.copyright}</span>
          <span>EUR (€) PRODUCTIZED SYSTEMS // 95+ LIGHTHOUSE FLOOR</span>
        </div>
      </section>
    </footer>
  );
}
