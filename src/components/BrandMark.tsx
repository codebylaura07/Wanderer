// Logo do Wanderer, desenhado em SVG: um planeta com uma órbita.
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.7" />
      <ellipse
        cx="24"
        cy="24"
        rx="22"
        ry="8"
        transform="rotate(-35 24 24)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="40" cy="13" r="3" fill="currentColor" />
      <path d="M20 20l8 8M28 20l-8 8" stroke="currentColor" strokeWidth="1" opacity=".5" />
    </svg>
  );
}
