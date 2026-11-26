import Reveal from "./Reveal";
import { SARAH_PHOTO } from "../assets/sarahPhoto";

export default function About() {
  return (
    <section id="apropos" className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Visual */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-tr from-burgundy-2 via-ink-3 to-ink">
            <div className="float-slow absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-pink/25 blur-3xl" />
            <img
              src={SARAH_PHOTO}
              alt="Sarah — la sniper des stories francophones"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-burgundy/30 via-transparent to-pink/15 mix-blend-soft-light" />
            <div className="absolute top-5 left-5 rounded-full bg-ink/70 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-pink-2 uppercase backdrop-blur-md">
              À propos
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-pink-2 uppercase">À propos</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl leading-[1.12] font-bold tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl">
              J'ai refusé d'être millionnaire pendant{" "}
              <span className="accent">7 ans</span>.
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-7 space-y-4 text-base leading-relaxed text-cream-muted sm:text-lg">
              <p className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-3 italic">
                [Histoire de Sarah à insérer — paragraphe 1 : le déclic, le refus, ce qu'elle a compris sur la vente
                en stories.]
              </p>
              <p className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-3 italic">
                [Paragraphe 2 : pourquoi « la sniper des stories francophones », pour qui elle travaille aujourd'hui,
                et ce qu'elle refuse encore.]
              </p>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://instagram.com/sarahsfalii"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-cream transition hover:border-pink/60 hover:bg-pink/10"
              >
                <InstagramIcon />
                @sarahsfalii
              </a>
              <span className="text-sm text-cream-muted">— Sarah, la sniper des stories francophones</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}
