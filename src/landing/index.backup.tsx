import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldCheck,
  Clock,
  CreditCard,
  Instagram,
  MessageCircle,
  Mail,
  ArrowRight,
  Heart,
  MousePointerClick,
  Check,
} from "lucide-react";

// Importação das fotos reais da Franciele na pasta assets
import instructorHero from "@/assets/foto-hero.jpg";
import instructor1 from "@/assets/foto-1.jpg";
import instructor2 from "@/assets/foto-2.jpg";
import instructor3 from "@/assets/foto-hero.jpg"; // Reutilizando a foto 1 temporariamente como terceira imagem

import { LANDING_CONTENT } from "@/constants/content";

export const Route = createFileRoute("/index/backup")({
  component: LandingPage,
});

function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="container-lux flex items-center justify-between py-6">
        <a href="#top" className="flex items-center gap-2 text-navy">
          <span className="font-display text-xl tracking-tight">Assessoria<span className="text-gold">.</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-navy/80">
          <a href="#pilares" className="hover:text-navy transition">Método</a>
          <a href="#empresa" className="hover:text-navy transition">Empresa</a>
          <a href="#instrutora" className="hover:text-navy transition">Instrutora</a>
          <a href="#faq" className="hover:text-navy transition">FAQ</a>
        </nav>
        <a href="#comprar" className="btn-outline-navy hover:bg-navy hover:text-cream text-sm">
          Quero minha vaga
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-navy/5 blur-3xl" />

      <div className="container-lux grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="rise-in">
          <span className="eyebrow"><span className="h-px w-6 bg-gold" /> {LANDING_CONTENT.hero.eyebrow}</span>
          <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-navy-deep md:text-6xl">
            {LANDING_CONTENT.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/70">
            {LANDING_CONTENT.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a 
              href={LANDING_CONTENT.checkoutUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-gold hover:[&]:btn-gold-hover"
            >
              Quero garantir minha vaga <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#pilares" className="btn-outline-navy hover:bg-navy/5">Conhecer o método</a>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-navy/80 sm:max-w-xl">
            {LANDING_CONTENT.hero.checks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rise-in [animation-delay:150ms]">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-gold/25 via-transparent to-navy/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-[var(--shadow-luxe)] ring-1 ring-navy/10">
            <img
              src={instructorHero}
              alt="Instrutora"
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

function Pillars() {
  return (
    <section id="pilares" className="section-pad bg-white">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">O Método</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl">
            Os 5 pilares para construir sua autoridade como assessora
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LANDING_CONTENT.pilares.map(({ icon: Icon, title, desc }, i) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-navy/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[var(--shadow-luxe)]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <div className="text-xs font-semibold tracking-[0.3em] text-gold">0{i + 1}</div>
              <h3 className="mt-2 font-display text-xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="empresa" className="relative section-pad bg-navy text-cream overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-gold/10 to-transparent" />
      <div className="container-lux relative grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">{LANDING_CONTENT.sobre.eyebrow}</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl text-cream">
            {LANDING_CONTENT.contatos.empresaNome}
          </h2>
          <p className="mt-6 text-cream/80 leading-relaxed">
            {LANDING_CONTENT.sobre.desc1}
          </p>
          <p className="mt-4 text-cream/70">
            {LANDING_CONTENT.sobre.desc2}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {LANDING_CONTENT.sobre.stats.map((s) => (
            <div key={s.l} className="rounded-3xl border border-gold/30 bg-white/5 p-6 text-center backdrop-blur">
              <div className="font-display text-3xl md:text-4xl text-gold">{s.n}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-cream/70">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Instructor() {
  return (
    <section id="instrutora" className="section-pad bg-cream">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">{LANDING_CONTENT.instrutora.eyebrow}</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl">{LANDING_CONTENT.instrutora.title}</h2>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="grid grid-cols-3 gap-4">
            <img src={instructor1} alt="Instrutora 1" width={800} height={1000} loading="lazy" className="col-span-2 aspect-[4/5] w-full rounded-3xl object-cover" />
            <div className="flex flex-col gap-4">
              <img src={instructor2} alt="Instrutora 2" width={800} height={1000} loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
              <img src={instructor3} alt="Instrutora 3" width={800} height={1000} loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl md:text-3xl">{LANDING_CONTENT.instrutora.nome}</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-gold">{LANDING_CONTENT.instrutora.cargo}</p>
            <p className="mt-6 text-navy/75 leading-relaxed">{LANDING_CONTENT.instrutora.texto1}</p>
            <p className="mt-4 text-navy/75 leading-relaxed">{LANDING_CONTENT.instrutora.texto2}</p>

            <div className="mt-8 rounded-2xl border border-navy/10 bg-white p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{LANDING_CONTENT.instrutora.certificacoesTitulo}</div>
              <ul className="mt-4 space-y-2 text-sm text-navy/80">
                {LANDING_CONTENT.instrutora.lista.map((item) => (
                  <li key={item} className="flex gap-3">✔️ {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="section-pad bg-white">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">O que você desenvolve</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl">Benefícios da formação</h2>
        </div>
        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LANDING_CONTENT.beneficios.map((b) => (
            <li key={b} className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-cream/60 px-5 py-4 transition hover:border-gold/50 hover:bg-white">
              <span className="text-navy/85">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Simples e Seguro</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl">Como funciona</h2>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-4">
          {LANDING_CONTENT.passos.map((s) => (
            <li key={s.n} className="relative rounded-3xl border border-navy/10 bg-white p-7 shadow-[var(--shadow-soft)]">
              <div className="font-display text-4xl text-gold">{s.n}</div>
              <h3 className="mt-3 font-display text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-navy/70">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BuyCTA() {
  return (
    <section id="comprar" className="section-pad bg-gradient-to-br from-navy-deep via-navy to-navy-deep text-cream">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-gold/30 bg-white/5 p-10 text-center backdrop-blur md:p-16">
          <span className="eyebrow">Sua vez</span>
          <h2 className="mt-4 font-display text-3xl text-cream md:text-5xl">
            Sua próxima grande oportunidade começa <span className="italic text-gold">hoje</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-cream/80">
            Chega de adiar a carreira que você merece. Comece agora mesmo com acesso imediato e 100% seguro.
          </p>

          <a 
            href={LANDING_CONTENT.checkoutUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-gold hover:[&]:btn-gold-hover mt-10 text-base inline-flex items-center gap-2"
          >
            QUERO COMPRAR AGORA <ArrowRight className="h-4 w-4" />
          </a>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-cream/70">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> Pagamento 100% seguro</span>
            <span className="flex items-center gap-2"><CreditCard className="h-4 w-4 text-gold" /> Liberação imediata</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> Acesso de 12 meses</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-lux">
        <div className="mx-auto grid max-w-5xl gap-10 rounded-[2rem] border border-gold/40 bg-white p-10 shadow-[var(--shadow-soft)] md:grid-cols-[auto_1fr] md:items-center md:p-14">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-navy">
            <ShieldCheck className="h-14 w-14" strokeWidth={1.3} />
          </div>
          <div>
            <span className="eyebrow">Garantia Incondicional</span>
            <h2 className="mt-3 font-display text-2xl md:text-4xl">
              Você tem <span className="text-gold">{LANDING_CONTENT.garantiaDias} dias</span> para experimentar sem risco.
            </h2>
            <p className="mt-4 text-navy/75 leading-relaxed">
              Se dentro do período de {LANDING_CONTENT.garantiaDias} dias você sentir que o curso não é para você, basta solicitar o reembolso por e-mail. Devolvemos 100% do seu investmento sem perguntas, sem nenhuma burocracia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section-pad bg-white">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Perguntas frequentes</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl">Tudo que você precisa saber</h2>
        </div>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-cream/40">
          {LANDING_CONTENT.perguntas.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition hover:bg-white">
                  <span className="font-display text-lg text-navy">{f.q}</span>
                </button>
                <div className={`grid overflow-hidden px-6 text-navy/75 transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="min-h-0">
                    <p className="leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-cream section-pad">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--gold-soft)_0%,_transparent_60%)] opacity-30" />
      <div className="container-lux relative text-center">
        <Heart className="mx-auto h-10 w-10 text-gold" strokeWidth={1.3} />
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl md:text-5xl">
          A transformação da sua carreira <span className="italic text-gold">começa hoje</span>.
        </h2>
        <a 
          href={LANDING_CONTENT.checkoutUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-gold hover:[&]:btn-gold-hover mt-10 inline-flex items-center gap-2"
        >
          Quero me tornar uma Assessora de Eventos de sucesso <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-deep text-cream/80">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl text-cream">Assessoria<span className="text-gold">.</span></div>
          <p className="mt-4 text-sm text-cream/70">
            Formando as próximas grandes assessoras do Brasil com excelência e elegância.
          </p>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Contato</div>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a 
                href={LANDING_CONTENT.contatos.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 hover:text-gold transition"
              >
                <Instagram className="h-4 w-4" /> {LANDING_CONTENT.contatos.instagramUser}
              </a>
            </li>
            <li>
              <a 
                href={LANDING_CONTENT.contatos.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 hover:text-gold transition"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp: {LANDING_CONTENT.contatos.whatsappDisplay}
              </a>
            </li>
            <li>
              <a 
                href={`mailto:${LANDING_CONTENT.contatos.email}`} 
                className="flex items-center gap-2 hover:text-gold transition"
              >
                <Mail className="h-4 w-4" /> {LANDING_CONTENT.contatos.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Institucional</div>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href="#" className="hover:text-gold transition">Política de Privacidade</a></li>
            <li><a href="#" className="hover:text-gold transition">Termos de Uso</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-lux py-6 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} {LANDING_CONTENT.contatos.empresaNome}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main className="bg-cream">
      <Nav />
      <Hero />
      <Pillars />
      <About />
      <Instructor />
      <Benefits />
      <HowItWorks />
      <BuyCTA />
      <Guarantee />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}