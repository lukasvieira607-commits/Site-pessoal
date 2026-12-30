import { useEffect, useRef } from "react";
import { projetos } from "@/lib/projetos";

/** Estrutura de página usada em cada cartão da faixa. */
type Layout = "hero" | "split" | "grid" | "center";

/** Um cartão da faixa: esquema esquemático de site para um segmento, sem nenhum cliente real. */
interface RibbonItem {
  label: string;
  bg: string;
  fg: string;
  layout: Layout;
  /** Print de um projeto real. Quando existe, o cartão mostra a imagem no lugar do esquema. */
  image?: string;
}

const wireframes: RibbonItem[] = [
  { label: "Restaurante", bg: "var(--color-clay-soft)", fg: "var(--color-linen)", layout: "hero" },
  { label: "Barbearia", bg: "var(--color-ink)", fg: "var(--color-paper)", layout: "split" },
  { label: "Clínica", bg: "var(--color-linen)", fg: "var(--color-ink)", layout: "grid" },
  { label: "Advocacia", bg: "var(--color-moss)", fg: "var(--color-linen)", layout: "center" },
  { label: "Imobiliária", bg: "var(--color-sand)", fg: "var(--color-ink)", layout: "hero" },
  { label: "Loja", bg: "var(--color-ochre)", fg: "var(--color-ink)", layout: "grid" },
  { label: "Salão", bg: "var(--color-clay)", fg: "var(--color-linen)", layout: "split" },
  { label: "Contabilidade", bg: "var(--color-linen)", fg: "var(--color-moss)", layout: "center" },
  { label: "Autônomo", bg: "var(--color-moss)", fg: "var(--color-paper)", layout: "hero" },
  { label: "Bar", bg: "var(--color-ink)", fg: "var(--color-ochre)", layout: "grid" },
  { label: "Consultório", bg: "var(--color-sand)", fg: "var(--color-clay)", layout: "split" },
  { label: "Prestador", bg: "var(--color-clay-soft)", fg: "var(--color-ink)", layout: "center" },
];

/** Quantidade de cartões que existem na faixa (os esquemas completam o que faltar de projetos). */
const MAX_CARDS = 12;

/**
 * Monta os cartões da faixa. Os projetos reais entram espalhados entre os esquemas de segmento,
 * e cada projeto aparece uma única vez por volta, para a faixa não repetir a mesma tela.
 */
function montarItens(): RibbonItem[] {
  const lista = wireframes.slice(0, MAX_CARDS);
  const reais = projetos.flatMap((p) => (p.imagem ? [{ p, src: p.imagem.src }] : []));
  const passo = Math.max(1, Math.floor(MAX_CARDS / Math.max(1, reais.length)));
  reais.slice(0, MAX_CARDS).forEach(({ p, src }, j) => {
    lista[(2 + j * passo) % MAX_CARDS] = {
      label: p.nomeCurto ?? p.nome,
      bg: "var(--color-ink)",
      fg: "var(--color-paper)",
      layout: "hero",
      image: src,
    };
  });
  return lista;
}

const items = montarItens();

/** Ponto da trajetória, com a distância acumulada desde o início. */
interface PathPoint {
  x: number;
  y: number;
  s: number;
}

type Pt = [number, number];

/** Avalia um ponto de uma curva de Bézier cúbica no parâmetro t (0 a 1). */
function bezier(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
  ];
}

/** Desenho interno de cada cartão, em formas simples que lembram o layout de um site. */
function CardBody({ layout }: { layout: Layout }) {
  if (layout === "split") {
    return (
      <div className="flex h-full gap-3">
        <div className="flex flex-1 flex-col justify-center gap-2">
          <div className="h-3 w-full rounded bg-current/40" />
          <div className="h-2 w-4/5 rounded bg-current/25" />
          <div className="h-2 w-3/5 rounded bg-current/25" />
          <div className="mt-1 h-4 w-12 rounded-full bg-current/50" />
        </div>
        <div className="my-auto aspect-square w-[38%] rounded-full bg-current/25" />
      </div>
    );
  }
  if (layout === "grid") {
    return (
      <div className="flex h-full flex-col gap-2">
        <div className="h-3 w-3/4 rounded bg-current/40" />
        <div className="grid flex-1 grid-cols-3 gap-2">
          <div className="rounded-md bg-current/20" />
          <div className="rounded-md bg-current/30" />
          <div className="rounded-md bg-current/20" />
        </div>
      </div>
    );
  }
  if (layout === "center") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2">
        <div className="h-3 w-3/5 rounded bg-current/45" />
        <div className="h-2 w-2/5 rounded bg-current/25" />
        <div className="mt-1 h-5 w-16 rounded-full bg-current/50" />
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex-1 rounded-md bg-current/25" />
      <div className="h-2 w-2/3 rounded bg-current/40" />
      <div className="h-2 w-1/2 rounded bg-current/25" />
    </div>
  );
}

