import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Diagnostic de ton audience",
    text: "On regarde qui te suit vraiment, ce qu'ils attendent et pourquoi ils ne passent pas à l'achat. Pas d'hypothèses, des réponses.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
        <path d="M11 8v3l2 2" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Séquences de stories qui convertissent",
    text: "Des séquences construites avec une intention claire : attention, tension, preuve, offre. Chaque story a un rôle dans la vente.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="5" width="5" height="14" rx="1.5" />
        <rect x="9.5" y="5" width="5" height="14" rx="1.5" />
        <rect x="16" y="5" width="5" height="14" rx="1.5" />
        <path d="M5.5 9v6M12 9v6M18.5 9v6" opacity=".5" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Optimisation sur les chiffres",
    text: "Rétention, réponses, clics, ventes : on lit les données, on ajuste, on recommence. Ta stratégie s'améliore chaque semaine.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 19h16" />
        <path d="M6 16l4-5 3 3 5-7" />
        <path d="M18 7h-3M18 7v3" />
      </svg>
    ),
  },
];

export default function Method() {
  return (
    <section id="methode" className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.22em] text-pink-2 uppercase">La méthode</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-5 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl">
            Trois étapes. Zéro <span className="accent">feeling</span>.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-5 text-base leading-relaxed text-cream-muted sm:text-lg">
            Un système simple, répétable, et mesurable — pensé pour les créatrices et entrepreneures francophones.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={120 * i} className="h-full">
            <article className="group relative flex h-full flex-col rounded-3xl border border-white/8 bg-ink-2/80 p-7 transition-colors duration-300 hover:border-pink/40 sm:p-8">
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-pink/0 to-pink/0 transition duration-500 group-hover:from-pink/5" />
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-pink/30 bg-pink/10 text-pink-2 [&>svg]:h-6 [&>svg]:w-6">
                  {s.icon}
                </span>
                <span className="font-serif text-2xl italic text-cream-muted/50">{s.n}</span>
              </div>
              <h3 className="mt-7 text-xl font-bold tracking-tight text-cream">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-muted sm:text-[15px]">{s.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
