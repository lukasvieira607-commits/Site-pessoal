import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { whatsappLink } from "@/lib/site";

/** Chamada final em fundo escuro, com um grande círculo de terracota que flutua devagar. */
export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="float-slow absolute -bottom-40 -right-32 -z-10 size-[420px] rounded-full bg-clay md:-right-20 md:size-[620px]"
      />
      <div className="container-page py-24 md:py-40">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre">
            Vamos começar
          </p>
          <h2 className="mt-6 max-w-4xl text-[clamp(40px,7vw,104px)] leading-[0.98] tracking-[-0.03em]">
            Vamos conversar sobre o <em>seu site</em>?
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/75">
            Me conte o que o seu negócio faz e o que você precisa. Respondo pelo WhatsApp ou por
            e-mail.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={whatsappLink()} rel="noopener" className="btn-base btn-light">
              Chamar no WhatsApp
            </a>
            <Link to="/contato" className="btn-base btn-outline-light">
              Pedir orçamento
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
