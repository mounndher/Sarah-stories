import { useState } from "react";
import Reveal from "./Reveal";
import { SARAH_PHOTO } from "../assets/sarahPhoto";

// Remplacer la photo : src/assets/sarah-hero.jpg (puis relancer le script de génération)
const PHOTO = SARAH_PHOTO;

export default function Hero() {
  const [imgOk, setImgOk] = useState(true);
  const showPhoto = imgOk;
  return (
    <section id="top" className="relative mx-auto w-full max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:pt-24 lg:pb-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Copy */}
        <div className="relative z-10">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-pink/30 bg-pink/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-pink-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />
              </svg>
              Stories qui convertissent
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-cream sm:text-6xl lg:text-[4.6rem]">
              Ton audience te <span className="accent">regarde</span>.
              <br />
              Elle ne t'achète <span className="accent">pas</span>.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-muted sm:text-xl">
              Je transforme tes stories en{" "}
              <span className="font-semibold text-cream">système de vente</span>, pas en contenu au feeling.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href="#booking"
                className="cta-glow inline-flex items-center justify-center gap-2 rounded-full bg-pink px-7 py-4 text-base font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Réserver mon appel
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <span className="text-sm text-cream-muted">
                Appel diagnostic · 30 min · sans engagement
              </span>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex items-center gap-3 text-xs text-cream-muted/80">
              <span className="h-px w-8 bg-pink/50" />
              <span className="font-serif text-sm italic text-cream-muted">La sniper des stories francophones</span>
            </div>
          </Reveal>
        </div>

        {/* Photo portrait */}
        <Reveal delay={250} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-ink-3 via-burgundy-2 to-ink">
            {/* decorative glow */}
            <div className="float-slow absolute -top-20 -right-20 h-64 w-64 rounded-full bg-pink/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-burgundy blur-3xl" />

            {showPhoto ? (
              <img
                src={PHOTO}
                alt="Sarah, stratège en stories Instagram"
                onError={() => setImgOk(false)}
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover object-[50%_22%]"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-pink/50 bg-ink/40">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FF5C9D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </div>
                <p className="text-xs font-medium tracking-[0.2em] text-cream-muted uppercase">Photo de Sarah</p>
                <p className="text-[11px] text-cream-muted/60">[Emplacement photo portrait — 4:5]</p>
              </div>
            )}

            {/* Gradient blend into the dark background */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-burgundy/20" />

            {/* overlay label */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="text-sm font-semibold text-cream">Sarah</p>
                <p className="text-xs text-cream-muted">@sarahsfalii</p>
              </div>
              <span className="rounded-full bg-pink/15 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-pink-2 uppercase">
                Stories
              </span>
            </div>
          </div>

          {/* Floating badge (decorative) */}
          <div className="absolute -left-4 top-6 hidden rounded-2xl border border-white/10 bg-ink-2/90 px-4 py-3 shadow-2xl backdrop-blur-md lg:-left-10 lg:block">
            <p className="text-[10px] tracking-[0.18em] text-cream-muted uppercase">Méthode</p>
            <p className="mt-1 text-sm font-semibold text-cream">
              Diagnostic → Séquence → <span className="accent">Chiffres</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
