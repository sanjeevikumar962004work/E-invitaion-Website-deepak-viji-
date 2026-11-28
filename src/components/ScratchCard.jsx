import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Main ScratchCard Section ─────────────────────────────────────────────────
export default function ScratchCard({ onAllRevealed }) {
  const canvasRef = useRef(null);
  const [isScratching, setIsScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // ── Draw gold overlay on mount ───────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    // Rich gold gradient
    const grd = ctx.createLinearGradient(0, 0, W, H);
    grd.addColorStop(0,    "#b8860b");
    grd.addColorStop(0.15, "#d4a017");
    grd.addColorStop(0.35, "#f6d365");
    grd.addColorStop(0.5,  "#C9A84C");
    grd.addColorStop(0.65, "#f6d365");
    grd.addColorStop(0.85, "#d4a017");
    grd.addColorStop(1,    "#9a7010");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.roundRect(0, 0, W, H, 20);
    ctx.fill();

    // Diagonal shimmer streaks
    ctx.save();
    for (let i = -H; i < W + H; i += 30) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H * 0.4, H);
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 12;
      ctx.stroke();
    }
    ctx.restore();

    // Subtle border glow inside
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(6, 6, W - 12, H - 12, 16);
    ctx.stroke();
    ctx.restore();

    // Center text hint
    ctx.fillStyle = "rgba(90,50,0,0.6)";
    ctx.font = "bold 15px Lato, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("\u2726 SCRATCH TO REVEAL \u2726", W / 2, H / 2);
  }, []);

  const lastPosRef = useRef(null);

  // ── Scratch position helper ───────────────────────────────────────────────────
  const getPos = useCallback((e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const src = e.touches ? e.touches[0] : e;
    return {
      x: (src.clientX - rect.left) * scaleX,
      y: (src.clientY - rect.top)  * scaleY,
    };
  }, []);

  // ── Scratch handler ───────────────────────────────────────────────────────────
  const scratchAt = useCallback((x, y, isStart = false) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 96;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (isStart || !lastPosRef.current) {
      ctx.beginPath();
      ctx.arc(x, y, 48, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 48, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPosRef.current = { x, y };

    // Quick sample coverage (every 16th pixel for high performance)
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] === 0) cleared++;
    }
    const pct = (cleared / total) * 100;

    // Reveal easily after just a couple of natural scratches (~40%)
    if (pct > 40 && !revealed) {
      setRevealed(true);
      onAllRevealed && onAllRevealed();
    }
  }, [revealed, onAllRevealed]);

  const handleStart = useCallback((e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsScratching(true);
    const pos = getPos(e, canvas);
    scratchAt(pos.x, pos.y, true);
  }, [getPos, scratchAt]);

  const handleMove = useCallback((e) => {
    if (!isScratching) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pos = getPos(e, canvas);
    scratchAt(pos.x, pos.y, false);
  }, [isScratching, getPos, scratchAt]);

  const handleEnd = useCallback(() => {
    setIsScratching(false);
    lastPosRef.current = null;
  }, []);

  return (
    <section className="py-10 sm:py-14 px-4 text-center">
      {/* Title */}
      <motion.h2
        className="text-4xl md:text-5xl mb-8"
        style={{ fontFamily: '"Great Vibes", cursive', color: "#800020" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        A Date to Remember
      </motion.h2>

      {/* ── Card area ───────────────────────────────────────────────────────── */}
      <motion.div
        className="relative mx-auto w-[95%] sm:w-[90%] max-w-[480px] h-[240px] sm:h-[220px]"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        {/* ── Revealed white card (underneath) — ALWAYS visible underneath canvas ── */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-4 gap-1.5 sm:gap-2"
          style={{
            background: "linear-gradient(160deg, #ffffff 0%, #fef9f0 100%)",
            border: "1.5px solid rgba(201,168,76,0.4)",
            boxShadow: revealed
              ? "0 8px 40px rgba(201,168,76,0.35), 0 2px 12px rgba(128,0,32,0.08)"
              : "0 4px 20px rgba(201,168,76,0.15)",
          }}
        >
          <div className="flex flex-col items-center w-full text-center">
            {/* Reception Date & Time */}
            <div className="mb-1 sm:mb-2">
              <p
                className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase font-semibold text-[#800020]/75"
                style={{ fontFamily: "Lato, sans-serif" }}
              >
                Reception
              </p>
              <p
                className="text-base sm:text-lg font-bold leading-tight"
                style={{ fontFamily: '"Playfair Display", serif', color: "#3d1c1c" }}
              >
                Saturday, 12th September 2026
              </p>
              <p
                className="text-xs italic"
                style={{ fontFamily: '"Playfair Display", serif', color: "#5a2828" }}
              >
                6:30 PM – 9:00 PM
              </p>
            </div>

            {/* Delicate divider */}
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent my-1 sm:my-2" />

            {/* Wedding Date & Time */}
            <div>
              <p
                className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase font-semibold text-[#800020]"
                style={{ fontFamily: "Lato, sans-serif" }}
              >
                Wedding
              </p>
              <p
                className="text-lg sm:text-xl font-bold leading-tight"
                style={{ fontFamily: '"Playfair Display", serif', color: "#800020" }}
              >
                Sunday, 13th September 2026
              </p>
              <p
                className="text-xs sm:text-sm italic font-medium"
                style={{ fontFamily: '"Playfair Display", serif', color: "#5a2828" }}
              >
                7:35 AM – 8:35 AM
              </p>
            </div>
          </div>
        </div>

        {/* ── Gold scratch canvas (overlay) ────────────────────────────────── */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={960}
            height={480}
            className="scratch-canvas absolute inset-0 rounded-2xl w-full h-full"
            style={{
              borderRadius: "1rem",
              boxShadow: "0 6px 24px rgba(201,168,76,0.55), 0 2px 8px rgba(0,0,0,0.12)",
              zIndex: 10,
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
      </motion.div>

      {/* ── Hint / celebration text ──────────────────────────────────────── */}
      <motion.p
        className="mt-4 text-xs italic"
        style={{ color: "#a05050", fontFamily: "Lato, sans-serif" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {revealed
          ? "🎉 Kindly hold this date! 🎉"
          : "Use your finger or mouse to scratch 🌸"}
      </motion.p>
    </section>
  );
}
