/** Faixa de palavras grandes em movimento contínuo, separadas por um ponto de terracota. */
export function Marquee({
  items,
  reverse = false,
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  /** Uma cópia da lista. A segunda cópia é só para o loop e fica oculta para leitores de tela. */
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className={className}>
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee ${reverse ? "marquee-rev" : ""}`}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
