import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const plans = [
  {
    id: 'TAPE-A',
    name: 'БАЗОВЫЙ',
    subtitle: 'Для начала',
    price: '299',
    period: 'мес',
    color: '#7b2dff',
    features: [
      '5 устройств',
      '50+ серверов',
      'AES-256 шифрование',
      'Без логов',
      'Базовая поддержка',
    ],
    cta: 'Выбрать',
    popular: false,
  },
  {
    id: 'TAPE-B',
    name: 'СТАНДАРТ',
    subtitle: 'Самый популярный',
    price: '599',
    period: 'мес',
    color: '#00e5ff',
    features: [
      '10 устройств',
      '500+ серверов, 95 стран',
      'AES-256 шифрование',
      'Без логов',
      'Kill Switch',
      'DNS защита',
      'Приоритетная поддержка',
    ],
    cta: 'Выбрать',
    popular: true,
  },
  {
    id: 'TAPE-C',
    name: 'МАКСИМУМ',
    subtitle: 'Полная защита',
    price: '999',
    period: 'мес',
    color: '#c0392b',
    features: [
      'Безлимит устройств',
      '1000+ серверов, 95 стран',
      'Multi-hop шифрование',
      'Без логов',
      'Kill Switch',
      'Tor-интеграция',
      'Выделенный IP',
      'Поддержка 24/7',
    ],
    cta: 'Выбрать',
    popular: false,
  },
];

function CassetteCard({ plan, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Popular badge */}
      {plan.popular && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 font-mono-vhs text-[9px] tracking-[0.3em] px-4 py-1 uppercase"
          style={{
            background: plan.color,
            color: '#000',
            boxShadow: `0 0 20px ${plan.color}60`,
          }}
        >
          ★ Хит продаж
        </div>
      )}

      {/* Cassette card */}
      <motion.div
        className="relative overflow-hidden h-full"
        style={{
          background: 'rgba(8,8,16,0.95)',
          border: `1px solid ${hovered || plan.popular ? plan.color + '40' : 'rgba(255,255,255,0.06)'}`,
          transition: 'border-color 0.3s',
          boxShadow: hovered || plan.popular
            ? `0 0 40px ${plan.color}15, inset 0 0 20px rgba(0,0,0,0.5)`
            : 'none',
        }}
        animate={hovered ? { y: -4 } : { y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Cassette label area */}
        <div
          className="relative p-5 pb-4"
          style={{
            borderBottom: `1px solid ${plan.color}20`,
            background: `linear-gradient(135deg, ${plan.color}08, transparent)`,
          }}
        >
          {/* Tape ID */}
          <div className="flex justify-between items-start mb-3">
            <div>
              <div
                className="font-mono-vhs text-[9px] tracking-[0.4em] mb-1"
                style={{ color: plan.color + 'aa' }}
              >
                {plan.id}
              </div>
              <div className="font-display text-xl font-bold text-white tracking-wide">
                {plan.name}
              </div>
              <div className="font-mono-vhs text-[10px] text-gray-600 mt-0.5">
                {plan.subtitle}
              </div>
            </div>

            {/* Reel icon */}
            <div
              className="w-10 h-10 border rounded-full flex items-center justify-center opacity-20"
              style={{ borderColor: plan.color }}
            >
              <div className="w-4 h-4 border rounded-full" style={{ borderColor: plan.color }} />
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mt-4">
            <span
              className="font-display text-4xl font-black"
              style={{
                color: plan.color,
                textShadow: `0 0 15px ${plan.color}50`,
              }}
            >
              {plan.price}₽
            </span>
            <span className="font-mono-vhs text-[10px] text-gray-600">/{plan.period}</span>
          </div>
        </div>

        {/* Features */}
        <div className="p-5">
          <div className="font-mono-vhs text-[9px] text-gray-700 mb-3 tracking-widest uppercase">
            // Включено:
          </div>
          <ul className="space-y-2 mb-6">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2">
                <div
                  className="w-1 h-1 rounded-full flex-shrink-0"
                  style={{ background: plan.color, boxShadow: `0 0 4px ${plan.color}` }}
                />
                <span className="font-mono-vhs text-[10px] text-gray-400">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <motion.a
            href="#"
            className="block w-full py-3 text-center font-display font-semibold text-sm tracking-[0.15em] uppercase transition-all"
            style={{
              background: plan.popular
                ? `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)`
                : 'transparent',
              border: `1px solid ${plan.color}60`,
              color: plan.popular ? '#000' : plan.color,
              boxShadow: plan.popular ? `0 0 20px ${plan.color}30` : 'none',
            }}
            whileHover={{
              background: `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)`,
              color: '#000',
            }}
            whileTap={{ scale: 0.97 }}
          >
            {plan.cta}
          </motion.a>
        </div>

        {/* VHS tape holes decoration */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 opacity-10"
          style={{
            background: `repeating-linear-gradient(to right, ${plan.color} 0px, ${plan.color} 2px, transparent 2px, transparent 8px)`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #080610 50%, #0a0a0a 100%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >
            <div className="h-px w-12 bg-purple-900" />
            <div className="font-mono-vhs text-[10px] text-purple-700/80 tracking-[0.4em] uppercase">
              ● ТАРИФЫ
            </div>
            <div className="h-px w-12 bg-purple-900" />
          </motion.div>

          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Выберите
            <span
              className="block"
              style={{
                background: 'linear-gradient(135deg, #7b2dff, #00e5ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              свою защиту.
            </span>
          </motion.h2>

          <motion.p
            className="text-gray-500 max-w-xl mx-auto text-sm"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            30 дней без риска. Полный возврат средств, если не понравится.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <CassetteCard key={plan.id} plan={plan} index={i} inView={inView} />
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 mt-16 opacity-40"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.4 } : {}}
          transition={{ delay: 0.8 }}
        >
          {[
            'Без логов',
            '30 дней возврат',
            'AES-256',
            'Open Source',
            'Независимый аудит',
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-2 font-mono-vhs text-[10px] text-gray-500 tracking-widest">
              <span className="text-cyan-800">◆</span> {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
