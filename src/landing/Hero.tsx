import { ArrowRight } from "lucide-react";
import instructorHero from "@/assets/foto-hero.jpg";
import { LANDING_CONTENT } from "@/constants/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pt-28 pb-20 md:pt-36 md:pb-28"
    >
      <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-[999px] bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-[999px] bg-navy/5 blur-3xl" />
      <div className="container-lux grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="rise-in">
          <span className="eyebrow">
            <span className="h-px w-6 bg-gold" />{" "}
            Formação para Assessoras de Eventos
          </span>
          
          <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-navy-deep md:text-6xl">
            Transforme sua paixão por eventos em uma <span className="text-gold">carreira de excelência</span>
          </h1>
          
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/70">
            Aprenda a planejar, liderar e entregar eventos memoráveis com confiança, mesmo começando do zero. 
            Formamos assessoras que criam experiências únicas e constroem carreira sólida e rentável.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={LANDING_CONTENT.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold hover:[&]:btn-gold-hover text-lg px-10 py-4"
            >
              Quero começar minha formação
              <ArrowRight className="h-5 w-5 ml-2" />
            </a>
            
            <a href="#pilares" className="btn-outline-navy hover:bg-navy/5 text-base">
              Conhecer o Método C.A.T.I.V.A™
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-navy/80 sm:max-w-xl">
            <li className="flex items-center gap-2">
              <span className="text-gold">•</span>
              Comece do zero, sem experiência
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold">•</span>
              Consiga seus primeiros clientes
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold">•</span>
              Aprenda a precificar com confiança
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold">•</span>
              Crie eventos que geram memórias afetivas
            </li>
          </ul>
        </div>

        <div className="relative rise-in [animation-delay:150ms]">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-gold/25 via-transparent to-navy/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-[var(--shadow-luxe)] ring-1 ring-navy/10">
            <img
              src={instructorHero}
              alt="Franciele - Instrutora da Cativa Eventos"
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}