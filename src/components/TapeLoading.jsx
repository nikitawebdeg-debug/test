import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TapeLoading({ onComplete }) {
  const [phase, setPhase] = useState('loading'); // loading | tracking | ready
  const [progress, setProgress] = useState(0);
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const logLines = [
      '> INITIATING SECURE CHANNEL...',
      '> SCANNING NETWORK NODES...',
      '> BYPASSING SURVEILLANCE GRID...',
      '> ЗАГРУЗКА ПРОТОКОЛА ЗАЩИТЫ...',
      '> ENCRYPTING DATA STREAM...',
      '> СОЕДИНЕНИЕ УСТАНОВЛЕНО',
    ];

    let i = 0;
    const lineTimer = setInterval(() => {
      if (i < logLines.length) {
        setLines(prev => [...prev, logLines[i]]);
        i++;
      }
    }, 280);

    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 100);

    const trackingTimeout = setTimeout(() => {
      setPhase('tracking');
    }, 1800);

    const readyTimeout = setTimeout(() => {
      setPhase('done');
      setTimeout(onComplete, 600);
    }, 2600);

    return () => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);
      clearTimeout(trackingTimeout);
      clearTimeout(readyTimeout);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            scaleY: 0.02,
            scaleX: 1.1,
            opacity: 0,
            filter: 'brightness(3)',
            transition: { duration: 0.4, ease: 'easeIn' }
          }}
        >
          {/* Static noise background */}
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-full"
                style={{
                  height: `${Math.random() * 3 + 1}px`,
                  top: `${Math.random() * 100}%`,
                  background: `rgba(255,255,255,${Math.random() * 0.5 + 0.1})`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  x: [0, Math.random() * 20 - 10, 0],
                }}
                transition={{
                  duration: Math.random() * 0.3 + 0.1,
                  repeat: Infinity,
                  repeatType: 'loop',
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Scanlines */}
          <div className="scanlines absolute inset-0" />

          {/* Main content */}
          <div className="relative z-10 w-full max-w-lg px-8">
            {/* VHS logo */}
            <motion.div
              className="text-center mb-8"
              animate={phase === 'tracking' ? {
                x: [0, -8, 12, -4, 0],
                filter: ['brightness(1)', 'brightness(2)', 'brightness(0.5)', 'brightness(1.5)', 'brightness(1)'],
              } : {}}
              transition={{ duration: 0.3, repeat: phase === 'tracking' ? 3 : 0 }}
            >
              <div className="font-mono-vhs text-xs text-gray-600 mb-2 tracking-[0.3em]">PHANTOM SYSTEMS</div>
              <div
                className="font-display text-5xl font-black tracking-widest"
                style={{
                  color: '#fff',
                  textShadow: '0 0 20px rgba(0,229,255,0.5), -2px 0 rgba(255,0,0,0.5), 2px 0 rgba(0,0,255,0.5)',
                }}
              >
                VPN
              </div>
              <div className="font-mono-vhs text-xs text-gray-600 mt-2 tracking-[0.2em]">◄ PLAY ●REC</div>
            </motion.div>

            {/* Terminal log */}
            <div className="font-mono-vhs text-[10px] text-green-500/70 mb-6 space-y-1 min-h-[100px]">
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {line}
                </motion.div>
              ))}
              <span className="rec-blink">_</span>
            </div>

            {/* Progress bar */}
            <div className="relative">
              <div className="font-mono-vhs text-[10px] text-gray-600 mb-1 flex justify-between">
                <span>ЗАГРУЗКА ЛЕНТЫ</span>
                <span>{Math.min(100, Math.round(progress))}%</span>
              </div>
              <div className="w-full h-1 bg-gray-900 relative overflow-hidden">
                <motion.div
                  className="h-full"
                  style={{
                    width: `${Math.min(100, progress)}%`,
                    background: 'linear-gradient(to right, #00e5ff, #7b2dff)',
                    boxShadow: '0 0 8px rgba(0,229,255,0.8)',
                  }}
                />
                {/* Shimmer */}
                <motion.div
                  className="absolute inset-y-0 w-12 bg-white/20"
                  animate={{ x: ['-100%', '900%'] }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <div className="font-mono-vhs text-[9px] text-gray-700 mt-1">
                ████████████████████████░░░░░░░░
              </div>
            </div>

            {/* Tape reels animation */}
            <div className="flex justify-center gap-16 mt-8 opacity-30">
              {[0, 1].map(i => (
                <motion.div
                  key={i}
                  className="w-10 h-10 border-2 border-gray-700 rounded-full flex items-center justify-center"
                  animate={{ rotate: i === 0 ? 360 : -360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="w-3 h-3 border border-gray-700 rounded-full" />
                  {[0, 120, 240].map(deg => (
                    <div
                      key={deg}
                      className="absolute w-0.5 h-4 bg-gray-700"
                      style={{ transform: `rotate(${deg}deg)` }}
                    />
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
