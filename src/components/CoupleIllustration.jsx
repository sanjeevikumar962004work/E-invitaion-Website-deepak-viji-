import { motion } from 'framer-motion';

export default function CoupleIllustration() {
  return (
    <motion.section
      className="py-6 px-4 flex justify-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7 }}
    >
      <div className="relative max-w-sm w-full">
        {/* Decorative glow behind image */}
        <div
          className="absolute inset-0 rounded-3xl blur-3xl opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, #f6d365 0%, #ff8fab 60%, transparent 100%)' }}
        />
        <motion.img
          src="/couplee image without bg.webp"
          alt="Deepak & Vijayalakshmi — Wedding couple illustration"
          className="relative z-10 w-full object-contain"
          style={{ maxHeight: '520px' }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 200 }}
          loading="lazy"
        />
      </div>
    </motion.section>
  );
}
