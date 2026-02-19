/**
 * Professional outline SVG icons for chatbot type cards.
 * Minimal, consistent style; color passed via CSS variable.
 */
const size = 24

const icons = {
  rules: (
    <svg viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),
  menu: (
    <svg viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
    </svg>
  ),
  ai: (
    <svg viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
      <path d="M9 9h6M9 13h6M9 17h6" />
      <path d="M12 5v14" />
    </svg>
  ),
  fusion: (
    <svg viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  voice: (
    <svg viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  ),
  gen: (
    <svg viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
      <path d="M5 17l1-2 2 1-1 2-2-1z" />
      <path d="M19 7l-1 2 2 1 1-2-2-1z" />
    </svg>
  ),
}

export default function CardIcon({ id, color }) {
  const icon = icons[id] || icons.rules
  return (
    <div
      className="card-icon"
      style={{ '--card-icon-color': color }}
    >
      {icon}
    </div>
  )
}
