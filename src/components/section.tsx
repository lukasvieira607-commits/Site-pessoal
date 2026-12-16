import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/** Bloco de página com cabeçalho opcional (rótulo, título e introdução) e conteúdo livre. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  as: As = "section",
  titleAs: Title = "h2",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  as?: "section" | "div";
  titleAs?: "h1" | "h2";
}) {
  return (
    <As id={id} className="container-page scroll-mt-20 py-16 md:py-24">
      {(eyebrow || title || intro) && (
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && (
            <Title className="mt-5 text-[32px] leading-[1.1] text-paper md:text-[46px]">
              {title}
            </Title>
          )}
          {intro && <p className="mt-5 text-base leading-relaxed text-mist md:text-lg">{intro}</p>}
        </div>
      )}
      {children}
    </As>
  );
}

/** Cartão de conteúdo com ícone e índice opcionais, usado em grades de serviços e diferenciais. */
export function Card({
  title,
  children,
  eyebrow,
  icon: Icon,
  index,
  className = "",
}: {
  title: string;
  children: ReactNode;
  eyebrow?: string;
  icon?: LucideIcon;
  index?: string;
  className?: string;
}) {
  return (
    <article className={`card-surface card-lift ${className}`}>
      {(Icon || index) && (
        <div className="mb-5 flex items-start justify-between">
          {Icon ? (
            <span className="icon-chip">
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </span>
          ) : (
            <span />
          )}
          {index && (
            <span aria-hidden="true" className="font-mono text-xs text-ash">
              {index}
            </span>
          )}
        </div>
      )}
      {eyebrow && (
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ash">{eyebrow}</p>
      )}
      <h3 className="mt-2 text-xl text-paper">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-mist">{children}</p>
    </article>
  );
}
