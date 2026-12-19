import { createElement, useEffect, useRef, useState, type ReactNode } from "react";

type RevealTag = "div" | "li" | "p" | "section" | "article" | "span";

/**
 * Revela o conteúdo com fade e deslocamento quando ele entra na tela.
 * Sem JavaScript (ou com movimento reduzido) o conteúdo aparece normalmente:
 * ele só é escondido depois de confirmado que está abaixo da dobra.
 */
export function Reveal({
  as = "div",
  delay = 0,
  className = "",
  children,
}: {
  as?: RevealTag;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Quem já está visível na carga da página não precisa de animação de entrada.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setHidden(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHidden(false);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as as string,
    {
      ref,
      className: `reveal-base ${hidden ? "is-hidden" : ""} ${className}`,
      style: { transitionDelay: `${delay}ms` },
    },
    children,
  );
}
