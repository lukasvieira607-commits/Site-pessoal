import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { projetos, type Projeto } from "@/lib/projetos";

/** Rótulo pequeno em caixa-alta usado nos campos de um projeto. */
const rotulo = "text-[11px] font-semibold uppercase tracking-[0.14em] text-stone";

/** Bloco de texto com rótulo, mostrado só quando o campo foi preenchido. */
function Campo({ titulo, texto }: { titulo: string; texto?: string | undefined }) {
  if (!texto) return null;
  return (
    <div>
      <dt className={rotulo}>{titulo}</dt>
      <dd className="mt-1.5 text-[15px] leading-relaxed text-ink">{texto}</dd>
    </div>
  );
}

/** Lista curta do que o site tem, com marcadores de terracota. */
function Entregas({ itens }: { itens?: string[] | undefined }) {
  if (!itens?.length) return null;
  return (
    <div>
      <p className={rotulo}>O que tem no site</p>
      <ul className="mt-2">
        {itens.map((item) => (
          <li
            key={item}
            className="flex gap-3 border-t border-ink/10 py-2 text-[15px] leading-snug text-ink first:border-t-0"
          >
            <span aria-hidden="true" className="mt-[8px] size-1.5 shrink-0 rounded-full bg-clay" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Botão para abrir o projeto publicado, quando há endereço. */
function VerProjeto({ url }: { url?: string | undefined }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-base btn-primary mt-8 self-start"
    >
      Ver o site no ar
    </a>
  );
}

/** Cartão grande do primeiro projeto: print em largura total e texto em duas colunas embaixo. */
function ProjetoDestaque({ projeto }: { projeto: Projeto }) {
  const { nome, segmento, descricao, problema, solucao, resultado, entregas, imagem, url } =
    projeto;

  return (
    <article className="group overflow-hidden rounded-[24px] border border-sand bg-linen">
      {imagem && (
        <div className="overflow-hidden bg-ink">
          <img
            src={imagem.src}
            alt={imagem.alt}
            width={imagem.width}
            height={imagem.height}
            loading="lazy"
            className="aspect-[2/1] w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="grid gap-10 p-7 md:p-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">{segmento}</p>
          <h3 className="mt-3 text-[clamp(30px,3.4vw,46px)] leading-[1.05] tracking-[-0.02em] text-ink">
            {nome}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-bark">{descricao}</p>
          <VerProjeto url={url} />
        </div>
        <div className="space-y-6">
          <dl className="space-y-4">
            <Campo titulo="Problema" texto={problema} />
            <Campo titulo="Solução" texto={solucao} />
            <Campo titulo="Resultado" texto={resultado} />
          </dl>
          <Entregas itens={entregas} />
        </div>
      </div>
    </article>
  );
}

/** Cartão compacto dos demais projetos, em grade. */
function ProjetoCard({ projeto }: { projeto: Projeto }) {
  const { nome, segmento, descricao, problema, solucao, resultado, entregas, imagem, url } =
    projeto;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-sand bg-linen">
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
        <dl className="mt-6 space-y-4 border-t border-sand pt-5">
          <Campo titulo="Problema" texto={problema} />
          <Campo titulo="Solução" texto={solucao} />
          <Campo titulo="Resultado" texto={resultado} />
        </dl>
        {entregas && (
          <div className="mt-5">
            <Entregas itens={entregas} />
          </div>
        )}
        <VerProjeto url={url} />
      </div>
    </article>
  );
}

/** Moldura vazia, inclinada como um papel preso na parede, usada só enquanto não há nenhum projeto. */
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

/** Faixa de convite que ocupa o espaço dos projetos que ainda não existem e leva ao contato. */
function Convite() {
  return (
    <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-dashed border-ink/35 px-7 py-9 md:flex-row md:items-center md:px-10">
      <p className="max-w-xl font-display text-[clamp(26px,3vw,38px)] leading-[1.1] tracking-[-0.02em] text-ink">
        O próximo projeto pode ser <em>o seu</em>.
      </p>
      <Link to="/contato" className="btn-base btn-primary shrink-0">
        Contar sobre o meu negócio
      </Link>
    </div>
  );
}

/**
 * Seção de portfólio.
 * Sem projetos: três molduras vazias. Com projetos: o primeiro em destaque, os demais em grade
 * e, se houver menos de três, um convite no lugar do espaço que sobra.
 */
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

  const [destaque, ...demais] = projetos;

  return (
    <div className="mt-14 space-y-6">
      {destaque && (
        <Reveal>
          <ProjetoDestaque projeto={destaque} />
        </Reveal>
      )}
      {demais.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {demais.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100} className="h-full">
              <ProjetoCard projeto={p} />
            </Reveal>
          ))}
        </div>
      )}
      {projetos.length < 3 && (
        <Reveal delay={120}>
          <Convite />
        </Reveal>
      )}
    </div>
  );
}
