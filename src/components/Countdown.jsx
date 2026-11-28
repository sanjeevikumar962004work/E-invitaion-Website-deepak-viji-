import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TARGET = new Date("2026-09-13T07:35:00+05:30");
function pad(n) { return String(Math.max(0, n)).padStart(2, "0"); }
function getTimeLeft() {
  const diff = TARGET - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

// ─── Single Scratch-to-Reveal Countdown Tile ─────────────────────────────────
function CountdownScratchTile({ value, label }) {
  const canvasRef = useRef(null);
  const [scratching, setScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width; const H = canvas.height;

    const grd = ctx.createLinearGradient(0, 0, W, H);
    grd.addColorStop(0, "#b8860b");
    grd.addColorStop(0.2, "#d4a017");
    grd.addColorStop(0.4, "#f6d365");
    grd.addColorStop(0.6, "#C9A84C");
    grd.addColorStop(0.8, "#f6d365");
    grd.addColorStop(1, "#9a7010");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.roundRect(0, 0, W, H, 18);
    ctx.fill();

    // Shimmer diagonal streaks
    for (let i = -H; i < W + H; i += 24) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i + H * 0.5, H);
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 10; ctx.stroke();
    }
    // Inner border
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(5, 5, W - 10, H - 10, 14);
    ctx.stroke();
  }, []);

  const lastPosRef = useRef(null);

  const getPos = useCallback((e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const src = e.touches ? e.touches[0] : e;
    return {
      x: (src.clientX - rect.left) * (canvas.width / rect.width),
      y: (src.clientY - rect.top)  * (canvas.height / rect.height),
    };
  }, []);

  const scratchAt = useCallback((x, y, isStart = false) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 56;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (isStart || !lastPosRef.current) {
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPosRef.current = { x, y };

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 16) {
      total++;
      if (data[i] === 0) cleared++;
    }
    if ((cleared / total) * 100 > 40) setRevealed(true);
  }, [revealed]);

  const handleStart = useCallback((e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setScratching(true);
    const pos = getPos(e, canvas);
    scratchAt(pos.x, pos.y, true);
  }, [getPos, scratchAt]);

  const handleMove = useCallback((e) => {
    if (!scratching) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pos = getPos(e, canvas);
    scratchAt(pos.x, pos.y, false);
  }, [scratching, getPos, scratchAt]);

  const handleEnd = useCallback(() => {
    setScratching(false);
    lastPosRef.current = null;
  }, []);

  return (
    <motion.div
      className="flex flex-col items-center gap-1.5"
      initial={{ opacity: 0, y: 24, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <div className="relative w-[70px] h-[70px] xs:w-[76px] xs:h-[76px] sm:w-[88px] sm:h-[88px]">
        {/* Tile background — always rendered underneath the canvas */}
        <div
          className="absolute inset-0 rounded-2xl flex items-center justify-center"
          style={{
            background: "linear-gradient(145deg, #fff9f0, #fef3e2)",
            border: "2px solid rgba(201,168,76,0.45)",
            boxShadow: revealed ? "0 0 18px rgba(201,168,76,0.5)" : "inset 0 2px 4px rgba(0,0,0,0.04)",
          }}
        >
          <span
            className="text-2xl sm:text-3xl font-bold"
            style={{ fontFamily: '"Playfair Display", serif', color: "#800020" }}
          >
            {pad(value)}
          </span>
        </div>

        {/* Gold canvas overlay */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={176}
            height={176}
            className="scratch-canvas absolute inset-0 w-full h-full rounded-2xl"
            style={{ 
              boxShadow: "0 4px 16px rgba(201,168,76,0.5), 0 2px 6px rgba(0,0,0,0.1)",
              zIndex: 10
            }}
            onMouseDown={handleStart}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onMouseMove={handleMove}
            onTouchStart={(e) => { e.preventDefault(); handleStart(e); }}
            onTouchEnd={handleEnd}
            onTouchCancel={handleEnd}
            onTouchMove={(e) => { e.preventDefault(); handleMove(e); }}
          />
        )}

        {revealed && (
          <motion.span
            className="absolute -top-3 left-1/2 -translate-x-1/2 text-base pointer-events-none"
            animate={{ y: [-3, 0, -3] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ zIndex: 12 }}
          >
            ✨
          </motion.span>
        )}
      </div>

      <p
        className="text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.22em] font-semibold"
        style={{ color: "#5a3a00", fontFamily: "Lato, sans-serif" }}
      >
        {label}
      </p>
    </motion.div>
  );
}

// ─── Countdown section ────────────────────────────────────────────────────────
export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const isOver = TARGET <= new Date();

  return (
    <section className="py-12 px-4 text-center">
      <motion.h2
        className="text-4xl md:text-5xl mb-2"
        style={{ fontFamily: '"Great Vibes", cursive', color: "#800020" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Counting Down to Our Celebration
      </motion.h2>

      <motion.p
        className="text-sm italic mb-8"
        style={{ color: "#a05050", fontFamily: '"Playfair Display", serif' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Sunday, 13th September 2026 · 7:35 AM
      </motion.p>

      {isOver ? (
        <motion.p
          className="text-2xl"
          style={{ fontFamily: '"Great Vibes", cursive', color: "#800020" }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🎉 The celebration has begun! 🎉
        </motion.p>
      ) : (
        <motion.div
          className="flex flex-row items-start justify-center gap-2 xs:gap-3 sm:gap-7"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <CountdownScratchTile value={time.days}    label="Days"    />
          <CountdownScratchTile value={time.hours}   label="Hours"   />
          <CountdownScratchTile value={time.minutes} label="Minutes" />
          <CountdownScratchTile value={time.seconds} label="Seconds" />
        </motion.div>
      )}
    </section>
  );
}
