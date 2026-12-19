import { useEffect, useRef } from "react";
import { Seal } from "@/components/seal";

/**
 * Foto em moldura de arco, com uma linha de terracota deslocada atrás e o selo giratório no canto.
 * A imagem se move devagar enquanto a página rola (parallax). Com movimento reduzido, fica parada.
 */
export function ArchPhoto({
  src,
  alt,
  width,
  height,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;

    /** Converte a posição do bloco na tela em um deslocamento vertical da imagem. */
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const distance = rect.top + rect.height / 2 - window.innerHeight / 2;
      const progress = Math.max(-1, Math.min(1, distance / window.innerHeight));
      el.style.setProperty("--py", `${progress * -30}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-2xl border border-clay/70"
      />
      <div className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl bg-ink">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          className="aspect-4/5 w-full scale-[1.14] object-cover object-top will-change-transform"
          style={{ transform: "translateY(var(--py, 0px)) scale(1.14)" }}
        />
      </div>
      <Seal className="absolute -bottom-9 -right-3 size-[112px] drop-shadow-[0_10px_18px_rgba(40,25,10,0.25)] md:-right-8 md:size-[132px]" />
    </div>
  );
}
