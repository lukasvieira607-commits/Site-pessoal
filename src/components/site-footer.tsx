import { Link } from "@tanstack/react-router";
import { nav, site, whatsappLink } from "@/lib/site";

/** Rodapé escuro com apresentação da marca, navegação e canais de contato. */
export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-page grid gap-12 border-t border-paper/15 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl tracking-[-0.02em]">{site.marca}</p>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper/70">
            {site.descricao}
          </p>
          <p className="mt-4 text-sm text-paper/55">Atendo clientes em todo o Brasil.</p>
        </div>

        <nav aria-label="Rodapé">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre">Navegação</p>
          <ul className="mt-5 space-y-2.5">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link-line text-[15px] text-paper/80 hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre">Contato</p>
          <ul className="mt-5 space-y-2.5 text-[15px]">
            <li>
              <a
                className="link-line text-paper/80 hover:text-paper"
                href={whatsappLink()}
                rel="noopener"
              >
                WhatsApp: {site.whatsapp}
              </a>
            </li>
            <li>
              <a
                className="link-line break-all text-paper/80 hover:text-paper"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page border-t border-paper/15 py-6 text-sm text-paper/50">
        © {new Date().getFullYear()} {site.marca}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
