import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { BlueprintOverlay } from "@/components/layout/BlueprintOverlay";
import { BasaltGrainOverlay } from "@/components/motion/BasaltGrainOverlay";
import { DatumPreloader } from "@/components/motion/DatumPreloader";
import { OpticalGridEngine } from "@/components/motion/OpticalGridEngine";
import { PrecisionCursor } from "@/components/motion/PrecisionCursor";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { AcousticsProvider } from "@/components/providers/AcousticsProvider";
import { BlueprintProvider } from "@/components/providers/BlueprintProvider";
import { ConfiguratorProvider } from "@/components/providers/ConfiguratorProvider";
import { buildJsonLdGraph, SITE_METADATA } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = SITE_METADATA;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = buildJsonLdGraph();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--bg-obsidian)] text-[var(--text-alabaster)] selection:bg-[#C8A464]/30 selection:text-[#F3F0E8]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AcousticsProvider>
          <BlueprintProvider>
            <SmoothScrollProvider>
              <ConfiguratorProvider>
                <DatumPreloader />
                <BasaltGrainOverlay />
                <OpticalGridEngine />
                <PrecisionCursor />
                <BlueprintOverlay />
                {children}
              </ConfiguratorProvider>
            </SmoothScrollProvider>
          </BlueprintProvider>
        </AcousticsProvider>
      </body>
    </html>
  );
}
