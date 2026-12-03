// Inline SVG arrows. Unicode arrows such as ↗ render as color emoji on some
// systems (Windows), so icons are drawn instead. All are decorative.

const base = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function ArrowUpRight({ className = "h-4 w-4" }) {
  return (
    <svg {...base} className={className}>
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export function ArrowDown({ className = "h-4 w-4" }) {
  return (
    <svg {...base} className={className}>
      <path d="M8 3v10M4 9l4 4 4-4" />
    </svg>
  );
}

export function ArrowUp({ className = "h-4 w-4" }) {
  return (
    <svg {...base} className={className}>
      <path d="M8 13V3M4 7l4-4 4 4" />
    </svg>
  );
}

export function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg {...base} className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
