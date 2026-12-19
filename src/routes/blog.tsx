import { createFileRoute, Link } from "@tanstack/react-router";
import { FinalCta } from "@/components/final-cta";
import { Ledger, LedgerRow } from "@/components/ledger";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site } from "@/lib/site";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: `Blog sobre Criação de Sites e Presença Digital | ${site.marca}` },
      {
        name: "description",
        content:
          "Conteúdos sobre criação de sites, presença digital, SEO e o que empresas e pequenos negócios precisam saber antes de colocar um site no ar.",
      },
      {
        property: "og:title",
        content: `Blog sobre Criação de Sites e Presença Digital | ${site.marca}`,
      },
      {
        property: "og:description",
        content: "Artigos sobre criação de sites, presença digital e SEO para negócios.",
      },
      { property: "og:url", content: "https://pixel-craft-pro-73.lovable.app/blog" },
    ],
    links: [{ rel: "canonical", href: "https://pixel-craft-pro-73.lovable.app/blog" }],
  }),
  component: Blog,
});

/** Artigos publicados. Adicione objetos aqui quando houver textos. */
const artigos: { slug: string; titulo: string; categoria: string; resumo: string }[] = [];

/** Página do blog: lista de artigos ou aviso enquanto não há publicações. */
function Blog() {
  return (
    <>
      <Section
        titleAs="h1"
        eyebrow="Blog"
        title={
          <>
            Artigos sobre sites, presença digital e <em>SEO</em>
          </>
        }
        intro="Os textos saem conforme eu os escrevo, sem publicação em série."
      >
        {artigos.length === 0 ? (
          <Reveal className="mt-14 border-t border-ink/20 pt-10">
            <p className="font-display text-3xl italic text-clay md:text-4xl">
              Ainda não há artigos publicados.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-bark">
              Enquanto isso, você pode ver como funciona o meu trabalho ou conversar comigo sobre o
              seu site.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/servicos" className="btn-base btn-ghost">
                Ver os serviços
              </Link>
              <Link to="/contato" className="btn-base btn-primary">
                Pedir orçamento
              </Link>
            </div>
          </Reveal>
        ) : (
          <Reveal className="mt-14">
            <Ledger>
              {artigos.map((a) => (
                <LedgerRow key={a.slug} title={a.titulo}>
                  {a.resumo}
                </LedgerRow>
              ))}
            </Ledger>
          </Reveal>
        )}
      </Section>
      <FinalCta />
    </>
  );
}
