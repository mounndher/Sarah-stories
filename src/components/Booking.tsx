import Reveal from "./Reveal";

// Lien Cal.com réel de Sarah
const CAL_LINK = "https://cal.com/sarah-sfalii";
const CAL_EMBED_SRC = `${CAL_LINK}?embed=true&theme=dark`;

export default function Booking() {
  return (
    <section id="booking" className="relative mx-auto w-full max-w-6xl scroll-mt-16 px-5 py-20 sm:px-8 lg:py-28">
      <div className="relative overflow-hidden rounded-[2rem] border border-pink/20 bg-gradient-to-b from-burgundy-2/70 via-ink-2 to-ink p-6 sm:p-10 lg:p-14">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-pink/15 blur-3xl" />

        <div className="relative mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-pink-2 uppercase">Réserver un appel</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl leading-[1.12] font-bold tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl">
              On regarde tes stories.{" "}
              <span className="accent">Ensemble.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-base leading-relaxed text-cream-muted sm:text-lg">
              30 minutes pour diagnostiquer ce qui bloque entre ton audience et ta vente. Choisis un créneau ci-dessous.
            </p>
          </Reveal>
        </div>

        {/* Cal.com inline embed */}
        <Reveal delay={250} className="relative mt-10">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-ink shadow-[0_30px_80px_-30px_rgba(255,31,122,0.35)]">
            <div className="flex items-center justify-between border-b border-white/8 px-4 py-3 text-xs text-cream-muted">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-pink" />
                Calendrier Cal.com
              </span>
              <code className="truncate rounded bg-white/5 px-2 py-0.5 text-[10px] text-cream-muted/80">
                {CAL_EMBED_SRC}
              </code>
            </div>
            <iframe
              title="Réserver un appel avec Sarah — Cal.com"
              src={CAL_EMBED_SRC}
              loading="lazy"
              className="block h-[640px] w-full bg-ink sm:h-[700px]"
              style={{ border: 0, colorScheme: "dark" }}
              allow="payment"
            />
          </div>
        </Reveal>

        {/* Fallback */}
        <Reveal delay={300} className="relative mt-8 text-center">
          <p className="text-sm text-cream-muted">Le calendrier ne s'affiche pas ?</p>
          <a
            href={CAL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-glow mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-pink px-7 py-4 text-base font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Ouvrir le calendrier
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
