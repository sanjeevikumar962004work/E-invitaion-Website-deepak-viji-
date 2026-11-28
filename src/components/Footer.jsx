import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      className="py-16 px-4 text-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Decorative petals */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {['🌸', '🌺', '🌹', '🌸', '🌺'].map((f, i) => (
          <span
            key={i}
            className="absolute text-2xl opacity-20"
            style={{ left: `${15 + i * 18}%`, top: `${20 + (i % 2) * 40}%` }}
          >
            {f}
          </span>
        ))}
      </div>

      {/* Ornament divider */}
      <div
        className="ornament-divider max-w-sm mx-auto mb-8"
        style={{ color: '#C9A84C' }}
      >
        <span>🌸</span>
      </div>

      <motion.p
        className="text-sm uppercase tracking-[0.25em] mb-2"
        style={{ color: '#800020', fontFamily: 'Lato, sans-serif' }}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        With Hearts Full of Love and Gratitude
      </motion.p>

      <motion.h2
        className="text-5xl md:text-6xl"
        style={{ fontFamily: '"Great Vibes", cursive', color: '#800020' }}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        Deepak &amp; Vijayalakshmi
      </motion.h2>

      <motion.div
        className="ornament-divider max-w-sm mx-auto mt-8"
        style={{ color: '#C9A84C' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <span>🌸</span>
      </motion.div>

      <motion.p
        className="mt-6 text-xs"
        style={{ color: '#c0968a', fontFamily: 'Lato, sans-serif' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.65 }}
      >
        Sunday · 13th September 2026 · Sulur, Coimbatore
      </motion.p>

      {/* Developer credit */}
      <motion.div
        className="mt-10 pt-5 border-t border-[#C9A84C]/20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <p className="text-[11px]" style={{ color: '#b0907a', fontFamily: 'Lato, sans-serif' }}>
          Made by
        </p>
        <p
          className="text-sm font-semibold mt-0.5"
          style={{ color: '#800020', fontFamily: '"Playfair Display", serif' }}
        >
          Sanjeevikumar
        </p>
        <p className="text-[10px] mt-0.5" style={{ color: '#b0907a', fontFamily: 'Lato, sans-serif' }}>
          Full Stack Developer
        </p>
        <a
          href="mailto:sanjeevikumar962004@gmail.com"
          className="inline-block mt-1.5 text-[11px] hover:underline transition-colors"
          style={{ color: '#C9A84C', fontFamily: 'Lato, sans-serif' }}
        >
          sanjeevikumar962004@gmail.com
        </a>
      </motion.div>
    </motion.footer>
  );
}
