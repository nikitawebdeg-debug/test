import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useGlitch } from '../hooks/useGlitch';

function VHSBackground() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    const draw = () => {
      t += 0.005;
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      // Draw horizontal scan noise lines
      const lineCount = 8;
      for (let i = 0; i < lineCount; i++) {
        const y = ((t * 30 * (i + 1) * 0.1) % 1) * h;
        const alpha = Math.random() * 0.04 + 0.01;
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fillRect(0, y, w, Math.random() * 2 + 0.5);
      }

      // Occasional thick noise band
      if (Math.random() < 0.005) {
        const y = Math.random() * h;
        ctx.fillStyle = `rgba(255,255,255,0.06)`;
        ctx.fillRect(0, y, w, Math.random() * 8 + 2);
      }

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
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

function GlitchHeadline({ text }) {
  const { isGlitching } = useGlitch(3000, 400);

  return (
    <div className="relative inline-block">
      <motion.div
        className="font-display font-black text-white leading-none"
        style={{
          fontSize: 'clamp(3rem, 8vw, 7rem)',
          letterSpacing: '-0.02em',
        }}
        animate={isGlitching ? {
          x: [0, -4, 6, -2, 0],
          filter: [
            'brightness(1)',
            'brightness(1.5) hue-rotate(30deg)',
            'brightness(0.8) hue-rotate(-20deg)',
            'brightness(1.2)',
            'brightness(1)',
          ],
        } : {}}
        transition={{ duration: 0.3 }}
      >
        {/* Shadow layers for RGB split */}
        <span
          className="absolute inset-0 font-display font-black leading-none text-red-500/60"
          style={{
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            letterSpacing: '-0.02em',
            transform: 'translateX(-3px)',
            mixBlendMode: 'screen',
          }}
          aria-hidden
        >
          {text}
        </span>
        <span
          className="absolute inset-0 font-display font-black leading-none text-blue-500/60"
          style={{
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            letterSpacing: '-0.02em',
            transform: 'translateX(3px)',
            mixBlendMode: 'screen',
          }}
          aria-hidden
        >
          {text}
        </span>
        <span className="relative z-10">{text}</span>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const [subtitleVisible, setSubtitleVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSubtitleVisible(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050505 0%, #0a0a0e 50%, #080810 100%)' }}
    >
      {/* VHS scrolling noise */}
      <VHSBackground />

      {/* Colored light leaks */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(192,57,43,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,100,200,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ y, opacity }}
      >
        {/* Pre-headline */}
        <motion.div
          className="font-mono-vhs text-[11px] tracking-[0.4em] text-red-500/80 mb-6 uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ textShadow: '0 0 10px rgba(192,57,43,0.6)' }}
        >
          ⚠ ОБНАРУЖЕН НЕЗАЩИЩЁННЫЙ УЗЕЛ ⚠
        </motion.div>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
        >
          <GlitchHeadline text="Тебя уже" />
          <div className="mt-2">
            <GlitchHeadline text="отслеживают" />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          className="mt-8 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: subtitleVisible ? 1 : 0, y: subtitleVisible ? 0 : 20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p
            className="font-display text-xl md:text-2xl text-gray-300 font-medium tracking-wide"
            style={{ textShadow: '0 0 20px rgba(255,255,255,0.1)' }}
          >
            Скрой свои данные. Включи защиту.
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.a
            href="#pricing"
            className="relative px-10 py-4 font-display text-base font-semibold tracking-[0.15em] text-black uppercase overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, #00e5ff, #0066ff)',
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10">Включить защиту</span>
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.4 }}
              style={{ mixBlendMode: 'overlay' }}
            />
          </motion.a>

          <motion.a
            href="#features"
            className="px-10 py-4 font-display text-base font-semibold tracking-[0.15em] text-gray-300 uppercase border border-white/20 hover:border-white/40 hover:text-white transition-all"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Узнать больше
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          {[
            { value: '10M+', label: 'Пользователей' },
            { value: '95+', label: 'Стран' },
            { value: '256-bit', label: 'Шифрование' },
            { value: '0', label: 'Логов' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="font-display text-2xl font-bold text-cyan-400"
                style={{ textShadow: '0 0 10px rgba(0,229,255,0.4)' }}
              >
                {stat.value}
              </div>
              <div className="font-mono-vhs text-[10px] text-gray-600 mt-1 tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0a0a0a)' }}
      />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <div className="font-mono-vhs text-[9px] text-gray-700 tracking-widest">ПРОКРУТИТЬ</div>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-gray-700 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
