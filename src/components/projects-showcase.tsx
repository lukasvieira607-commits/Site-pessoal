import { projetos, type Projeto } from "@/lib/projetos";
import { Reveal } from "@/components/reveal";

/** Rótulo pequeno em caixa-alta usado nos campos de um projeto. */
const rotulo = "text-[11px] font-semibold uppercase tracking-[0.14em] text-stone";

/** Cartão de um projeto real: imagem, segmento, problema, solução e link opcional. */
function ProjetoCard({ projeto }: { projeto: Projeto }) {
  const { nome, segmento, descricao, problema, solucao, resultado, imagem, url } = projeto;

  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-sand bg-linen">
      {imagem && (
        <img
          src={imagem.src}
          alt={imagem.alt}
          width={imagem.width}
          height={imagem.height}
          loading="lazy"
          className="aspect-video w-full border-b border-sand object-cover object-top"
        />
      )}
      <div className="flex flex-1 flex-col p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">{segmento}</p>
        <h3 className="mt-3 text-3xl leading-tight text-ink">{nome}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-bark">{descricao}</p>

        <dl className="mt-6 space-y-4 border-t border-sand pt-5 text-[15px] leading-relaxed">
          <div>
            <dt className={rotulo}>Problema</dt>
            <dd className="mt-1 text-ink">{problema}</dd>
          </div>
          <div>
            <dt className={rotulo}>Solução</dt>
            <dd className="mt-1 text-ink">{solucao}</dd>
          </div>
          {resultado && (
            <div>
              <dt className={rotulo}>Resultado</dt>
              <dd className="mt-1 text-ink">{resultado}</dd>
            </div>
          )}
        </dl>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-ghost mt-7 self-start"
          >
            Ver projeto
          </a>
        )}
      </div>
    </article>
  );
}

/** Moldura vazia, inclinada como um papel preso na parede, que reserva o lugar de um projeto. */
function Reservado({ numero, inclinacao }: { numero: number; inclinacao: string }) {
  return (
    <div
      className="rounded-[18px] border border-dashed border-ink/35 bg-linen/60 p-5 transition-transform duration-500 hover:rotate-0"
      style={{ transform: `rotate(${inclinacao})` }}
    >
      <div className="aspect-[4/3] rounded-xl bg-sand/70" />
      <div className="mt-5 flex items-baseline justify-between">
        <p className="font-display text-2xl text-ink">Projeto {numero}</p>
        <p className="font-display text-lg italic text-clay">em breve</p>
      </div>
    </div>
  );
}

/** Seção de portfólio: lista os projetos cadastrados ou mostra molduras vazias quando não há nenhum. */
export function ProjectsShowcase() {
  if (projetos.length === 0) {
    return (
      <div aria-hidden="true" className="mt-14 grid gap-7 md:grid-cols-3">
        <Reveal delay={0}>
          <Reservado numero={1} inclinacao="-1.6deg" />
        </Reveal>
        <Reveal delay={120} className="md:mt-10">
          <Reservado numero={2} inclinacao="1.2deg" />
        </Reveal>
        <Reveal delay={240}>
          <Reservado numero={3} inclinacao="-0.8deg" />
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projetos.map((p, i) => (
        <Reveal key={p.slug} delay={i * 100}>
          <ProjetoCard projeto={p} />
        </Reveal>
      ))}
    </div>
  );
}
