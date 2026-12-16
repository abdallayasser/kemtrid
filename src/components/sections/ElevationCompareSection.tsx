import { SectionFrame } from "@/components/layout/GridShell";
import { TextEffect } from "@/components/motion/TextEffect";
import { ElevationSlider } from "@/components/elevation/ElevationSlider";
import { ELEVATION_COPY } from "@/content/site-copy";

export function ElevationCompareSection() {
  return (
    <SectionFrame
      id="elevation"
      eyebrow={ELEVATION_COPY.eyebrow}
      sectionIndex="02"
      blueprintSpec="PointerCapture Brass Blade · Simulated Throttled Load Race"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.02] text-[var(--text-alabaster)]">
            <TextEffect as="span">{ELEVATION_COPY.titleLead}</TextEffect>{" "}
            <span className="font-serif italic font-normal text-brass-sheen">
              {ELEVATION_COPY.titleAccent}
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-limestone)]">
            {ELEVATION_COPY.subtitle}
          </p>
        </div>
      </div>

      <ElevationSlider />
    </SectionFrame>
  );
}
