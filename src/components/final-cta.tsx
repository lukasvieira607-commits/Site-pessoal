import { Link } from "@tanstack/react-router";
import { whatsappLink } from "@/lib/site";

/** Bloco de chamada final, repetido no fim das páginas para levar o visitante ao contato. */
export function FinalCta() {
  return (
    <section className="container-page py-16 md:py-24">
      <div className="relative isolate overflow-hidden rounded-3xl border border-graphite bg-onyx px-6 py-16 text-center md:px-16 md:py-24">
        <div aria-hidden="true" className="glow-cta absolute inset-0 -z-10" />
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-60" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-signal to-transparent"
        />
        <p className="eyebrow">Próximo passo</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-[32px] leading-[1.1] text-paper md:text-[50px]">
          Seu próximo cliente pode estar{" "}
          <span className="text-gradient">procurando por você agora</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
          Vamos transformar sua presença digital em uma apresentação profissional para o seu negócio
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href={whatsappLink()} rel="noopener" className="btn-base btn-primary">
            Quero conversar
          </a>
          <Link to="/contato" className="btn-base btn-quiet">
            Solicitar orçamento
          </Link>
        </div>
      </div>
    </section>
  );
}
