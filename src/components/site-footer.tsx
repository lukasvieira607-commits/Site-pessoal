import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { nav, site, whatsappLink } from "@/lib/site";

/** Rodapé com apresentação da marca, navegação e canais de contato. */
export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-graphite bg-onyx py-14">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-signal/60 to-transparent"
      />
      <div className="container-page grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-3 font-display text-xl font-semibold tracking-tight text-paper">
            <span aria-hidden="true" className="logo-mark">
              {site.marca.split(" ")[0]}
            </span>
            {site.marca}
          </p>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">{site.descricao}</p>
          <p className="mt-4 font-mono text-xs text-ash">Atendemos clientes em nível nacional</p>
        </div>

        <nav aria-label="Rodapé">
          <p className="eyebrow">Navegação</p>
          <ul className="mt-5 space-y-2.5">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-fog transition-colors hover:text-signal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Contato</p>
          <ul className="mt-5 space-y-3 text-sm text-fog">
            <li>
              <a
                className="inline-flex items-center gap-2.5 transition-colors hover:text-signal"
                href={whatsappLink()}
                rel="noopener"
              >
                <MessageCircle aria-hidden="true" className="size-4 text-signal" />
                Conversar no WhatsApp
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-signal"
                href={`mailto:${site.email}`}
              >
                <Mail aria-hidden="true" className="size-4 shrink-0 text-signal" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page mt-12 border-t border-graphite pt-6 font-mono text-xs text-ash">
        © {new Date().getFullYear()} {site.marca}. Todos os direitos reservados
      </div>
    </footer>
  );
}
