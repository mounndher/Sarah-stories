import { useState } from "react";
import Reveal from "./Reveal";
import { cn } from "../utils/cn";

const faqs = [
  {
    q: "C'est pour qui, concrètement ?",
    a: "Pour les entrepreneures, coachs, créatrices et prestataires francophones qui ont déjà une audience sur Instagram (même petite) et une offre à vendre — mais dont les stories ne génèrent pas de ventes régulières.",
  },
  {
    q: "Je n'ai pas une grosse audience, ça marche quand même ?",
    a: "Oui. La méthode ne repose pas sur la taille de ton audience mais sur la qualité de tes séquences et la lecture de tes chiffres. On travaille avec ce que tu as, pas avec ce que tu rêves d'avoir.",
  },
  {
    q: "Comment se passe l'appel diagnostic ?",
    a: "30 minutes en visio. Tu me montres tes stories récentes, on regarde ensemble tes statistiques, et je te dis précisément où ça bloque. À la fin, tu sais si on travaille ensemble — et sinon, tu repars avec un diagnostic clair.",
  },
  {
    q: "Est-ce que tu crées les stories à ma place ?",
    a: "Non, je t'apprends un système que tu maîtrises. Tu restes la voix de ton compte. Je construis la stratégie, les séquences et les repères chiffrés ; toi, tu exécutes avec une méthode — plus jamais au feeling.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-pink-2 uppercase">FAQ</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl leading-[1.12] font-bold tracking-[-0.02em] text-cream sm:text-4xl">
              Les questions qu'on me pose{" "}
              <span className="accent">avant l'appel</span>.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-sm leading-relaxed text-cream-muted sm:text-base">
              Une autre question ? Écris-moi en DM sur Instagram, je réponds moi-même.
            </p>
          </Reveal>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={80 * i}>
                <div
                  className={cn(
                    "rounded-2xl border bg-ink-2/70 transition-colors",
                    isOpen ? "border-pink/40" : "border-white/8 hover:border-white/20"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-base font-semibold text-cream sm:text-lg">{f.q}</span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-300",
                        isOpen ? "rotate-45 border-pink bg-pink text-white" : "border-white/15 text-cream-muted"
                      )}
                      aria-hidden
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-cream-muted sm:px-6 sm:text-[15px]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
