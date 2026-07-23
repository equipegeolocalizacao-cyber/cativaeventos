import {
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Clock,
} from "lucide-react";

import { LANDING_CONTENT } from "@/constants/content";

export default function BuyCTA() {
  return (
    <section
      id="comprar"
      className="section-pad bg-gradient-to-br from-navy-deep via-navy to-navy-deep text-cream"
    >
      <div className="container-lux">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-gold/30 bg-white/5 p-10 text-center backdrop-blur md:p-16">

          <span className="eyebrow">
            Sua vez
          </span>

          <h2 className="mt-4 font-display text-3xl text-cream md:text-5xl">
            Sua próxima grande oportunidade começa{" "}
            <span className="italic text-gold">
              hoje
            </span>.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-cream/80">
            Chega de adiar a carreira que você merece.
            Comece agora mesmo com acesso imediato e 100% seguro.
          </p>

          <a
            href={LANDING_CONTENT.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold hover:[&]:btn-gold-hover mt-10 inline-flex items-center gap-2"
          >
            Garantir minha vaga
            <ArrowRight className="h-4 w-4" />
          </a>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-cream/70">

            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold" />
              Pagamento 100% seguro
            </span>

            <span className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-gold" />
              Liberação imediata
            </span>

            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold" />
              Acesso de 12 meses
            </span>

          </div>
        </div>
      </div>
    </section>
  );
}