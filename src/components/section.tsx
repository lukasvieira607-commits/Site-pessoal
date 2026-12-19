import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

/** Bloco de página com cabeçalho opcional (rótulo, título em serifada e introdução) e conteúdo livre. */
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
    <As id={id} className="container-page scroll-mt-24 py-20 md:py-32">
      {(eyebrow || title || intro) && (
        <Reveal className="max-w-4xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && (
            <Title className="mt-6 text-[clamp(36px,5.4vw,68px)] leading-[1.02] tracking-[-0.025em] text-ink">
              {title}
            </Title>
          )}
          {intro && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bark md:text-xl">{intro}</p>
          )}
        </Reveal>
      )}
      {children}
    </As>
  );
}
