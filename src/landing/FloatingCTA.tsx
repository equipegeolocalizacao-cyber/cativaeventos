import { useEffect, useState } from "react";
import { ArrowUp, ArrowRight } from "lucide-react";

import { LANDING_CONTENT } from "@/constants/content";

export default function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShow(window.scrollY > 500);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  if (!show) return null;

  return (
    <>
      {/* Desktop CTA */}
      <a
        href={LANDING_CONTENT.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="
          hidden md:flex
          fixed
          bottom-8
          right-8
          z-50
          items-center
          gap-2
          rounded-full
          bg-gold
          px-7
          py-4
          text-sm
          font-semibold
          text-navy
          shadow-xl
          transition
          hover:scale-105
        "
      >
        Garantir minha vaga
        <ArrowRight className="h-4 w-4" />
      </a>


      {/* Mobile CTA */}
      


      {/* Voltar ao topo */}
      <button
        onClick={scrollTop}
        aria-label="Voltar ao topo"
        className="
          fixed
          bottom-24
          right-6
          z-40
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          border
          border-navy/20
          bg-white
          text-navy
          shadow-md
          transition
          hover:scale-105
        "
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}