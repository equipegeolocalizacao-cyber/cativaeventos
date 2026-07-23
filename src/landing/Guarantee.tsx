import { ShieldCheck } from "lucide-react";

import { LANDING_CONTENT } from "@/constants/content";

export default function Guarantee() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-lux">

        <div className="mx-auto grid max-w-5xl gap-10 rounded-[2rem] border border-gold/40 bg-white p-10 shadow-[var(--shadow-soft)] md:grid-cols-[auto_1fr] md:items-center md:p-14">

          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-navy">
            <ShieldCheck
              className="h-14 w-14"
              strokeWidth={1.3}
            />
          </div>

          <div>

            <span className="eyebrow">
              Garantia Incondicional
            </span>

            <h2 className="mt-3 font-display text-2xl md:text-4xl">
              Você tem{" "}
              <span className="text-gold">
                {LANDING_CONTENT.garantiaDias} dias
              </span>{" "}
              para experimentar sem risco.
            </h2>

            <p className="mt-4 text-navy/75 leading-relaxed">
              Se dentro do período de {LANDING_CONTENT.garantiaDias}
              dias você sentir que o curso não é para você,
              basta solicitar o reembolso por e-mail.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}