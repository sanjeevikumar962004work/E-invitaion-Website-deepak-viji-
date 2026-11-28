import { motion } from 'framer-motion';
import coupleLeftImg from '../assets/couple walking image-Photoroom.webp';
import coupleRightImg from '../assets/couple together pose-Photoroom.webp';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function PersonCard({ role, name, detail1, detail2, className = '' }) {
  return (
    <motion.div
      variants={itemVariants}
      className={`flex-1 px-2 md:px-4 flex flex-col justify-start ${className}`}
    >
      <p
        className="text-xs tracking-[0.3em] uppercase mb-3 sm:mb-4 font-semibold"
        style={{ color: '#C9A84C', fontFamily: 'Lato, sans-serif' }}
      >
        {role}
      </p>
      <h3
        className="text-3xl xs:text-4xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.25] mb-2 sm:mb-3 pt-1"
        style={{ fontFamily: '"Great Vibes", cursive', color: '#800020' }}
      >
        {name}
      </h3>
      <p
        className="text-xs xs:text-sm italic leading-relaxed mt-1"
        style={{ fontFamily: '"Playfair Display", serif', color: '#5a2828' }}
      >
        {detail1}
      </p>
      {detail2 && (
        <p
          className="text-xs mt-1"
          style={{ fontFamily: 'Lato, sans-serif', color: '#a05050', letterSpacing: '0.05em' }}
        >
          {detail2}
        </p>
      )}
    </motion.div>
  );
}

function WedsDivider() {
  return (
    <motion.div
      variants={itemVariants}
      className="flex-shrink-0 flex flex-col items-center justify-center self-center sm:self-start sm:pt-7 md:pt-9 px-1 sm:px-3"
    >
      <div className="hidden sm:block w-12 lg:w-16 h-px"
        style={{ background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
      <p className="text-xl sm:text-2xl lg:text-3xl italic my-0.5"
        style={{ fontFamily: '"Great Vibes", cursive', color: '#C9A84C' }}>
        weds
      </p>
      <div className="hidden sm:block w-12 lg:w-16 h-px"
        style={{ background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
    </motion.div>
  );
}

export default function CoupleSection() {
  return (
    <motion.section
      className="py-8 sm:py-12 px-2 sm:px-4 max-w-6xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      {/* Ornament divider above */}
      <motion.div
        variants={itemVariants}
        className="ornament-divider mb-6 sm:mb-10"
        style={{ color: '#C9A84C' }}
      >
        <span className="text-lg">✿</span>
      </motion.div>

      {/* Couple section layout with Left image, Groom & Bride details, and Right image */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 lg:gap-8 w-full">
        {/* Left Side: Couple Image */}
        <motion.div
          variants={itemVariants}
          className="w-40 xs:w-48 sm:w-56 md:w-44 lg:w-64 flex-shrink-0 flex items-center justify-center"
          whileHover={{ scale: 1.05, y: -4 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          <img
            src={coupleLeftImg}
            alt="Deepak & Vijayalakshmi couple pose left"
            className="w-full h-auto max-h-[220px] xs:max-h-[260px] sm:max-h-[320px] md:max-h-[360px] object-contain drop-shadow-[0_8px_20px_rgba(128,0,32,0.15)] transition-transform duration-300"
            loading="lazy"
          />
        </motion.div>

        {/* Center: Groom & Bride Person Cards with Weds Divider */}
        <div className="flex-1 flex flex-col sm:flex-row items-center sm:items-start justify-center gap-4 sm:gap-2 md:gap-4 w-full">
          <PersonCard
            role="Groom"
            name="Deepak"
            detail1="Selvan. A. Deepak, DCE., B.E., (Civil)"
            detail2=""
            className="text-center sm:text-right"
          />
          <WedsDivider />
          <PersonCard
            role="Bride"
            name="Vijayalakshmi"
            detail1="Selvi. J. Vijayalakshmi B.Sc., MBA(HR & Healthcare)"
            detail2=""
            className="text-center sm:text-left"
          />
        </div>

        {/* Right Side: Couple Pose Image */}
        <motion.div
          variants={itemVariants}
          className="w-40 xs:w-48 sm:w-56 md:w-44 lg:w-64 flex-shrink-0 flex items-center justify-center"
          whileHover={{ scale: 1.05, y: -4 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          <img
            src={coupleRightImg}
            alt="Deepak & Vijayalakshmi couple pose right"
            className="w-full h-auto max-h-[220px] xs:max-h-[260px] sm:max-h-[320px] md:max-h-[360px] object-contain drop-shadow-[0_8px_20px_rgba(128,0,32,0.15)] transition-transform duration-300"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Ornament divider below */}
      <motion.div
        variants={itemVariants}
        className="ornament-divider mt-6 sm:mt-10"
        style={{ color: '#C9A84C' }}
      >
        <span className="text-lg">✿</span>
      </motion.div>
    </motion.section>
  );
}

