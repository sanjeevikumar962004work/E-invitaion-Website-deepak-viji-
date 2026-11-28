import { useMemo } from 'react';

// ── 5-petal cherry blossom ──────────────────────────────────────────────────
function Blossom({ size, color, centerColor }) {
  // 5 petals evenly spaced using rotation
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx="20"
          cy="11"
          rx="5.5"
          ry="9.5"
          fill={color}
          transform={`rotate(${angle}, 20, 20)`}
        />
      ))}
      {/* Center dot */}
      <circle cx="20" cy="20" r="4" fill={centerColor} />
      <circle cx="20" cy="20" r="2" fill="#fff8" />
    </svg>
  );
}

// ── Paired leaf sprig ───────────────────────────────────────────────────────
function LeafSprig({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left leaf */}
      <path
        d="M20 30 Q10 20 14 10 Q18 18 20 30Z"
        fill="#86efac"
        stroke="#4ade80"
        strokeWidth="0.7"
      />
      {/* Right leaf */}
      <path
        d="M20 30 Q30 20 26 10 Q22 18 20 30Z"
        fill="#6ee7b7"
        stroke="#34d399"
        strokeWidth="0.7"
      />
      {/* Stem */}
      <path d="M20 30 L20 38" stroke="#4ade80" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

// ── Blossom varieties matching reference ───────────────────────────────────
const VARIANTS = [
  { type: 'blossom', color: '#f9a8d4', centerColor: '#fde68a' },   // soft pink
  { type: 'blossom', color: '#fca5a5', centerColor: '#fef08a' },   // rose pink
  { type: 'blossom', color: '#f472b6', centerColor: '#fef9c3' },   // deep pink
  { type: 'blossom', color: '#e9d5ff', centerColor: '#fde68a' },   // lavender
  { type: 'blossom', color: '#c084fc', centerColor: '#fef9c3' },   // purple-pink
  { type: 'leaf' },
  { type: 'leaf' },
];

// Generate particles once (stable across renders)
const PARTICLES = Array.from({ length: 30 }, (_, i) => {
  const v = VARIANTS[i % VARIANTS.length];
  return {
    id: i,
    left: Math.random() * 100,
    size: v.type === 'leaf' ? 12 + Math.random() * 10 : 10 + Math.random() * 12,
    duration: 16 + Math.random() * 16,
    delay: -(Math.random() * 24),
    swayDuration: 3 + Math.random() * 3,
    swayDelay: -(Math.random() * 4),
    swayAmt: 30 + Math.random() * 50,
    opacity: 0.55 + Math.random() * 0.4,
    ...v,
  };
});

export default function FallingPetals() {
  return (
    <>
      {/* Keyframes injected once */}
      <style>{`
        @keyframes petalFall {
          0%   { transform: translateY(-60px) rotate(0deg);   }
          100% { transform: translateY(110vh)  rotate(360deg); }
        }
        @keyframes petalSway {
          0%   { margin-left: 0px; }
          50%  { margin-left: var(--sway); }
          100% { margin-left: 0px; }
        }
      `}</style>

      <div
        className="fixed inset-0 pointer-events-none overflow-hidden z-10"
        aria-hidden="true"
      >
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute top-[-60px]"
            style={{
              left: `${p.left}%`,
              opacity: p.opacity,
              '--sway': `${p.swayAmt}px`,
              animation: `petalFall ${p.duration}s ${p.delay}s linear infinite,
                          petalSway ${p.swayDuration}s ${p.swayDelay}s ease-in-out infinite`,
            }}
          >
            {p.type === 'leaf' ? (
              <LeafSprig size={p.size} />
            ) : (
              <Blossom size={p.size} color={p.color} centerColor={p.centerColor} />
            )}
          </div>
        ))}
      </div>
    </>
  );
}

