import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

/** Iniciais da marca (primeira palavra), exibidas no quadrado do logotipo. */
const iniciais = site.marca.split(" ")[0];

/** Cabeçalho fixo com logotipo, navegação principal, botão de orçamento e menu mobile. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  /** Fecha o menu mobile ao pressionar Escape, para quem navega pelo teclado. */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-graphite/80 bg-background/75 backdrop-blur-xl">
      <div className="container-page flex h-[68px] items-center justify-between gap-4">
        <Link
          to="/"
          aria-label={`${site.marca}, página inicial`}
          className="flex items-center gap-3 rounded-lg"
        >
          <span aria-hidden="true" className="logo-mark">
            {iniciais}
          </span>
          <span className="font-display text-[17px] font-semibold tracking-tight text-paper">
            {site.marca}
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg px-3 py-2 text-sm font-medium text-fog transition-colors hover:bg-white/5 hover:text-paper"
              activeProps={{ className: "bg-signal/10 text-signal hover:text-signal" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contato" className="btn-base btn-primary hidden sm:inline-flex">
            Solicitar orçamento
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="btn-base btn-quiet lg:hidden"
          >
            {open ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          className="border-t border-graphite bg-background/95 backdrop-blur-xl lg:hidden"
        >
          <ul className="container-page flex flex-col gap-1 py-3">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-silver hover:bg-white/5 hover:text-paper"
                  activeProps={{ className: "bg-signal/10 text-signal" }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <Link
                to="/contato"
                onClick={() => setOpen(false)}
                className="btn-base btn-primary w-full"
              >
                Solicitar orçamento
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
