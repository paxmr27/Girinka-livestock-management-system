// Original SVG illustrations for the Girinka System — no external assets,
// styled to match the green/gold agricultural theme in index.css.

export function HeroIllustration() {
  return (
    <svg viewBox="0 0 600 260" width="100%" height="auto" role="img" aria-label="A cow grazing on green hills under the sun">
      {/* sky */}
      <rect x="0" y="0" width="600" height="260" fill="#eaf2ec" rx="14" />

      {/* sun */}
      <circle cx="90" cy="70" r="34" fill="#d98e2b" />
      <g stroke="#d98e2b" strokeWidth="4" strokeLinecap="round">
        <line x1="90" y1="16" x2="90" y2="2" />
        <line x1="138" y1="70" x2="152" y2="70" />
        <line x1="123" y1="35" x2="133" y2="25" />
      </g>

      {/* far hill */}
      <path d="M0,190 C120,140 200,170 320,150 C420,134 520,160 600,140 L600,260 L0,260 Z" fill="#3f8156" />
      {/* near hill */}
      <path d="M0,220 C100,180 220,210 340,190 C450,172 540,200 600,180 L600,260 L0,260 Z" fill="#1f5b34" />

      {/* cow body */}
      <g transform="translate(300,150)">
        <ellipse cx="0" cy="40" rx="72" ry="38" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="3" />
        <ellipse cx="-30" cy="30" rx="12" ry="9" fill="#8a5a34" />
        <ellipse cx="18" cy="55" rx="14" ry="10" fill="#8a5a34" />
        {/* legs */}
        <rect x="-55" y="66" width="12" height="30" rx="5" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="2.5" />
        <rect x="-20" y="70" width="12" height="30" rx="5" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="2.5" />
        <rect x="18" y="70" width="12" height="30" rx="5" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="2.5" />
        <rect x="50" y="66" width="12" height="30" rx="5" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="2.5" />
        {/* tail */}
        <path d="M-70,20 C-88,30 -90,50 -84,66" fill="none" stroke="#3a2c1a" strokeWidth="3" strokeLinecap="round" />
        {/* head */}
        <g transform="translate(66,-4)">
          <circle r="30" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="3" />
          <ellipse cx="-22" cy="-6" rx="9" ry="12" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="2.5" />
          <ellipse cx="22" cy="-6" rx="9" ry="12" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="2.5" />
          <path d="M-16,-24 C-22,-34 -14,-40 -8,-34" fill="none" stroke="#6b5a3a" strokeWidth="3" strokeLinecap="round" />
          <path d="M16,-24 C22,-34 14,-40 8,-34" fill="none" stroke="#6b5a3a" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-10" cy="-2" r="3" fill="#3a2c1a" />
          <circle cx="10" cy="-2" r="3" fill="#3a2c1a" />
          <ellipse cx="0" cy="16" rx="13" ry="9" fill="#e7b998" stroke="#3a2c1a" strokeWidth="2" />
          <circle cx="-5" cy="16" r="1.6" fill="#3a2c1a" />
          <circle cx="5" cy="16" r="1.6" fill="#3a2c1a" />
        </g>
      </g>

      {/* grass tufts */}
      <g stroke="#163f24" strokeWidth="3" strokeLinecap="round">
        <path d="M40,238 q4,-14 8,0" fill="none" />
        <path d="M56,242 q4,-16 8,0" fill="none" />
        <path d="M500,236 q4,-14 8,0" fill="none" />
        <path d="M520,242 q4,-16 8,0" fill="none" />
      </g>
    </svg>
  )
}

export function CowIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} role="img" aria-label="Cow">
      <circle cx="24" cy="24" r="24" fill="#eaf2ec" />
      <g transform="translate(24,25)">
        <circle r="14" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="2" />
        <ellipse cx="-11" cy="-3" rx="4.5" ry="6" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="1.6" />
        <ellipse cx="11" cy="-3" rx="4.5" ry="6" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="1.6" />
        <path d="M-8,-11 C-11,-16 -6,-19 -3,-16" fill="none" stroke="#6b5a3a" strokeWidth="2" strokeLinecap="round" />
        <path d="M8,-11 C11,-16 6,-19 3,-16" fill="none" stroke="#6b5a3a" strokeWidth="2" strokeLinecap="round" />
        <circle cx="-5" cy="-1" r="1.6" fill="#3a2c1a" />
        <circle cx="5" cy="-1" r="1.6" fill="#3a2c1a" />
        <ellipse cx="0" cy="7" rx="6.5" ry="4.5" fill="#e7b998" stroke="#3a2c1a" strokeWidth="1.2" />
      </g>
    </svg>
  )
}
 
export function FamilyIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} role="img" aria-label="Household">
      <circle cx="24" cy="24" r="24" fill="#eaf2ec" />
      <g fill="#1f5b34">
        <circle cx="18" cy="17" r="6" />
        <path d="M6,38 C6,28 12,24 18,24 C24,24 30,28 30,38 Z" />
      </g>
      <g fill="#d98e2b">
        <circle cx="32" cy="20" r="5" />
        <path d="M22,38 C22,30 27,27 32,27 C37,27 42,30 42,38 Z" />
      </g>
    </svg>
  )
}

export function VetIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} role="img" aria-label="Veterinary care">
      <circle cx="24" cy="24" r="24" fill="#eaf2ec" />
      <g fill="none" stroke="#1f5b34" strokeWidth="2.4" strokeLinecap="round">
        <path d="M16,12 L16,24 C16,29 20,32 24,32 C28,32 32,29 32,24 L32,12" />
        <circle cx="16" cy="10" r="2.4" fill="#1f5b34" stroke="none" />
        <circle cx="32" cy="10" r="2.4" fill="#1f5b34" stroke="none" />
        <path d="M24,32 L24,36" />
      </g>
      <circle cx="24" cy="40" r="4.2" fill="#d98e2b" />
    </svg>
  )
}

export function HandoffIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} role="img" aria-label="Calf pass-on">
      <circle cx="24" cy="24" r="24" fill="#eaf2ec" />
      <path d="M8,30 C8,24 12,22 16,22 L22,22" fill="none" stroke="#1f5b34" strokeWidth="4" strokeLinecap="round" />
      <path d="M40,30 C40,24 36,22 32,22 L26,22" fill="none" stroke="#d98e2b" strokeWidth="4" strokeLinecap="round" />
      <circle cx="24" cy="18" r="6" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="2" />
      <ellipse cx="19" cy="16" rx="2.4" ry="3.2" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="1.2" />
      <ellipse cx="29" cy="16" rx="2.4" ry="3.2" fill="#f5ecd8" stroke="#3a2c1a" strokeWidth="1.2" />
    </svg>
  )
}

export function BellIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} role="img" aria-label="Notifications">
      <circle cx="24" cy="24" r="24" fill="#eaf2ec" />
      <path
        d="M24,10 C19,10 17,14 17,18 C17,26 14,28 14,30 L34,30 C34,28 31,26 31,18 C31,14 29,10 24,10 Z"
        fill="#1f5b34"
      />
      <path d="M20,32 a4,4 0 0 0 8,0 Z" fill="#d98e2b" />
    </svg>
  )
}

export function StepIcon({ number, size = 34 }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} role="img" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#1f5b34" />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="18"
        fontWeight="600"
        fill="#fff"
      >
        {number}
      </text>
    </svg>
  )
}