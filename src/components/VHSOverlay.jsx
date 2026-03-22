import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTimecode } from '../hooks/useGlitch';

function NoiseCanvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    const draw = () => {
      frame++;
      // Only draw noise every 3 frames for performance
      if (frame % 3 !== 0) {
        animRef.current = requestAnimationFrame(draw);
        return;
      }

      const w = canvas.width;
      const h = canvas.height;
      const imageData = ctx.createImageData(w, h);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const noise = Math.random() * 255;
        data[i] = noise;
        data[i + 1] = noise;
        data[i + 2] = noise;
        data[i + 3] = Math.random() < 0.015 ? 20 : 0;
      }

      ctx.putImageData(imageData, 0, 0);
      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9990]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

function GlitchBand() {
  const [bands, setBands] = useState([]);

  useEffect(() => {
    const createBand = () => {
      const id = Date.now() + Math.random();
      const band = {
        id,
        y: Math.random() * 100,
        height: Math.random() * 3 + 0.5,
        opacity: Math.random() * 0.6 + 0.2,
        duration: Math.random() * 200 + 100,
      };
      setBands(prev => [...prev, band]);
      setTimeout(() => {
        setBands(prev => prev.filter(b => b.id !== id));
      }, band.duration);
    };

    const scheduleNext = () => {
      const delay = Math.random() * 3000 + 500;
      return setTimeout(() => {
        if (Math.random() > 0.5) createBand();
        if (Math.random() > 0.7) createBand();
        scheduleNext();
      }, delay);
    };

    const t = scheduleNext();
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9991] overflow-hidden">
      {bands.map(band => (
        <div
          key={band.id}
          className="absolute w-full"
          style={{
            top: `${band.y}%`,
            height: `${band.height}%`,
            background: `rgba(255,255,255,${band.opacity})`,
            mixBlendMode: 'difference',
            transform: `translateX(${(Math.random() - 0.5) * 20}px)`,
          }}
        />
      ))}
    </div>
  );
}

export default function VHSOverlay() {
  const timecode = useTimecode();
  const [isRec, setIsRec] = useState(true);
  const [showStatic, setShowStatic] = useState(false);

  useEffect(() => {
    const staticTimer = setInterval(() => {
      if (Math.random() > 0.85) {
        setShowStatic(true);
        setTimeout(() => setShowStatic(false), Math.random() * 200 + 50);
      }
    }, 4000);

    return () => clearInterval(staticTimer);
  }, []);

  return (
    <>
      {/* Film grain canvas */}
      <NoiseCanvas />

      {/* Glitch bands */}
      <GlitchBand />

      {/* Scanlines */}
      <div className="scanlines" />

      {/* VHS Vignette */}
      <div
        className="fixed inset-0 pointer-events-none z-[9993]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Edge blur/distortion */}
      <div
        className="fixed inset-0 pointer-events-none z-[9993]"
        style={{
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.4)',
        }}
      />

      {/* Timecode HUD */}
      <div className="fixed bottom-4 left-4 z-[9994] font-mono-vhs text-[10px] text-white/60 pointer-events-none select-none">
        <div className="flex items-center gap-3">
          <span
            className="text-red-500"
            style={{ textShadow: '0 0 6px rgba(255,0,0,0.8)' }}
          >
            <span className="rec-blink">●</span> REC
          </span>
          <span>{timecode}</span>
          <span className="text-gray-600">SP</span>
        </div>
        <div className="text-gray-700 text-[9px] mt-0.5">PHANTOM VPN // ЗАЩИЩЕНО</div>
      </div>

      {/* Play indicator */}
      <div className="fixed bottom-4 right-4 z-[9994] font-mono-vhs text-[10px] text-white/40 pointer-events-none select-none text-right">
        <div>▶ PLAY</div>
        <div className="text-[9px] text-gray-700 mt-0.5">CH 01</div>
      </div>

      {/* Top-right corner indicator */}
      <div className="fixed top-4 right-4 z-[9994] font-mono-vhs text-[10px] text-white/30 pointer-events-none select-none text-right">
        <div className="text-[9px] tracking-widest text-cyan-900">PHANTOM SYSTEMS</div>
      </div>

      {/* Occasional full-screen static flash */}
      <AnimatePresence>
        {showStatic && (
          <motion.div
            className="fixed inset-0 z-[9995] pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            style={{
              background: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.1) 0px, transparent 1px, transparent 3px)',
              mixBlendMode: 'overlay',
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
