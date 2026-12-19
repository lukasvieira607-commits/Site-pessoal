import { createFileRoute, Link } from "@tanstack/react-router";
import { FinalCta } from "@/components/final-cta";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site } from "@/lib/site";
import { servicos } from "@/lib/servicos";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: `Serviços de Criação e Desenvolvimento de Sites | ${site.marca}` },
      {
        name: "description",
        content:
          "Serviços de criação e desenvolvimento de sites: site institucional, landing page, site empresarial personalizado, reformulação, SEO técnico e adequação mobile.",
      },
      {
        property: "og:title",
        content: `Serviços de Criação e Desenvolvimento de Sites | ${site.marca}`,
      },
      {
        property: "og:description",
        content:
          "Desenvolvimento de sites profissionais e personalizados para empresas e pequenos negócios.",
      },
      { property: "og:url", content: "https://pixel-craft-pro-73.lovable.app/servicos" },
    ],
    links: [{ rel: "canonical", href: "https://pixel-craft-pro-73.lovable.app/servicos" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "/servicos" },
          ],
        }),
      },
    ],
  }),
  component: Servicos,
});

/** Página de serviços: cada serviço em detalhe e como valor e prazo são definidos. */
function Servicos() {
  return (
    <>
      <Section
        titleAs="h1"
        eyebrow="Serviços"
        title={
          <>
            Criação de sites, <em>sob medida</em>
          </>
        }
        intro="Cada projeto tem o tamanho que o negócio precisa. Não vendo pacote fechado com funcionalidade que você não vai usar."
      >
        <div className="mt-16 border-t border-ink/20">
          {servicos.map((s) => (
            <Reveal
              key={s.slug}
              className="grid scroll-mt-28 gap-6 border-b border-ink/20 py-10 md:grid-cols-[1.1fr_1fr] md:gap-16 md:py-14"
            >
              <div id={s.slug} className="scroll-mt-28">
                <h2 className="text-4xl leading-[1.05] tracking-[-0.02em] text-ink md:text-5xl">
                  {s.titulo}
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-bark">{s.texto}</p>
              </div>
              <ul className="self-center">
                {s.itens.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-t border-ink/15 py-3 text-base text-ink first:border-t-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[9px] size-1.5 shrink-0 rounded-full bg-clay"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="container-page grid gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre">Valor</p>
            <h2 className="mt-5 text-4xl tracking-[-0.02em] md:text-5xl">
              Como o valor é <em>definido</em>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75">
              O orçamento é montado sob medida, conforme o número de páginas, o conteúdo e as
              funcionalidades. Você recebe o valor fechado antes de começarmos.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre">Prazo</p>
            <h2 className="mt-5 text-4xl tracking-[-0.02em] md:text-5xl">
              Como o prazo é <em>definido</em>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75">
              O prazo vai na proposta e depende do escopo e de quando você me envia textos e
              imagens. O que for combinado, eu cumpro.
            </p>
          </Reveal>
        </div>
        <Reveal className="container-page mt-14 flex flex-wrap gap-3">
          <Link to="/contato" className="btn-base btn-light">
            Pedir orçamento
          </Link>
          <Link to="/para-negocios" className="btn-base btn-outline-light">
            Ver para quais negócios
          </Link>
        </Reveal>
      </section>

      <FinalCta />
    </>
  );
}
