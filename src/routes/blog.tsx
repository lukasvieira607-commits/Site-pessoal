import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/section";
import { FinalCta } from "@/components/final-cta";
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

// Estrutura pronta para artigos reais. Cada item vira uma rota /blog/$slug
// quando o conteúdo for escrito — nenhum artigo é gerado automaticamente.
const artigos: { slug: string; titulo: string; categoria: string; resumo: string }[] = [];

/** Página do blog: lista de artigos ou estado vazio enquanto não há publicações. */
function Blog() {
  return (
    <>
      <Section
        titleAs="h1"
        eyebrow="Blog"
        title="Conteúdos sobre sites e presença digital"
        intro="Este espaço é reservado para artigos originais sobre criação de sites, presença digital e SEO. Os textos serão publicados conforme forem escritos, sem conteúdo gerado em escala"
      >
        {artigos.length === 0 ? (
          <div className="mt-12 card-surface border-dashed py-14 text-center">
            <p className="font-display text-2xl text-paper">Nenhum artigo publicado ainda.</p>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-mist">
              Enquanto isso, você pode entender a{" "}
              <Link to="/por-que-ter-um-site" className="text-signal hover:underline">
                importância de ter um site
              </Link>{" "}
              ou conhecer o{" "}
              <Link to="/servicos" className="text-signal hover:underline">
                serviço de criação de sites profissionais
              </Link>
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {artigos.map((a) => (
              <article key={a.slug}>
                <p className="eyebrow">{a.categoria}</p>
                <h2 className="mt-2 text-xl text-paper">{a.titulo}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-mist">{a.resumo}</p>
              </article>
            ))}
          </div>
        )}
      </Section>

      <FinalCta />
    </>
  );
}
