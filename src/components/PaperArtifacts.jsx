/**
 * Subtle, non-illustrative tactile marks used across the contact sheet and paper:
 * - Chinagraph grease-pencil loop around selected frame numbers
 * - Faint coffee-ring stain for paper imperfections
 * - Darkroom registration crosshair
 */

export function GreasePencilLoop({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 68 38"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 21C7 11 20 5 35 6C52 7 62 14 60 22C58 31 41 34 25 32C12 30 6 24 13 15"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.82"
      />
    </svg>
  );
}

export function CoffeeRingStain({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer mug rim — irregular opacity, slightly broken */}
      <path
        d="M70 16C101 16 124 39 124 70C124 100 100 123 70 123C39 123 17 101 17 70C17 42 36 20 62 17"
        stroke="#8C6740"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.16"
      />
      <path
        d="M74 20C101 22 120 43 119 71C118 98 96 118 68 119C44 120 22 100 22 72"
        stroke="#73502D"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.12"
      />
      {/* Faint inner pooling crescent */}
      <path
        d="M106 38C117 50 121 67 116 84C112 97 103 107 90 113"
        stroke="#7A5633"
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0.065"
      />
    </svg>
  );
}

export function RegistrationMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path d="M12 2V22M2 12H22" stroke="currentColor" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}
