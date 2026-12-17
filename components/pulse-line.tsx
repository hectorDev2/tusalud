/** Línea de pulso: el motivo gráfico de la marca. Un destello la recorre. Decorativa. */
const PATH = "M0 46h150l18-12 16 12h36l14-34 20 62 18-44 14 16h70l16-9 16 9h212"

export function PulseLine({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      {[false, true].map((glow) => (
        <svg
          key={String(glow)}
          viewBox="0 0 600 80"
          preserveAspectRatio="none"
          fill="none"
          className={`absolute inset-0 h-full w-full ${glow ? "pulse-sweep text-[#6ff0dc]" : ""}`}
        >
          <path d={PATH} stroke="currentColor" strokeWidth={glow ? 3 : 2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </div>
  )
}
