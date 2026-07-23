import { ArrowRight, Heart } from "lucide-react";
import { LANDING_CONTENT } from "@/constants/content";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-cream section-pad">

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--gold-soft)_0%,_transparent_60%)] opacity-30" />

      <div className="container-lux relative text-center">

        <Heart
          className="mx-auto h-10 w-10 text-gold"
          strokeWidth={1.3}
        />

        <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl md:text-5xl">

          A transformação da sua carreira{" "}

          <span className="italic text-gold">
            começa hoje
          </span>.

        </h2>


        <a
          href={LANDING_CONTENT.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold hover:[&]:btn-gold-hover mt-10 inline-flex items-center gap-2"
        >

          Quero me tornar uma Assessora de Eventos de sucesso

          <ArrowRight className="h-4 w-4" />

        </a>

      </div>

    </section>
  );
}