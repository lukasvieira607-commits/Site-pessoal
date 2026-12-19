import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

/** Lista em linhas finas, no estilo de um livro-razão, usada para serviços e segmentos. */
export function Ledger({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <ul className={`ledger ${className}`}>{children}</ul>;
}

/** Linha da lista: título em serifada, texto de apoio e, opcionalmente, um link para a página de serviços. */
export function LedgerRow({
  title,
  children,
  hash,
  link = false,
}: {
  title: string;
  children: ReactNode;
  /** Âncora na página de serviços. Só vale quando `link` é verdadeiro. */
  hash?: string;
  link?: boolean;
}) {
  const content = (
    <>
      <span className="font-display text-[26px] leading-[1.1] tracking-[-0.015em] text-ink md:text-[34px]">
        {title}
      </span>
      <span className="text-[15px] leading-relaxed text-bark md:text-base">{children}</span>
      {link && (
        <span aria-hidden="true" className="ledger-arrow">
          ↗
        </span>
      )}
    </>
  );

  return (
    <li className="ledger-row">
      {link ? (
        <Link to="/servicos" {...(hash ? { hash } : {})} className="ledger-link has-arrow">
          {content}
        </Link>
      ) : (
        <div className="ledger-link">{content}</div>
      )}
    </li>
  );
}
