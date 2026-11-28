import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Subtle grid pattern of gold plus signs for the envelope texture
function EnvelopePattern() {
  return (
    <defs>
      <pattern id="gold-plus-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path
          d="M 12,9 L 12,15 M 9,12 L 15,12"
          stroke="#C9A84C"
          strokeWidth="0.8"
          opacity="0.35"
        />
      </pattern>
    </defs>
  );
}

// Organic Gold Wax Seal with "SI" Monogram
function WaxSeal() {
  return (
    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffe699_0%,#C9A84C_50%,#8a6a20_100%)] shadow-[0_6px_20px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.3)] flex items-center justify-center relative cursor-pointer">
      {/* Outer organic wavy edge */}
      <div className="absolute -inset-1 rounded-[52%_48%_55%_45%/45%_55%_48%_52%] border-[3px] border-[#b08a2a] opacity-60" />
      {/* Monogram "SI" */}
      <span className="font-['Great_Vibes',cursive] text-2xl sm:text-3xl font-bold text-[#5c461f] drop-shadow-[1px_1px_1px_rgba(255,255,255,0.4)] select-none">
        DV
      </span>
    </div>
  );
}

// Mini preview invitation card that slides out of the envelope
function InnerCard() {
  return (
    <div className="w-full h-full bg-gradient-to-b from-[#FDF6E3] to-[#F5ECD7] rounded-xl p-3 sm:p-5 shadow-md border-2 border-[#C9A84C]/30 flex flex-col items-center justify-center text-center box-border">
      <img
        src="/ganesha-icon.webp"
        alt="Lord Ganesha"
        className="w-8 sm:w-10 h-auto mb-1 sm:mb-2 object-contain"
      />
      <h3 className="font-['Great_Vibes',cursive] text-xl sm:text-2xl text-[#800020] mb-0.5">
        Wedding Invitation
      </h3>
      <p className="font-['Playfair_Display',serif] text-[10px] sm:text-xs italic text-[#800020] tracking-wider">
        Deepak &amp; Vijayalakshmi
      </p>
    </div>
  );
}

export default function EnvelopeHero({ onOpen }) {
  const [stage, setStage] = useState('closed'); // closed -> opening -> sliding -> opened

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('opening');

    // Step 1: Flap opens
    setTimeout(() => {
      setStage('sliding');
    }, 700);

    // Step 2: Card slides out, then trigger parent onOpen
    setTimeout(() => {
      setStage('opened');
      onOpen();
    }, 1800);
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 overflow-hidden relative select-none">
      {/* Envelope Container */}
      <div
        onClick={handleOpen}
        className="relative cursor-pointer max-w-[320px] w-[85vw] aspect-[4/5] mx-auto"
        style={{ perspective: 1000 }}
      >
        {/* 1. ENVELOPE BACK */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(128,0,32,0.3)] z-[1]">
          <svg viewBox="0 0 320 400" className="w-full h-full block">
            <EnvelopePattern />
            <rect width="320" height="400" fill="#69041a" />
            <rect width="320" height="400" fill="url(#gold-plus-grid)" />
          </svg>
        </div>

        {/* 2. INNER CARD (Tucked inside when closed, slides up when opened) */}
        <AnimatePresence>
          {stage !== 'opened' && (
            <motion.div
              className="absolute left-[6%] right-[6%] top-[30%] bottom-[4%] z-[2]"
              style={{ transformOrigin: 'bottom center' }}
              initial={{ y: 0, scale: 0.95 }}
              animate={
                stage === 'sliding'
                  ? { y: '-75%', scale: 1.02 }
                  : { y: 0, scale: 0.95 }
              }
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
            >
              <InnerCard />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3. FRONT FLAPS (Left, Right, Bottom - overlaying the card) */}
        <div className="absolute inset-0 z-[3] pointer-events-none">
          <svg viewBox="0 0 320 400" className="w-full h-full block">
            {/* Left Flap */}
            <polygon points="0,0 160,200 0,400" fill="#780721" />
            <polygon points="0,0 160,200 0,400" fill="url(#gold-plus-grid)" />
            <polygon points="0,0 160,200 0,400" fill="none" stroke="#520112" strokeWidth="1" />

            {/* Right Flap */}
            <polygon points="320,0 160,200 320,400" fill="#780721" />
            <polygon points="320,0 160,200 320,400" fill="url(#gold-plus-grid)" />
            <polygon points="320,0 160,200 320,400" fill="none" stroke="#520112" strokeWidth="1" />

            {/* Bottom Flap */}
            <polygon points="0,400 160,200 320,400" fill="#820926" />
            <polygon points="0,400 160,200 320,400" fill="url(#gold-plus-grid)" />
            <polygon points="0,400 160,200 320,400" fill="none" stroke="#520112" strokeWidth="1" />
          </svg>
        </div>

        {/* 4. TOP FLAP (Framer Motion 3D rotate) */}
        <motion.div
          className="absolute top-0 left-0 w-full h-[50%]"
          style={{
            transformOrigin: 'top center',
            zIndex: stage === 'closed' || stage === 'opening' ? 4 : 0,
          }}
          initial={{ rotateX: 0 }}
          animate={stage !== 'closed' ? { rotateX: 180 } : { rotateX: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 320 200" className="w-full h-full block">
            <polygon points="0,0 160,200 320,0" fill="#8d0d2d" />
            <polygon points="0,0 160,200 320,0" fill="url(#gold-plus-grid)" />
            <polygon points="0,0 160,200 320,0" fill="none" stroke="#520112" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* 5. WAX SEAL */}
        <AnimatePresence>
          {stage === 'closed' && (
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[5]"
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <WaxSeal />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Invitation Info below Envelope */}
      <motion.div
        className="mt-6 sm:mt-8 text-center pointer-events-none px-4"
        animate={stage !== 'closed' ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="font-['Playfair_Display',serif] text-xs sm:text-sm italic text-[#800020] mb-1">
          You&apos;re invited to
        </p>

        <h1 className="font-['Great_Vibes',cursive] text-3xl sm:text-4xl md:text-5xl text-[#800020] leading-tight mb-1">
          Deepak weds Vijayalakshmi
        </h1>

        <p className="font-['Great_Vibes',cursive] text-xl sm:text-2xl text-[#C9A84C] mb-3">
          Wedding Invitation
        </p>

        <motion.p
          className="font-sans text-[11px] sm:text-xs text-[#a05050] italic"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          Tap the envelope to open your invitation
        </motion.p>
      </motion.div>
    </div>
  );
}
