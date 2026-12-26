type ShapeProps = { className?: string; color?: string };

export function Heart({ className, color = "currentColor" }: ShapeProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill={color}
        d="M12 21C5.6 16.2 2 12.6 2 8.4 2 5.3 4.3 3 7.2 3c2 0 3.8 1.1 4.8 2.9C13 4.1 14.8 3 16.8 3 19.7 3 22 5.3 22 8.4c0 4.2-3.6 7.8-10 12.6Z"
      />
    </svg>
  );
}

export function Star({ className, color = "currentColor" }: ShapeProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill={color}
        d="M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11Z"
      />
    </svg>
  );
}

export function Petal({ className, color = "currentColor" }: ShapeProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill={color} d="M12 23C4 17 3 8 9 2l3 3 3-3c6 6 5 15-3 21Z" />
    </svg>
  );
}

const PETAL_ANGLES = [0, 72, 144, 216, 288];

export function Blossom({ className, color = "#ffb3cd" }: ShapeProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {PETAL_ANGLES.map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle} 24 24)`}
          fill={color}
          d="M24 24C15 18 15 8 20 3l4 3.5L28 3c5 5 5 15-4 21Z"
        />
      ))}
      <circle cx="24" cy="24" r="4.5" fill="#d9487f" />
      <circle cx="24" cy="24" r="2" fill="#ffe3a8" />
    </svg>
  );
}

export function Dot({ className, color = "currentColor" }: ShapeProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill={color} opacity="0.35" />
      <circle cx="12" cy="12" r="5" fill={color} />
    </svg>
  );
}

export function Ribbon({ className, color = "currentColor" }: ShapeProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="8" y="3" width="8" height="18" rx="2" fill={color} />
    </svg>
  );
}

/** Twelve-lobed flower outline, used behind the countdown numbers. */
export function Scallop({ className, color = "currentColor" }: ShapeProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="40" fill={color} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx="50"
          cy="11"
          r="11"
          fill={color}
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
    </svg>
  );
}
