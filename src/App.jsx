import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FallingPetals from './components/FallingPetals';
import EnvelopeHero from './components/EnvelopeHero';
import InvitationCard from './components/InvitationCard';
import BackgroundMusic from './components/BackgroundMusic';
import './index.css';

export default function App() {
  const [opened, setOpened] = useState(false);

  // Lock scrolling when envelope is closed
  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    };
  }, [opened]);


  return (
    <div
      className="relative min-h-screen"
      style={{
        background: '#EFE3C8',
      }}
    >
      {/* Continuous falling petals — always visible */}
      <FallingPetals />

      {/* Invisible background music player */}
      <BackgroundMusic opened={opened} />

      <AnimatePresence mode="wait">
        {!opened ? (
          /* ── Envelope Hero ── */
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 0.9, y: -40 }}
            transition={{ duration: 0.5, ease: 'easeIn' }}
            className="relative z-20"
          >
            <EnvelopeHero onOpen={() => setOpened(true)} />
          </motion.div>
        ) : (
          /* ── Full Invitation ── */
          <motion.main
            key="invitation"
            className="relative z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <InvitationCard />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
