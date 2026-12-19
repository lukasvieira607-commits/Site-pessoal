import { useId } from "react";

/** Selo redondo com texto girando em volta das iniciais, como um carimbo de ateliê. */
export function Seal({ className = "" }: { className?: string }) {
  const id = useId();
  const pathId = `${id}-circle`;

  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <path id={pathId} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
      </defs>
      <circle cx="60" cy="60" r="59" fill="var(--color-ochre)" />
      <g className="seal-ring">
        <text
          fontSize="8.6"
          fontWeight="600"
          fill="var(--color-ink)"
          style={{ fontFamily: "var(--font-sans)", textTransform: "uppercase" }}
        >
          <textPath href={`#${pathId}`} textLength="276" lengthAdjust="spacing">
            Sites sob medida · Todo o Brasil ·
          </textPath>
        </text>
      </g>
      <text
        x="60"
        y="70"
        textAnchor="middle"
        fontSize="30"
        fontStyle="italic"
        fill="var(--color-ink)"
        style={{ fontFamily: "var(--font-display)" }}
      >
        JL
      </text>
    </svg>
  );
}
