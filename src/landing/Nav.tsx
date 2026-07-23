import { LANDING_CONTENT } from "@/constants/content";

export default function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="container-lux flex items-center justify-between py-6">
        <a href="#top" className="flex items-center gap-2 text-navy">
          <span className="font-display text-xl tracking-tight">
            Assessoria<span className="text-gold">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-navy/80">
          <a href="#pilares" className="hover:text-navy transition">
            Método
          </a>

          <a href="#empresa" className="hover:text-navy transition">
            Empresa
          </a>

          <a href="#instrutora" className="hover:text-navy transition">
            Instrutora
          </a>

          <a href="#faq" className="hover:text-navy transition">
            FAQ
          </a>
        </nav>

        <a
          href="#comprar"
          className="btn-outline-navy hover:bg-navy hover:text-cream text-sm"
        >
          Garantir minha vaga
        </a>
      </div>
    </header>
  );
}