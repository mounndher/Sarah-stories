import Reveal from "./Reveal";

const cards = [1, 2, 3];

export default function Results() {
  return (
    <section id="resultats" className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-pink-2 uppercase">Résultats clients</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl">
              Elles ont arrêté le feeling.{" "}
              <span className="accent">Voici ce qui a changé.</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <p className="max-w-xs text-sm text-cream-muted">
            Témoignages et résultats réels à insérer — aucun chiffre n'est inventé sur cette démo.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {cards.map((i) => (
          <Reveal key={i} delay={120 * (i - 1)} className="h-full">
            <figure className="relative flex h-full flex-col rounded-3xl border border-white/8 bg-gradient-to-b from-ink-2 to-ink p-7 sm:p-8">
              <span className="font-serif text-5xl leading-none italic text-pink/60">“</span>
              <blockquote className="mt-2 flex-1">
                <p className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-3 text-sm leading-relaxed text-cream-muted italic">
                  [Témoignage réel à insérer]
                </p>
              </blockquote>

              <figcaption className="mt-7 border-t border-white/8 pt-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dashed border-pink/40 bg-ink text-xs font-semibold text-pink-2">
                    ?
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-cream">[Prénom / activité]</p>
                    <p className="text-xs text-cream-muted">[Résultat obtenu]</p>
                  </div>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
