import { motion } from 'framer-motion';
import groomSoloImg from '../assets/groom solo image-Photoroom.webp';
import brideSoloImg from '../assets/bride solo image-Photoroom.webp';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

function SoloPersonCard({ img, alt, parentNames, location }) {
  return (
    <motion.div
      variants={itemVariants}
      className="flex-1 min-w-0 flex flex-col items-center gap-2 sm:gap-4"
    >
      {/* Solo Cutout Photo */}
      <motion.div
        className="relative w-28 xs:w-36 sm:w-48 md:w-56 lg:w-64 flex items-end justify-center"
        whileHover={{ scale: 1.04, y: -4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <img
          src={img}
          alt={alt}
          className="w-full h-auto max-h-[160px] xs:max-h-[200px] sm:max-h-[260px] md:max-h-[320px] object-contain drop-shadow-[0_6px_14px_rgba(128,0,32,0.12)] transition-transform duration-300"
          loading="lazy"
        />
      </motion.div>

      {/* Parents Details Card */}
      <div
        className="w-full text-center px-2 py-3 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl transition-all duration-300 hover:shadow-lg flex flex-col justify-center min-h-[90px] sm:min-h-[110px]"
        style={{
          background: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(201,168,76,0.35)',
          boxShadow: '0 4px 18px rgba(128,0,32,0.05)',
        }}
      >
        <div
          className="text-xs xs:text-sm sm:text-base md:text-xl font-medium leading-tight sm:leading-relaxed"
          style={{ fontFamily: '"Playfair Display", serif', color: '#3d1c1c' }}
        >
          {parentNames}
        </div>
        <p
          className="mt-1 sm:mt-2 text-[9px] xs:text-[10px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.2em] font-semibold"
          style={{ color: '#800020', fontFamily: 'Lato, sans-serif' }}
        >
          {location}
        </p>
      </div>
    </motion.div>
  );
}

export default function FamilyDetails() {
  return (
    <motion.section
      className="py-8 sm:py-12 px-2 sm:px-6 max-w-5xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      {/* Decorative divider */}
      <motion.div
        variants={itemVariants}
        className="ornament-divider mb-6 sm:mb-10 text-xs sm:text-sm italic text-center"
        style={{ fontFamily: '"Playfair Display", serif', color: '#C9A84C' }}
      >
        ❧ With the blessings of our parents ❧
      </motion.div>

      {/* Main Grid: Always Side-by-Side (Groom Left, Bride Right) on both Mobile & Desktop */}
      <div className="flex flex-row items-start justify-center gap-1.5 sm:gap-4 md:gap-6 lg:gap-12 w-full">
        {/* Left Side: Groom Solo & Parents */}
        <SoloPersonCard
          img={groomSoloImg}
          alt="Selvan. A. Deepak"
          parentNames={<>Mr. J. Anandakumar (Late)<br /><span className="text-[10px] xs:text-xs sm:text-sm font-normal">&amp; Mrs. A. Chandra</span></>}
          location="Pattanampudhur, Coimbatore"
        />

        {/* Center "And" Separator */}
        <motion.div
          variants={itemVariants}
          className="flex-shrink-0 flex flex-col items-center justify-center gap-1 self-center mt-12 sm:mt-24 md:mt-28"
        >
          <div
            className="w-px h-8 sm:h-16"
            style={{ background: 'linear-gradient(to bottom, transparent, #C9A84C)' }}
          />
          <p
            className="text-base xs:text-lg sm:text-2xl md:text-3xl italic px-0.5"
            style={{ fontFamily: '"Great Vibes", cursive', color: '#C9A84C' }}
          >
            And
          </p>
          <div
            className="w-px h-8 sm:h-16"
            style={{ background: 'linear-gradient(to bottom, #C9A84C, transparent)' }}
          />
        </motion.div>

        {/* Right Side: Bride Solo & Parents */}
        <SoloPersonCard
          img={brideSoloImg}
          alt="Selvi. J. Vijayalakshmi"
          parentNames={<>Mr. R. Jeyachandran<br /><span className="text-[10px] xs:text-xs sm:text-sm font-normal">&amp; Mrs. J. Kavitha</span></>}
          location="Rathinapuri, Coimbatore"
        />
      </div>

      {/* Welcome paragraph */}
      <motion.div variants={itemVariants} className="mt-8 sm:mt-12 text-center max-w-2xl mx-auto px-2 sm:px-4">
        <p
          className="text-xs sm:text-base leading-relaxed sm:leading-loose"
          style={{ fontFamily: '"Playfair Display", serif', color: '#5a2828', fontStyle: 'italic' }}
        >
          Cordially invite you with your family and friends to share our unique auspicious of the wedding of their children.
        </p>
      </motion.div>
    </motion.section>
  );
}

