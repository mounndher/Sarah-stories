import { InstagramIcon } from "./About";

export default function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-6xl px-5 pt-10 pb-12 sm:px-8">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-pink/40 to-transparent" />
      <div className="mt-8 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm font-semibold text-cream">
            Sarah <span className="font-serif font-medium italic text-pink">· la sniper des stories francophones</span>
          </p>
          <p className="mt-1 text-xs text-cream-muted">
            © {new Date().getFullYear()} — Aperçu de démonstration. Tous droits réservés.
          </p>
        </div>
        <a
          href="https://instagram.com/sarahsfalii"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-cream transition hover:border-pink/60 hover:bg-pink/10"
        >
          <InstagramIcon />
          @sarahsfalii
        </a>
      </div>
    </footer>
  );
}
