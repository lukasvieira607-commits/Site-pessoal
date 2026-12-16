import { ArrowUpRight } from "lucide-react";
import { projetos, type Projeto } from "@/lib/projetos";

/** Cartão de um projeto real: imagem, segmento, problema, solução e link opcional. */
function ProjetoCard({ projeto }: { projeto: Projeto }) {
  const { nome, segmento, descricao, problema, solucao, resultado, imagem, url } = projeto;

  return (
    <article className="card-surface card-lift flex flex-col overflow-hidden p-0">
      {imagem && (
        <img
          src={imagem.src}
          alt={imagem.alt}
          width={imagem.width}
          height={imagem.height}
          loading="lazy"
          className="aspect-video w-full border-b border-graphite object-cover object-top"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-signal">{segmento}</p>
        <h3 className="mt-2 text-xl text-paper">{nome}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-mist">{descricao}</p>

        <dl className="mt-5 space-y-3 border-t border-graphite pt-5 text-[14px] leading-relaxed">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ash">Problema</dt>
            <dd className="mt-1 text-silver">{problema}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ash">Solução</dt>
            <dd className="mt-1 text-silver">{solucao}</dd>
          </div>
          {resultado && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
                Resultado
              </dt>
              <dd className="mt-1 text-silver">{resultado}</dd>
            </div>
          )}
        </dl>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-quiet mt-6 self-start"
          >
            Ver projeto
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        )}
      </div>
    </article>
  );
}

/** Espaço reservado e decorativo que antecipa o formato de um cartão de projeto. */
function ProjetoReservado({ numero }: { numero: string }) {
  return (
    <div className="rounded-[14px] border border-dashed border-slate bg-onyx/50">
      <div className="flex items-center gap-1.5 border-b border-dashed border-slate px-4 py-3">
        <span className="size-2.5 rounded-full bg-slate" />
        <span className="size-2.5 rounded-full bg-slate" />
        <span className="size-2.5 rounded-full bg-slate" />
        <span className="ml-3 font-mono text-xs text-ash">projeto_{numero}</span>
      </div>
      <div className="space-y-3 p-5">
        <div className="aspect-video rounded-lg bg-carbon/80" />
        <div className="h-3 w-2/3 rounded bg-carbon" />
        <div className="h-3 w-full rounded bg-carbon/70" />
        <div className="h-3 w-4/5 rounded bg-carbon/70" />
        <p className="pt-2 font-mono text-xs text-signal">{"// em breve"}</p>
      </div>
    </div>
  );
}

/** Seção de portfólio: lista os projetos cadastrados ou mostra espaços reservados quando não há nenhum. */
export function ProjectsShowcase() {
  if (projetos.length === 0) {
    return (
      <div aria-hidden="true" className="mt-12 grid gap-5 md:grid-cols-3">
        {["01", "02", "03"].map((n) => (
          <ProjetoReservado key={n} numero={n} />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {projetos.map((p) => (
        <ProjetoCard key={p.slug} projeto={p} />
      ))}
    </div>
  );
}
