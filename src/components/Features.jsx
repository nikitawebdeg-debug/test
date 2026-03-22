import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useGlitch } from '../hooks/useGlitch';

const features = [
  {
    id: '01',
    title: 'Шифрование военного уровня',
    desc: 'AES-256 шифрование защищает каждый байт ваших данных. Даже спецслужбы не смогут расшифровать трафик.',
    icon: '🔐',
    color: '#c0392b',
  },
  {
    id: '02',
    title: 'Без логов',
    desc: 'Политика нулевых журналов. Мы не записываем, не храним и не передаём историю ваших сессий.',
    icon: '📵',
    color: '#7b2dff',
  },
  {
    id: '03',
    title: 'Анонимный доступ',
    desc: 'Ваш реальный IP скрыт за тысячами узлов. Ни один сайт, ни один трекер не узнает, кто вы.',
    icon: '👻',
    color: '#0066ff',
  },
  {
    id: '04',
    title: 'Высокая скорость',
    desc: 'Сеть оптимизирована для низкой задержки. Стриминг, игры, загрузки — без компромиссов.',
    icon: '⚡',
    color: '#00e5ff',
  },
];

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const { isGlitching, triggerGlitch } = useGlitch(6000 + index * 1000, 250);

  return (
    <motion.div
      ref={ref}
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
      onHoverStart={triggerGlitch}
    >
      {/* Card */}
      <motion.div
        className="relative p-6 border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent overflow-hidden"
        animate={isGlitching ? {
          x: [0, -3, 5, -2, 0],
          filter: ['brightness(1)', 'brightness(1.4)', 'brightness(0.8)', 'brightness(1)'],
        } : {}}
        transition={{ duration: 0.25 }}
        whileHover={{ borderColor: `${feature.color}40` }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 w-0 h-px group-hover:w-full transition-all duration-500"
          style={{ background: feature.color }}
        />

        {/* RGB split on glitch */}
        {isGlitching && (
          <>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,0,0,0.03) 0%, transparent 100%)',
                transform: 'translateX(-3px)',
                mixBlendMode: 'screen',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, rgba(0,0,255,0.03) 0%, transparent 100%)',
                transform: 'translateX(3px)',
                mixBlendMode: 'screen',
              }}
            />
          </>
        )}

        {/* Number */}
        <div className="font-mono-vhs text-[10px] text-gray-700 mb-4 tracking-widest">
          {feature.id} ──────
        </div>

        {/* Icon */}
        <div className="text-3xl mb-4">{feature.icon}</div>

        {/* Title */}
        <h3
          className="font-display text-lg font-semibold text-white mb-3 leading-tight group-hover:tracking-wide transition-all duration-300"
          style={{ color: isGlitching ? feature.color : '#ffffff' }}
        >
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed">
          {feature.desc}
        </p>

        {/* Bottom shimmer */}
        <motion.div
          className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full"
          style={{ background: `${feature.color}60` }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #0a0a0a 0%, #0a0a12 50%, #0a0a0a 100%)',
        }}
      />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <div ref={ref} className="mb-16 text-center">
          {/* VHS tape header */}
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="h-px w-12 bg-red-800" />
            <div className="font-mono-vhs text-[10px] text-red-600/80 tracking-[0.4em] uppercase">
              ● ЗАПИСЬ НАЙДЕНА
            </div>
            <div className="h-px w-12 bg-red-800" />
          </motion.div>

          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Ваша защита.
            <span
              className="block mt-1"
              style={{
                background: 'linear-gradient(135deg, #00e5ff, #7b2dff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Наш приоритет.
            </span>
          </motion.h2>

          <motion.p
            className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Каждый момент в сети — вы оставляете след. Наша система уничтожает его прежде, чем он появится.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>

        {/* VHS tape decoration */}
        <motion.div
          className="mt-16 flex items-center gap-4 opacity-20"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.2 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" />
          <div className="font-mono-vhs text-[9px] text-gray-700 tracking-[0.5em]">
            ◄◄ REW ● STOP ▶ PLAY ▶▶ FF
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" />
        </motion.div>
      </div>
    </section>
  );
}
