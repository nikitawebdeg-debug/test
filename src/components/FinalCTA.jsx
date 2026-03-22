import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useGlitch } from '../hooks/useGlitch';

function StaticOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0"
      style={{
        background: `
          repeating-linear-gradient(
            to bottom,
            transparent 0px,
            transparent 2px,
            rgba(255,255,255,0.01) 2px,
            rgba(255,255,255,0.01) 4px
          )
        `,
      }}
    />
  );
}

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { isGlitching, triggerGlitch } = useGlitch(4000, 500);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    if (!inView) return;
    setCountdown(3);
    const t1 = setTimeout(() => setCountdown(2), 1000);
    const t2 = setTimeout(() => setCountdown(1), 2000);
    const t3 = setTimeout(() => setCountdown(null), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [inView]);

  return (
    <section className="relative py-40 px-6 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #0a0a0a 0%, #050510 40%, #080005 70%, #0a0a0a 100%)',
        }}
      />

      {/* Red light leak */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(192,57,43,0.06) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
      />

      <StaticOverlay />

      <div className="relative z-10 max-w-4xl mx-auto text-center" ref={ref}>
        {/* Countdown */}
        {countdown !== null && (
          <motion.div
            className="font-display text-8xl font-black text-white/10 mb-4"
            key={countdown}
            initial={{ scale: 2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {countdown}
          </motion.div>
        )}

        {/* Warning tag */}
        <motion.div
          className="inline-flex items-center gap-2 mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="font-mono-vhs text-[10px] text-red-500/80 tracking-[0.4em] uppercase px-3 py-1"
            style={{
              border: '1px solid rgba(192,57,43,0.3)',
              background: 'rgba(192,57,43,0.05)',
              textShadow: '0 0 8px rgba(255,0,0,0.4)',
            }}
            animate={{ opacity: [1, 0.6, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ⚠ КРИТИЧЕСКОЕ УВЕДОМЛЕНИЕ
          </motion.div>
        </motion.div>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <motion.h2
            className="font-display font-black text-white leading-none mb-3"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              letterSpacing: '-0.02em',
            }}
            animate={isGlitching ? {
              x: [0, -6, 8, -3, 0],
              filter: [
                'brightness(1) hue-rotate(0deg)',
                'brightness(1.6) hue-rotate(15deg)',
                'brightness(0.7) hue-rotate(-10deg)',
                'brightness(1.3)',
                'brightness(1)',
              ],
            } : {}}
            transition={{ duration: 0.4 }}
          >
            {/* RGB split layers */}
            <span
              aria-hidden
              className="absolute font-display font-black"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                letterSpacing: '-0.02em',
                color: 'rgba(255,0,0,0.5)',
                transform: 'translateX(-4px)',
                mixBlendMode: 'screen',
                pointerEvents: 'none',
              }}
            >
              Отключись от слежки
            </span>
            <span
              aria-hidden
              className="absolute font-display font-black"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                letterSpacing: '-0.02em',
                color: 'rgba(0,0,255,0.5)',
                transform: 'translateX(4px)',
                mixBlendMode: 'screen',
                pointerEvents: 'none',
              }}
            >
              Отключись от слежки
            </span>
            <span className="relative">Отключись от слежки</span>
          </motion.h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="font-display text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          Каждый день без защиты — это день, когда ваши данные собирают корпорации и спецслужбы. Хватит откладывать.
        </motion.p>

        {/* CTA button */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
        >
          <motion.a
            href="#pricing"
            className="relative px-12 py-5 font-display text-lg font-bold tracking-[0.1em] text-black uppercase overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, #c0392b, #ff6b35)',
              boxShadow: '0 0 40px rgba(192,57,43,0.3), 0 0 80px rgba(192,57,43,0.1)',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onHoverStart={triggerGlitch}
          >
            <span className="relative z-10">Начать сейчас</span>
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, #ff6b35, #ffd600)',
              }}
              initial={{ x: '-100%' }}
              whileHover={{ x: '0%' }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>

          <div className="font-mono-vhs text-[10px] text-gray-600 tracking-widest">
            или
          </div>

          <motion.a
            href="#features"
            className="px-8 py-5 font-display text-sm font-semibold tracking-[0.15em] text-gray-400 uppercase border border-white/10 hover:border-white/25 hover:text-white transition-all"
            whileHover={{ scale: 1.02 }}
          >
            Узнать больше
          </motion.a>
        </motion.div>

        {/* Final trust line */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mt-16"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
        >
          {[
            { icon: '🔒', text: '30 дней возврат' },
            { icon: '⚡', text: 'Мгновенная активация' },
            { icon: '🌍', text: '95+ стран' },
            { icon: '🚫', text: 'Нет логов' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 font-mono-vhs text-[10px] text-gray-600 tracking-wide">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom VHS noise bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-2"
        style={{
          background: 'repeating-linear-gradient(to right, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 6px)',
        }}
      />
    </section>
  );
}
