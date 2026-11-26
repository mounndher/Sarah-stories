import Reveal from "./Reveal";

export default function Problem() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-gradient-to-br from-burgundy-2/80 via-ink-2 to-ink px-6 py-14 sm:px-12 sm:py-20 lg:px-20">
        <div className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-pink/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-10 h-72 w-72 rounded-full bg-burgundy/60 blur-3xl" />

        <Reveal>
          <p className="text-xs font-semibold tracking-[0.22em] text-pink-2 uppercase">Le problème</p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-5 max-w-3xl text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl">
            T'as pas besoin qu'on t'explique que les stories{" "}
            <span className="accent">convertissent</span>.
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-cream-muted sm:text-2xl">
            Ton problème, c'est que tu les fais{" "}
            <span className="font-semibold text-cream">au feeling</span>.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-cream sm:text-2xl">
            Et une stratégie au feeling,{" "}
            <span className="accent text-2xl sm:text-3xl">c'est pas une stratégie.</span>
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              "Tu postes quand tu y penses.",
              "Tu vends quand tu oses.",
              "Tu mesures… rarement.",
            ].map((t, i) => (
              <div
                key={t}
                className="flex items-start gap-3 rounded-2xl border border-white/8 bg-ink/50 px-5 py-4 text-sm text-cream-muted"
              >
                <span className="mt-0.5 font-serif text-lg italic text-pink">0{i + 1}</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