/**
 * Faixa decorativa de cartões que corre por uma curva em S no fundo do topo da página.
 * A posição de cada cartão é calculada a cada quadro: ele avança sozinho e acelera com a rolagem.
 * Com movimento reduzido, os cartões ficam parados. Sai do ar quando o topo não está visível.
 */
export function Ribbon() {
  const host = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cardW = 0;
    let cardH = 0;
    let spacing = 0;
    let count = 0;
    let loopLen = 0;
    let total = 0;
    let points: PathPoint[] = [];
    let offset = 400;
    let boost = 0;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    /** Recalcula tamanho dos cartões e a trajetória conforme a largura e a altura do topo. */
    const measure = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      cardW = Math.min(232, Math.max(140, W * 0.15));
      cardH = cardW * 0.74;

      const p0: Pt = [-0.12 * W, 1.12 * H];
      const c1: Pt = [0.18 * W, 1.0 * H];
      const c2: Pt = [0.3 * W, 0.86 * H];
      const p1: Pt = [0.55 * W, 0.94 * H];
      const c3: Pt = [0.8 * W, 0.97 * H];
      const c4: Pt = [0.88 * W, 0.72 * H];
      const p2: Pt = [1.14 * W, 0.72 * H];

      const raw: Pt[] = [];
      for (let i = 0; i <= 120; i++) raw.push(bezier(p0, c1, c2, p1, i / 120));
      for (let i = 1; i <= 120; i++) raw.push(bezier(p1, c3, c4, p2, i / 120));

      let s = 0;
      points = raw.map((pt, i) => {
        const prev = raw[i - 1];
        if (prev) s += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]);
        return { x: pt[0], y: pt[1], s };
      });
      total = s;

      spacing = cardW * 1.32;
      count = Math.min(items.length, Math.ceil((total + cardW * 2) / spacing));
      loopLen = count * spacing;

      cards.current.forEach((card) => {
        if (!card) return;
        card.style.width = `${cardW}px`;
        card.style.height = `${cardH}px`;
      });
    };

    /** Encontra o ponto e o ângulo da trajetória a uma distância s do início. */
    const sample = (s: number) => {
      let lo = 0;
      let hi = points.length - 1;
      while (lo < hi - 1) {
        const mid = (lo + hi) >> 1;
        if ((points[mid]?.s ?? 0) <= s) lo = mid;
        else hi = mid;
      }
      const a = points[lo];
      const b = points[hi];
      if (!a || !b) return { x: 0, y: 0, angle: 0 };
      const k = b.s === a.s ? 0 : (s - a.s) / (b.s - a.s);
      return {
        x: a.x + (b.x - a.x) * k,
        y: a.y + (b.y - a.y) * k,
        angle: Math.atan2(b.y - a.y, b.x - a.x),
      };
    };

    /** Posiciona cada cartão na trajetória conforme o deslocamento atual. */
    const place = () => {
      cards.current.forEach((card, i) => {
        if (!card) return;
        if (i >= count) {
          card.style.opacity = "0";
          return;
        }
        const s = ((((i * spacing + offset) % loopLen) + loopLen) % loopLen) - cardW;
        if (s < 0 || s > total) {
          card.style.opacity = "0";
          return;
        }
        const p = sample(s);
        const destaque = items[i]?.image ? 1.12 : 1;
        const scale = (0.84 + 0.24 * Math.sin(Math.PI * (s / total))) * destaque;
        card.style.opacity = "1";
        card.style.transform = `translate3d(${p.x - cardW / 2}px, ${p.y - cardH / 2}px, 0) rotate(${p.angle * 0.6}rad) scale(${scale})`;
      });
    };

    /** Avança um quadro: deslocamento contínuo somado à velocidade da rolagem. */
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      boost += (dy * 0.9 - boost) * 0.12;
      offset += 34 * dt + boost;
      place();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    measure();
    place();

    const resize = new ResizeObserver(() => {
      measure();
      place();
    });
    resize.observe(el);

    let io: IntersectionObserver | undefined;
    if (!reduced) {
      io = new IntersectionObserver(([entry]) => {
        if (!entry) return;
        visible = entry.isIntersecting;
        if (visible && !raf) {
          last = performance.now();
          lastY = window.scrollY;
          raf = requestAnimationFrame(tick);
        }
      });
      io.observe(el);
      raf = requestAnimationFrame(tick);
    }

    return () => {
      resize.disconnect();
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={host} className="rb-wrap" aria-hidden="true">
      {items.map((item, i) => (
        <div
          key={item.label}
          ref={(node) => {
            cards.current[i] = node;
          }}
          className={`rb-card ${item.image ? "rb-real" : ""}`}
          style={{ "--bg": item.bg, "--fg": item.fg } as React.CSSProperties}
        >
          <div className="rb-bar">
            <i />
            <i />
            <i />
          </div>
          {item.image ? (
            <img src={item.image} alt="" className="rb-shot" decoding="async" draggable={false} />
          ) : (
            <div className="rb-body">
              <CardBody layout={item.layout} />
            </div>
          )}
          <span className="rb-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
