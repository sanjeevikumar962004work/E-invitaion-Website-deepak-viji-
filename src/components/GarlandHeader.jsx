import { motion } from 'framer-motion';
import FloralGarland from './FloralGarland';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function GarlandHeader() {
  return (
    <div className="w-full relative">
      {/* ── CSS Floral Garland Header ── */}
      <FloralGarland />

      {/* ── Main Hero Content ── */}
      <div className="relative w-full flex items-start justify-center pt-2 sm:pt-4">
        {/* Center Content */}
        <motion.div
          className="relative z-20 px-4 py-4 text-center w-full"
          style={{ maxWidth: 600, margin: '0 auto' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {/* Ganesha */}
          <motion.div variants={itemVariants}>
            <img
              src="/ganesha-icon.webp"
              alt="Lord Ganesha"
              style={{ display: 'block', margin: '0 auto', width: 60, height: 'auto', objectFit: 'contain' }}
            />
          </motion.div>

          {/* Tamil blessings */}
          <motion.p
            variants={itemVariants}
            style={{
              marginTop: '1rem',
              fontSize: '0.85rem',
              fontStyle: 'italic',
              fontFamily: '"Playfair Display", serif',
              color: '#800020',
            }}
          >
            Sri Murugar Thunai 
          </motion.p>
          <motion.p
            variants={itemVariants}
            style={{
              fontSize: '0.78rem',
              fontStyle: 'italic',
              marginTop: '0.2rem',
              fontFamily: '"Playfair Display", serif',
              color: '#a05030',
            }}
          >
            Shri Karuppanasamy Thunai
          </motion.p>

          {/* Wedding heading */}
          <motion.h1
            variants={itemVariants}
            style={{
              marginTop: '1rem',
              fontFamily: '"Great Vibes", cursive',
              fontSize: 'clamp(3rem, 10vw, 5rem)',
              color: '#800020',
              lineHeight: 1.2,
            }}
          >
            Wedding Invitation
          </motion.h1>

          {/* Couple names */}
          <motion.p
            variants={itemVariants}
            style={{
              marginTop: '0.5rem',
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(1rem, 3vw, 1.3rem)',
              color: '#6b3030',
              fontStyle: 'italic',
            }}
          >
            Deepak &amp; Vijayalakshmi
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}

