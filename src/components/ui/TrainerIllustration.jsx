// Hand-drawn illustration of a woman Vedic Maths trainer at a chalkboard, in
// the warm cartoon style of learner-illustration.png. Inline SVG so the
// chalk writing can use the page's Caveat font.
const INK = '#2b1d16'
const SKIN = '#f2c29b'
const SKIN_SHADE = '#e3a97f'
const HAIR = '#2b1d16'
const TEAL = '#1f8a7e'
const TEAL_DEEP = '#176c63'
const GOLD = '#e2b23c'

export default function TrainerIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 485 440"
      className={className}
      role="img"
      aria-label="Illustration of a smiling woman Vedic Maths trainer pointing at a chalkboard that shows 25² = 625 and 48 × 12 = 576, holding a Vedic Maths book"
    >
      {/* soft background */}
      <circle cx="250" cy="250" r="200" fill="#fbecc8" />

      {/* lightbulb + maths signs */}
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" transform="translate(34 56)">
        <path d="M58 30v-12M30 42l-9-8M86 42l9-8M24 70H12M92 70h12" stroke={GOLD} strokeWidth="4" />
        <circle cx="58" cy="68" r="22" fill="#ffd54f" />
        <path d="M50 70l4 6 4-6 4 6 4-6" fill="none" strokeWidth="2.5" />
        <rect x="47" y="88" width="22" height="14" rx="3" fill="#7f8c99" />
        <path d="M47 95h22" strokeWidth="2" />
      </g>
      <g fill={TEAL} fontFamily="Caveat, 'Segoe Print', cursive" fontWeight="600">
        <text x="44" y="232" fontSize="46">+</text>
        <text x="34" y="296" fontSize="50">÷</text>
      </g>

      {/* chalkboard (kept inside the arched frame) */}
      <g>
        <rect x="246" y="92" width="186" height="150" rx="10" fill="#b07a3a" stroke={INK} strokeWidth="3" />
        <rect x="256" y="102" width="166" height="130" rx="5" fill="#2f5d50" />
        <g fontFamily="Caveat, 'Segoe Print', cursive" fontWeight="600">
          <text x="296" y="146" fontSize="31" fill="#fffaf0">
            25² = 625
          </text>
          <text x="304" y="190" fontSize="24" fill="#f1d9a0">
            48 × 12 = 576
          </text>
        </g>
        <path d="M306 200q36 6 72 0" stroke="#f1d9a0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M392 212l6 6 12-14" stroke="#9fe0c9" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="252" y="240" width="174" height="9" rx="3" fill="#8f5f2a" stroke={INK} strokeWidth="2.5" />
        <rect x="380" y="233" width="18" height="6" rx="2" fill="#fffaf0" />
      </g>
      {/* stars */}
      <g fill={GOLD} stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <path d="M466 250l5 10 11 1.5-8 7.5 2 11-10-5.5-10 5.5 2-11-8-7.5 11-1.5z" />
        <path d="M440 296l3 6 7 1-5 4.5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-4.5 7-1z" />
      </g>

      {/* hair behind */}
      <path
        d="M114 172C104 96 148 70 180 70c38 0 70 28 62 104-3 34-8 66-12 88H124c-4-24-8-56-10-90z"
        fill={HAIR}
      />
      {/* bun */}
      <circle cx="180" cy="58" r="22" fill={HAIR} stroke={INK} strokeWidth="2" />
      <path d="M166 50q14-8 28 0" stroke="#4a362b" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* body / kurta */}
      <path d="M92 440c0-120 28-196 86-208 58 12 86 88 86 208z" fill={TEAL} stroke={INK} strokeWidth="3" />
      <path d="M150 300c8 40 10 90 6 140M210 300c-8 40-10 90-6 140" stroke={TEAL_DEEP} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* neck + neckline */}
      <path d="M164 200h28v32l-14 22-14-22z" fill={SKIN} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M164 222l14 22 14-22" fill="none" stroke={SKIN_SHADE} strokeWidth="2" />
      {/* gold dupatta */}
      <path d="M112 262c26-22 52-28 66-16l34 194h-36z" fill={GOLD} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M122 270c18-14 34-18 46-12M184 420l-6-30" stroke="#b07a1f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <g fill="#b07a1f">
        <circle cx="160" cy="300" r="3" />
        <circle cx="166" cy="330" r="3" />
        <circle cx="172" cy="360" r="3" />
        <circle cx="178" cy="390" r="3" />
      </g>

      {/* raised arm with marker, pointing at the board */}
      <path d="M238 268q22-16 34-50" stroke={INK} strokeWidth="36" fill="none" strokeLinecap="round" />
      <path d="M238 268q22-16 34-50" stroke={TEAL} strokeWidth="29" fill="none" strokeLinecap="round" />
      <rect x="276" y="178" width="10" height="36" rx="3" fill={GOLD} stroke={INK} strokeWidth="2.5" transform="rotate(40 281 196)" />
      <circle cx="274" cy="214" r="15" fill={SKIN} stroke={INK} strokeWidth="3" />
      <path d="M266 208q6-6 12-2" stroke={SKIN_SHADE} strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* book held at the chest */}
      <path d="M118 266q-26 40-6 82" stroke={INK} strokeWidth="34" fill="none" strokeLinecap="round" />
      <path d="M118 266q-26 40-6 82" stroke={TEAL} strokeWidth="27" fill="none" strokeLinecap="round" />
      <g transform="rotate(-8 160 350)">
        <rect x="104" y="318" width="112" height="76" rx="4" fill="#2f6fb0" stroke={INK} strokeWidth="3" />
        <rect x="104" y="318" width="14" height="76" fill="#255b92" stroke={INK} strokeWidth="3" />
        <text x="166" y="350" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="13" fill="#fff">
          VEDIC
        </text>
        <text x="166" y="368" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="13" fill="#fff">
          MATHS
        </text>
      </g>
      <circle cx="116" cy="352" r="14" fill={SKIN} stroke={INK} strokeWidth="3" />

      {/* face */}
      <ellipse cx="128" cy="160" rx="9" ry="12" fill={SKIN} stroke={INK} strokeWidth="3" />
      <ellipse cx="226" cy="160" rx="9" ry="12" fill={SKIN} stroke={INK} strokeWidth="3" />
      <circle cx="127" cy="180" r="5" fill={GOLD} stroke={INK} strokeWidth="2" />
      <circle cx="227" cy="180" r="5" fill={GOLD} stroke={INK} strokeWidth="2" />
      <ellipse cx="177" cy="152" rx="48" ry="54" fill={SKIN} stroke={INK} strokeWidth="3" />
      {/* fringe with a middle parting */}
      <path d="M128 146c2-40 30-56 50-50 20-6 50 10 50 50-14-20-32-30-50-26-18-4-36 6-50 26z" fill={HAIR} />
      {/* bindi */}
      <circle cx="177" cy="126" r="3" fill="#c0392b" />
      {/* brows */}
      <path d="M147 136q10-7 20-2M187 134q10-5 20 2" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* eyes */}
      <ellipse cx="158" cy="154" rx="10" ry="11" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="196" cy="154" rx="10" ry="11" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx="159" cy="156" r="6.5" fill={INK} />
      <circle cx="197" cy="156" r="6.5" fill={INK} />
      <circle cx="161.5" cy="153" r="2.2" fill="#fff" />
      <circle cx="199.5" cy="153" r="2.2" fill="#fff" />
      <path d="M147 146l-4-4M207 146l4-4" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      {/* nose */}
      <path d="M177 160q-4 10 2 12" stroke={SKIN_SHADE} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* cheeks */}
      <ellipse cx="144" cy="176" rx="9" ry="6" fill="#f08a8a" opacity=".45" />
      <ellipse cx="210" cy="176" rx="9" ry="6" fill="#f08a8a" opacity=".45" />
      {/* smile */}
      <path d="M160 180q17 20 34 0z" fill="#9b3434" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M163 181q14 6 28 0" fill="#fff" />
    </svg>
  )
}
