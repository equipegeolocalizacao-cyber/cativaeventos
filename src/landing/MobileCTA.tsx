import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { LANDING_CONTENT } from "@/constants/content";

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const hero = document.getElementById("top");

      if (!hero) return;

      const heroBottom = hero.offsetTop + hero.offsetHeight;

      setVisible(window.scrollY > heroBottom);
    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-gold/30 bg-navy/95 backdrop-blur">
      <div className="p-3">
        <a
          href={LANDING_CONTENT.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold w-full justify-center text-base inline-flex items-center gap-2"
        >
          Garantir minha vaga
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}