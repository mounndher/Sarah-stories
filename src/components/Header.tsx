export default function Header() {
  return (
    <>
      {/* Demo badge */}
      <div className="fixed top-3 left-1/2 z-40 -translate-x-1/2">
        <span className="inline-flex items-center gap-2 rounded-full border border-pink/40 bg-ink/80 px-3 py-1 text-[11px] font-medium tracking-wide text-cream-muted uppercase backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pink" />
          Aperçu de démonstration
        </span>
      </div>

      <header className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-14 sm:px-8 sm:pt-16">
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink to-burgundy text-xs font-bold text-white">
            S
          </span>
          <span className="text-cream">sarah</span>
          <span className="text-cream-muted">/ stories</span>
        </a>
        <a
          href="#booking"
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-cream transition hover:border-pink/60 hover:bg-pink/10 sm:text-sm"
        >
          Réserver un appel
        </a>
      </header>
    </>
  );
}
