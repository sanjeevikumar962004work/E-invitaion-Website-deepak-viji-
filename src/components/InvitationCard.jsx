import { useState } from 'react';
import { motion } from 'framer-motion';
import GarlandHeader from './GarlandHeader';
import FamilyDetails from './FamilyDetails';
import CoupleSection from './CoupleSection';
import ScratchCard from './ScratchCard';
import Countdown from './Countdown';
import CoupleIllustration from './CoupleIllustration';
import EventDetails from './EventDetails';
import Footer from './Footer';
import CelebrationOverlay from './CelebrationOverlay';

const cardVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function InvitationCard() {
  const [celebrating, setCelebrating] = useState(false);

  return (
    <>
      {/* Full-screen celebration overlay — portal-like, outside card */}
      <CelebrationOverlay active={celebrating} />

      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full pb-8"
      >
        {/* All Sections */}
        <GarlandHeader />
        <FamilyDetails />
        <CoupleSection />
        <ScratchCard onAllRevealed={() => setCelebrating(true)} />
        <Countdown />
        <CoupleIllustration />
        <EventDetails />
        <Footer />
      </motion.div>
    </>
  );
}
