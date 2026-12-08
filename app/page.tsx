import { TitleBadge } from "@/components/TitleBadge";
import { TeamSection } from "@/components/TeamSection";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-ink px-4 py-10 sm:px-6 md:h-dvh md:justify-center md:py-8">
      {/* Dev-doodle pattern, tinted with the site's lime accent. */}
      <div aria-hidden="true" className="element-backdrop pointer-events-none absolute inset-0" />
      {/* Vignette: lets the pattern read at the edges, keeps the centre calm. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.6)_45%,transparent_100%)]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-7 sm:gap-8">
        <Reveal>
          <TitleBadge label="Shordindu development team" />
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mx-auto max-w-xl text-center font-mono text-[0.7rem] uppercase leading-relaxed tracking-[0.18em] text-muted">
            The people behind the work — building thoughtful interfaces and the
            systems behind them.
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <TeamSection />
        </Reveal>

        <footer className="mt-auto flex flex-col items-center justify-between gap-2 border-t border-hairline pt-5 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Shordindu development team</p>
          <p>Dhaka · Bangladesh</p>
        </footer>
      </div>
    </main>
  );
}
