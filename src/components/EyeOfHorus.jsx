// Basit, çizgi hâlinde bir Horus'un Gözü (wedjat).
export default function EyeOfHorus({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 44" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9 Q30 1 58 8" />
        <path d="M8 21 Q28 8 50 19 L61 19" />
        <path d="M8 21 Q28 30 50 19" />
        <path d="M23 27 L18 40" />
        <path d="M32 27 Q35 39 43 38 Q49 37 48 32 Q47 28 43 30" />
      </g>
      <circle cx="28" cy="18" r="5" fill="currentColor" />
    </svg>
  );
}
