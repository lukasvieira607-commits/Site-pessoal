import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

/** Iniciais da marca (primeira palavra), exibidas no selo do logotipo. */
const iniciais = site.marca.split(" ")[0];

/** Cabeçalho com logotipo, navegação em pílula no centro, botão de orçamento e menu de tela cheia no celular. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  /** Com o menu aberto: Escape fecha e a rolagem da página fica travada. */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="container-page grid h-[76px] grid-cols-[auto_1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          aria-label={`${site.marca}, página inicial`}
          className="relative z-[60] flex items-center gap-3 justify-self-start rounded-full"
        >
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full bg-ink font-display text-[17px] italic text-paper"
          >
            {iniciais}
          </span>
          <span className="font-display text-xl tracking-[-0.02em] text-ink">{site.marca}</span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full border border-sand bg-linen/85 p-1.5 shadow-[0_8px_30px_-18px_rgba(60,40,20,0.35)] backdrop-blur-sm lg:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-4 py-2 text-sm font-medium text-bark transition-colors hover:bg-sand/70 hover:text-ink"
              activeProps={{ className: "bg-ink text-paper hover:bg-ink hover:text-paper" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="relative z-[60] flex items-center gap-2 justify-self-end">
          <Link to="/contato" className="btn-base btn-primary hidden !py-3 sm:inline-flex">
            Pedir orçamento
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="btn-base btn-ghost !py-3 lg:hidden"
          >
            {open ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          className="fixed inset-0 z-[55] overflow-y-auto bg-paper px-6 pb-10 pt-28 lg:hidden"
        >
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li
                key={item.to}
                className="fade-up border-b border-ink/15"
                style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
              >
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-[34px] leading-none tracking-[-0.02em] text-ink"
                  activeProps={{ className: "italic text-clay" }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/contato"
            onClick={() => setOpen(false)}
            className="btn-base btn-primary mt-8 w-full"
          >
            Pedir orçamento
          </Link>
        </nav>
      )}
    </header>
  );
}
