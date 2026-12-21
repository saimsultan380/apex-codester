import { HeroActions } from "@/components/hero/hero-actions";
import { HeroCanvas } from "@/components/hero/hero-canvas";
import { HeroMotion } from "@/components/hero/hero-motion";
import { SplitLines } from "@/components/hero/split-lines";
import { TechShowcase } from "@/components/hero/tech-showcase";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section className="relative flex min-h-svh lg:h-svh lg:max-h-svh flex-col justify-between overflow-hidden border-b border-border px-5 pt-20 pb-4 sm:pt-22 sm:pb-6 md:px-10 md:pt-24 md:pb-8">
      {/* Dynamic 3D Particle Orb & Ambient Studio Lighting */}
      <HeroCanvas />

      {/* Hero Choreographed Motion */}
      <HeroMotion>
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
          {/* Main Hero Stage: Left Content + Right 3D Spatial Canvas */}
          <div className="my-auto grid items-center gap-8 py-2 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10 xl:gap-16">
            {/* Left Column: Eyebrow, Headline, Value Prop, CTAs & Social Proof */}
            <div className="flex flex-col items-start justify-center">
              {/* Studio Availability Pill Badge */}
              <div data-hero className="mb-4 sm:mb-5">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e1016]/80 px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-data opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-data" />
                  </span>
                  <span className="text-[0.68rem] font-medium tracking-[0.16em] text-white/90 uppercase sm:text-xs">
                    {hero.eyebrow}
                  </span>
                </div>
              </div>

              {/* Grand Typographic Headline */}
              <div>
                <SplitLines />
              </div>

              {/* Value Proposition Subcopy */}
              <p
                data-hero
                className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:mt-5 sm:text-base md:text-lg font-normal"
              >
                {hero.sub}
              </p>

              {/* Action Buttons & Founder Social Proof */}
              <div data-hero className="w-full">
                <HeroActions />
              </div>
            </div>

            {/* Right Column: Animated Technology Stack Showcase */}
            <div data-hero className="flex w-full flex-col items-center justify-center lg:items-end">
              <TechShowcase />
            </div>
          </div>
        </div>
      </HeroMotion>
    </section>
  );
}
