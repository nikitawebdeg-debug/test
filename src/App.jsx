import { useState, useCallback } from 'react';
import TapeLoading from './components/TapeLoading';
import VHSOverlay from './components/VHSOverlay';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Network from './components/Network';
import Performance from './components/Performance';
import AppPreview from './components/AppPreview';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

function SectionDivider() {
  return (
    <div className="relative h-px overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 30%, rgba(255,255,255,0.06) 70%, transparent)',
        }}
      />
      {/* Glitch effect on divider */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(0,229,255,0.1) 50%, transparent)',
        }}
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
      />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <div className="film-grain">
      {/* Tape loading intro */}
      <TapeLoading onComplete={handleLoadComplete} />

      {/* Main content */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Global VHS overlay effects */}
            <VHSOverlay />

            {/* Navigation */}
            <Navbar />

            {/* Page content */}
            <main>
              <Hero />
              <SectionDivider />
              <Features />
              <SectionDivider />
              <Network />
              <SectionDivider />
              <Performance />
              <SectionDivider />
              <AppPreview />
              <SectionDivider />
              <Testimonials />
              <SectionDivider />
              <Pricing />
              <SectionDivider />
              <FinalCTA />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
