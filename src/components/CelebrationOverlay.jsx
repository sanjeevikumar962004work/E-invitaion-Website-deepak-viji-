import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function createParticle(id) {
  const colors = [
    "#C9A84C","#f6d365","#800020","#ff8fab","#fbc2eb",
    "#a78bfa","#34d399","#fbbf24","#f87171","#60a5fa",
  ];
  const shapes = ["circle","rect","triangle"];
  return {
    id,
    x: 10 + Math.random() * 80,
    y: 10 + Math.random() * 80,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape: shapes[Math.floor(Math.random() * shapes.length)],
    size: 8 + Math.random() * 14,
    vx: (Math.random() - 0.5) * 60,
    vy: -(20 + Math.random() * 40),
    gravity: 4 + Math.random() * 4,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 20,
    life: 1,
  };
}

function ConfettiCanvas({ active }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    for (let i = 0; i < 200; i++) particlesRef.current.push(createParticle(i));
    frameRef.current = 0;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      frameRef.current++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (frameRef.current % 8 === 0 && frameRef.current < 180) {
        for (let i = 0; i < 15; i++) particlesRef.current.push(createParticle(Date.now() + i));
      }

      particlesRef.current = particlesRef.current.filter((p) => {
        p.vy += p.gravity * 0.05;
        p.x += p.vx * 0.016;
        p.y += p.vy * 0.016;
        p.rotation += p.rotSpeed;
        p.life -= 0.004;
        if (p.life <= 0) return false;

        const px = (p.x / 100) * canvas.width;
        const py = (p.y / 100) * canvas.height;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        if (p.shape === "circle") {
          ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill();
        } else if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath(); ctx.moveTo(0, -p.size/2); ctx.lineTo(p.size/2, p.size/2); ctx.lineTo(-p.size/2, p.size/2); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        return true;
      });

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener("resize", resize); particlesRef.current = []; };
  }, [active]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 9999 }} />;
}

const EMOJIS = ["🎉","💍","🌸","🎊","✨","💐","🌺","🎆","💛","❤️"];

function EmojiParticle({ emoji, left, bottom }) {
  const dy = -(80 + Math.random() * 120);
  const dx = (Math.random() - 0.5) * 80;
  return (
    <motion.div
      className="fixed pointer-events-none text-2xl sm:text-3xl select-none"
      style={{ zIndex: 10000, left, bottom }}
      initial={{ opacity: 1, scale: 0, y: 0, x: 0 }}
      animate={{ opacity: [1, 1, 0], scale: [0, 1.4, 1], y: dy, x: dx }}
      transition={{ duration: 2 + Math.random(), ease: "easeOut" }}
    >
      {emoji}
    </motion.div>
  );
}

export default function CelebrationOverlay({ active }) {
  const [emojis, setEmojis] = useState([]);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (!active) return;
    const spawnWave = () => {
      const batch = Array.from({ length: 12 }, (_, i) => ({
        id: `${Date.now()}-${i}`,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        left: `${5 + Math.random() * 90}%`,
        bottom: `${5 + Math.random() * 30}%`,
      }));
      setEmojis((prev) => [...prev, ...batch]);
      setTimeout(() => setEmojis((prev) => prev.filter((e) => !batch.find((b) => b.id === e.id))), 4000);
    };
    setShowBanner(true);
    spawnWave();
    const t1 = setTimeout(spawnWave, 600);
    const t2 = setTimeout(spawnWave, 1300);
    const t3 = setTimeout(spawnWave, 2200);
    const t4 = setTimeout(spawnWave, 3200);
    const t5 = setTimeout(() => setShowBanner(false), 5000);
    return () => { [t1,t2,t3,t4,t5].forEach(clearTimeout); };
  }, [active]);

  return (
    <>
      <ConfettiCanvas active={active} />
      {emojis.map((e) => <EmojiParticle key={e.id} emoji={e.emoji} left={e.left} bottom={e.bottom} />)}
      <AnimatePresence>
        {showBanner && active && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center pointer-events-none p-4"
            style={{ zIndex: 10001 }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <div
              className="px-6 py-5 sm:px-8 sm:py-5 rounded-3xl text-center shadow-2xl w-full max-w-md"
              style={{
                background: "linear-gradient(135deg, rgba(201,168,76,0.95) 0%, rgba(128,0,32,0.95) 100%)",
                border: "2px solid rgba(255,255,255,0.4)",
                backdropFilter: "blur(12px)",
              }}
            >
              <motion.p
                className="text-white text-xs sm:text-sm tracking-[0.3em] uppercase mb-1"
                style={{ fontFamily: "Lato, sans-serif" }}
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🎊 Save the Date 🎊
              </motion.p>
              <p className="text-white text-3xl sm:text-4xl md:text-5xl leading-snug mb-3" style={{ fontFamily: "\"Great Vibes\", cursive" }}>
                See you there!
              </p>
              
              <div className="space-y-2">
                <div>
                  <p className="text-white/80 text-[10px] uppercase tracking-widest font-semibold" style={{ fontFamily: "Lato, sans-serif" }}>Reception</p>
                  <p className="text-white/90 text-xs sm:text-sm italic" style={{ fontFamily: "\"Playfair Display\", serif" }}>
                    Saturday, 12th September 2026 · 6:30 PM
                  </p>
                </div>
                <div className="w-12 h-px bg-white/30 mx-auto"></div>
                <div>
                  <p className="text-white/80 text-[10px] uppercase tracking-widest font-semibold" style={{ fontFamily: "Lato, sans-serif" }}>Wedding</p>
                  <p className="text-white/90 text-xs sm:text-sm italic" style={{ fontFamily: "\"Playfair Display\", serif" }}>
                    Sunday, 13th September 2026 · 7:35 AM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
