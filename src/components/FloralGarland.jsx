import { motion } from 'framer-motion';

export default function FloralGarland() {
  return (
    <div className="w-full relative select-none pointer-events-none z-30">
      <svg
        viewBox="0 0 1800 190"
        className="w-full h-auto block filter drop-shadow-lg"
        preserveAspectRatio="xMidYMin meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gold Gradient */}
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="40%" stopColor="#D4AF37" />
            <stop offset="80%" stopColor="#AA7C11" />
            <stop offset="100%" stopColor="#5D4037" />
          </linearGradient>

          {/* Marigold Orange */}
          <g id="marigold-orange">
            <circle cx="0" cy="0" r="14" fill="#E65100" />
            <circle cx="0" cy="-10" r="4.5" fill="#FF8F00" />
            <circle cx="7" cy="-7" r="4.5" fill="#FF8F00" />
            <circle cx="10" cy="0" r="4.5" fill="#FF8F00" />
            <circle cx="7" cy="7" r="4.5" fill="#FF8F00" />
            <circle cx="0" cy="10" r="4.5" fill="#FF8F00" />
            <circle cx="-7" cy="7" r="4.5" fill="#FF8F00" />
            <circle cx="-10" cy="0" r="4.5" fill="#FF8F00" />
            <circle cx="-7" cy="-7" r="4.5" fill="#FF8F00" />
            <circle cx="0" cy="0" r="8" fill="#FF9800" />
            <circle cx="0" cy="-5" r="3" fill="#FFB74D" />
            <circle cx="4" cy="-3" r="3" fill="#FFB74D" />
            <circle cx="5" cy="1" r="3" fill="#FFB74D" />
            <circle cx="3" cy="5" r="3" fill="#FFB74D" />
            <circle cx="-3" cy="5" r="3" fill="#FFB74D" />
            <circle cx="-5" cy="1" r="3" fill="#FFB74D" />
            <circle cx="-4" cy="-3" r="3" fill="#FFB74D" />
            <circle cx="0" cy="0" r="4.5" fill="#FFD54F" />
            <circle cx="0" cy="0" r="2" fill="#FFE082" />
          </g>

          {/* Marigold Yellow */}
          <g id="marigold-yellow">
            <circle cx="0" cy="0" r="14" fill="#F57F17" />
            <circle cx="0" cy="-10" r="4.5" fill="#FBC02D" />
            <circle cx="7" cy="-7" r="4.5" fill="#FBC02D" />
            <circle cx="10" cy="0" r="4.5" fill="#FBC02D" />
            <circle cx="7" cy="7" r="4.5" fill="#FBC02D" />
            <circle cx="0" cy="10" r="4.5" fill="#FBC02D" />
            <circle cx="-7" cy="7" r="4.5" fill="#FBC02D" />
            <circle cx="-10" cy="0" r="4.5" fill="#FBC02D" />
            <circle cx="-7" cy="-7" r="4.5" fill="#FBC02D" />
            <circle cx="0" cy="0" r="8" fill="#FDD835" />
            <circle cx="0" cy="-5" r="3" fill="#FFEE58" />
            <circle cx="4" cy="-3" r="3" fill="#FFEE58" />
            <circle cx="5" cy="1" r="3" fill="#FFEE58" />
            <circle cx="3" cy="5" r="3" fill="#FFEE58" />
            <circle cx="-3" cy="5" r="3" fill="#FFEE58" />
            <circle cx="-5" cy="1" r="3" fill="#FFEE58" />
            <circle cx="-4" cy="-3" r="3" fill="#FFEE58" />
            <circle cx="0" cy="0" r="4.5" fill="#FFF59D" />
            <circle cx="0" cy="0" r="2" fill="#FFFFFF" />
          </g>

          {/* Rose Red */}
          <g id="rose-red">
            <circle cx="0" cy="0" r="12" fill="#580011" />
            <path d="M-9,-4 C-6,-11 6,-11 9,-4 C12,4 4,11 -4,11 C-11,8 -11,-1 -9,-4 Z" fill="#800020" />
            <path d="M-6,-2 C-4,-7 4,-7 6,-2 C8,3 3,8 -3,8 C-8,5 -8,0 -6,-2 Z" fill="#C62828" />
            <path d="M-3,-1 C-2,-4 2,-4 3,-1 C4,2 1,5 -2,5 C-5,3 -4,-1 -3,-1 Z" fill="#E53935" />
            <circle cx="0" cy="0" r="2.5" fill="#FFCDD2" />
          </g>

          {/* Jasmine White */}
          <g id="jasmine">
            <path d="M0,0 L-3,-10 C0,-14 3,-14 3,-10 Z" fill="#FFFFFF" />
            <path d="M0,0 L8,-6 C12,-4 11,1 7,4 Z" fill="#FFFFFF" />
            <path d="M0,0 L6,8 C6,12 1,11 -2,7 Z" fill="#FFFFFF" />
            <path d="M0,0 L-6,8 C-10,7 -9,2 -5,-2 Z" fill="#FFFFFF" />
            <path d="M0,0 L-9,-4 C-12,-8 -7,-11 -3,-7 Z" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="3" fill="#FFF59D" />
          </g>

          {/* Mango Leaf */}
          <g id="mango-leaf">
            <path d="M0,0 Q14,-22 30,-6 Q15,14 0,0 Z" fill="#1B5E20" />
            <path d="M2,0 Q14,-18 28,-6 Q15,10 2,0 Z" fill="#2E7D32" />
            <path d="M0,0 Q15,-6 28,-6" stroke="#C9A84C" strokeWidth="0.8" fill="none" />
          </g>

          {/* Gold Bell */}
          <g id="gold-bell">
            <circle cx="0" cy="-12" r="3" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
            <path d="M-9,0 C-9,-9 -6,-11 0,-11 C6,-11 9,-9 9,0 C11,2 11,4 9,4 L-9,4 C-11,4 -11,2 -9,0 Z" fill="url(#goldGrad)" />
            <circle cx="0" cy="6" r="2.5" fill="#5D4037" />
            <rect x="-9" y="2" width="18" height="2" rx="1" fill="#FFF59D" opacity="0.7" />
          </g>
        </defs>

        {/* ── Top Mango Leaf & Jasmine Garland Ribbon (Full Width) ── */}
        <g id="top-mango-toran">
          {/* Main Top Ribbon Strand */}
          <line x1="0" y1="6" x2="1800" y2="6" stroke="#C9A84C" strokeWidth="3" />

          {/* Repeating Mango Leaves along top */}
          {[...Array(45)].map((_, i) => {
            const x = i * 42 + 10;
            return (
              <g key={`leaf-${i}`}>
                <use href="#mango-leaf" transform={`translate(${x}, 6) rotate(35)`} />
                <use href="#mango-leaf" transform={`translate(${x + 14}, 6) rotate(-35) scale(-1, 1)`} />
                <use href="#jasmine" transform={`translate(${x + 7}, 16) scale(0.85)`} />
              </g>
            );
          })}
        </g>

        {/* ── Main Scalloped Garland Arches (6 Swags) ── */}
        <g id="swags">
          {/* Swag Guide Paths & Flowers */}
          {[
            { cx: 150, cy: 75, startX: 0, endX: 300 },
            { cx: 450, cy: 75, startX: 300, endX: 600 },
            { cx: 750, cy: 75, startX: 600, endX: 900 },
            { cx: 1050, cy: 75, startX: 900, endX: 1200 },
            { cx: 1350, cy: 75, startX: 1200, endX: 1500 },
            { cx: 1650, cy: 75, startX: 1500, endX: 1800 },
          ].map((swag, sIdx) => {
            // Draw scalloped curve of marigolds
            const flowerCount = 13;
            return (
              <g key={`swag-${sIdx}`}>
                {/* Secondary Jasmine/Rose Curve Behind */}
                {[...Array(flowerCount - 1)].map((_, fIdx) => {
                  const t = (fIdx + 0.5) / (flowerCount - 1);
                  const x = swag.startX + t * (swag.endX - swag.startX);
                  // Quadratic bezier formula y
                  const y = (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * (swag.cy + 22) + t * t * 12;
                  return (
                    <g key={`sub-flower-${fIdx}`}>
                      <use href="#rose-red" transform={`translate(${x}, ${y}) scale(0.85)`} />
                    </g>
                  );
                })}

                {/* Primary Marigold Curve */}
                {[...Array(flowerCount)].map((_, fIdx) => {
                  const t = fIdx / (flowerCount - 1);
                  const x = swag.startX + t * (swag.endX - swag.startX);
                  const y = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * swag.cy + t * t * 10;
                  const isOrange = fIdx % 2 === 0;
                  return (
                    <use
                      key={`main-flower-${fIdx}`}
                      href={isOrange ? '#marigold-orange' : '#marigold-yellow'}
                      transform={`translate(${x}, ${y})`}
                    />
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* ── Vertical Hanging Garland Strands (Tassels) ── */}
        <g id="hanging-strands">
          {/* 1. Leftmost Strand (x = 25) */}
          <g transform="translate(25, 10)">
            <line x1="0" y1="0" x2="0" y2="135" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 3" />
            <use href="#marigold-orange" transform="translate(0, 15)" />
            <use href="#jasmine" transform="translate(0, 34) scale(0.9)" />
            <use href="#marigold-yellow" transform="translate(0, 52)" />
            <use href="#jasmine" transform="translate(0, 71) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 89)" />
            <use href="#rose-red" transform="translate(0, 108)" />
            <use href="#gold-bell" transform="translate(0, 130)" />
          </g>

          {/* 2. Strand (x = 300) */}
          <g transform="translate(300, 10)">
            <line x1="0" y1="0" x2="0" y2="155" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 3" />
            <use href="#marigold-yellow" transform="translate(0, 15)" />
            <use href="#jasmine" transform="translate(0, 33) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 50)" />
            <use href="#jasmine" transform="translate(0, 68) scale(0.9)" />
            <use href="#marigold-yellow" transform="translate(0, 85)" />
            <use href="#jasmine" transform="translate(0, 103) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 122)" />
            <use href="#gold-bell" transform="translate(0, 146)" />
          </g>

          {/* 3. Strand (x = 600) */}
          <g transform="translate(600, 10)">
            <line x1="0" y1="0" x2="0" y2="135" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 3" />
            <use href="#marigold-orange" transform="translate(0, 15)" />
            <use href="#jasmine" transform="translate(0, 34) scale(0.9)" />
            <use href="#marigold-yellow" transform="translate(0, 52)" />
            <use href="#jasmine" transform="translate(0, 71) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 89)" />
            <use href="#rose-red" transform="translate(0, 108)" />
            <use href="#gold-bell" transform="translate(0, 130)" />
          </g>

          {/* 4. CENTER Master Strand (x = 900) - Longest & Most Elaborate */}
          <g transform="translate(900, 10)">
            <line x1="0" y1="0" x2="0" y2="175" stroke="#C9A84C" strokeWidth="2" strokeDasharray="3 3" />
            <use href="#rose-red" transform="translate(0, 12)" />
            <use href="#marigold-orange" transform="translate(0, 30)" />
            <use href="#jasmine" transform="translate(0, 48) scale(0.9)" />
            <use href="#marigold-yellow" transform="translate(0, 65)" />
            <use href="#jasmine" transform="translate(0, 83) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 100)" />
            <use href="#jasmine" transform="translate(0, 118) scale(0.9)" />
            <use href="#marigold-yellow" transform="translate(0, 136)" />
            <use href="#rose-red" transform="translate(0, 154)" />
            <use href="#gold-bell" transform="translate(0, 175) scale(1.15)" />
          </g>

          {/* 5. Strand (x = 1200) */}
          <g transform="translate(1200, 10)">
            <line x1="0" y1="0" x2="0" y2="135" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 3" />
            <use href="#marigold-orange" transform="translate(0, 15)" />
            <use href="#jasmine" transform="translate(0, 34) scale(0.9)" />
            <use href="#marigold-yellow" transform="translate(0, 52)" />
            <use href="#jasmine" transform="translate(0, 71) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 89)" />
            <use href="#rose-red" transform="translate(0, 108)" />
            <use href="#gold-bell" transform="translate(0, 130)" />
          </g>

          {/* 6. Strand (x = 1500) */}
          <g transform="translate(1500, 10)">
            <line x1="0" y1="0" x2="0" y2="155" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 3" />
            <use href="#marigold-yellow" transform="translate(0, 15)" />
            <use href="#jasmine" transform="translate(0, 33) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 50)" />
            <use href="#jasmine" transform="translate(0, 68) scale(0.9)" />
            <use href="#marigold-yellow" transform="translate(0, 85)" />
            <use href="#jasmine" transform="translate(0, 103) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 122)" />
            <use href="#gold-bell" transform="translate(0, 146)" />
          </g>

          {/* 7. Rightmost Strand (x = 1775) */}
          <g transform="translate(1775, 10)">
            <line x1="0" y1="0" x2="0" y2="135" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 3" />
            <use href="#marigold-orange" transform="translate(0, 15)" />
            <use href="#jasmine" transform="translate(0, 34) scale(0.9)" />
            <use href="#marigold-yellow" transform="translate(0, 52)" />
            <use href="#jasmine" transform="translate(0, 71) scale(0.9)" />
            <use href="#marigold-orange" transform="translate(0, 89)" />
            <use href="#rose-red" transform="translate(0, 108)" />
            <use href="#gold-bell" transform="translate(0, 130)" />
          </g>
        </g>
      </svg>
    </div>
  );
}
