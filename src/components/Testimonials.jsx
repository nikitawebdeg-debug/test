import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 'REC-001',
    name: 'Александр М.',
    location: 'Москва, Россия',
    text: 'Использую Phantom VPN уже два года. Скорость не падает, соединение стабильное. Главное — уверен в своей анонимности.',
    rating: 5,
    tape: 'A-1',
    timestamp: '23:14:08',
  },
  {
    id: 'REC-002',
    name: 'Ксения Р.',
    location: 'Санкт-Петербург, Россия',
    text: 'Работаю с конфиденциальными данными. Phantom — единственный VPN, которому я доверяю. Никаких компромиссов с безопасностью.',
    rating: 5,
    tape: 'B-2',
    timestamp: '01:45:33',
  },
  {
    id: 'REC-003',
    name: 'Дмитрий К.',
    location: 'Екатеринбург, Россия',
    text: 'Стриминг 4K без буферизации через серверы в Германии. Раньше думал, что VPN замедляет интернет. Phantom доказал обратное.',
    rating: 5,
    tape: 'C-3',
    timestamp: '16:22:17',
  },
  {
    id: 'REC-004',
    name: 'Ирина В.',
    location: 'Новосибирск, Россия',
    text: 'Настроила Kill Switch и больше не беспокоюсь. Даже при обрыве VPN мои данные защищены. Это именно то, что мне было нужно.',
    rating: 5,
    tape: 'D-4',
    timestamp: '09:58:44',
  },
  {
    id: 'REC-005',
    name: 'Максим Т.',
    location: 'Казань, Россия',
    text: 'Приложение простое, как ТВ-пульт. Нажал кнопку — защищён. Техподдержка ответила за 5 минут в воскресенье.',
    rating: 5,
    tape: 'E-5',
    timestamp: '03:37:09',
  },
];

function TestimonialCard({ testimonial, isActive, index }) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    const t = setTimeout(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 300);
    return () => clearTimeout(t);
  }, [isActive]);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      {/* VHS recording frame */}
      <div
        className="relative overflow-hidden"
        style={{
          background: 'rgba(5,5,12,0.9)',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* VHS header bar */}
        <div
          className="flex items-center justify-between px-4 py-2 border-b"
          style={{
            borderColor: 'rgba(255,255,255,0.04)',
            background: 'rgba(0,0,0,0.4)',
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="font-mono-vhs text-[9px] text-red-600"
              style={{ textShadow: '0 0 6px rgba(255,0,0,0.5)' }}
            >
              <span className="rec-blink">●</span> REC
            </span>
            <span className="font-mono-vhs text-[9px] text-gray-700">
              КАССЕТА {testimonial.tape}
            </span>
          </div>
          <div className="font-mono-vhs text-[9px] text-gray-700">
            {testimonial.timestamp}
          </div>
          <div className="font-mono-vhs text-[9px] text-gray-700">
            {testimonial.id}
          </div>
        </div>

        {/* Content */}
        <motion.div
          className="p-6"
          animate={glitch ? {
            x: [0, -4, 6, 0],
            filter: ['brightness(1)', 'brightness(1.5)', 'brightness(0.8)', 'brightness(1)'],
          } : {}}
          transition={{ duration: 0.2 }}
        >
          {/* Subtitle/caption style text */}
          <div
            className="relative mb-6 p-4"
            style={{
              background: 'rgba(0,0,0,0.5)',
              borderLeft: '2px solid rgba(255,255,255,0.1)',
            }}
          >
            {/* Typewriter-style quotes */}
            <div
              className="font-mono-vhs text-[9px] text-gray-600 mb-2 tracking-widest"
              style={{ letterSpacing: '0.3em' }}
            >
              [СУБТИТРЫ] ──────────────────────
            </div>
            <p className="font-display text-sm text-gray-200 leading-relaxed">
              "{testimonial.text}"
            </p>
          </div>

          {/* Author */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* VHS avatar */}
              <div
                className="w-8 h-8 flex items-center justify-center font-display font-bold text-sm"
                style={{
                  background: 'rgba(0,229,255,0.08)',
                  border: '1px solid rgba(0,229,255,0.15)',
                  color: '#00e5ff',
                }}
              >
                {testimonial.name[0]}
              </div>
              <div>
                <div className="font-display text-sm font-semibold text-white">
                  {testimonial.name}
                </div>
                <div className="font-mono-vhs text-[9px] text-gray-600">
                  {testimonial.location}
                </div>
              </div>
            </div>

            {/* Stars in VHS style */}
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className="font-mono-vhs text-xs"
                  style={{
                    color: i < testimonial.rating ? '#ffd600' : '#333',
                    textShadow: i < testimonial.rating ? '0 0 4px rgba(255,214,0,0.5)' : 'none',
                  }}
                >
                  ★
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* VHS bottom noise */}
        <div
          className="h-1"
          style={{
            background: 'repeating-linear-gradient(to right, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 4px)',
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #080a10 50%, #0a0a0a 100%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >
            <div className="h-px w-12 bg-yellow-900" />
            <div className="font-mono-vhs text-[10px] text-yellow-700/80 tracking-[0.4em] uppercase">
              ● ОТЗЫВЫ ПОЛЬЗОВАТЕЛЕЙ
            </div>
            <div className="h-px w-12 bg-yellow-900" />
          </motion.div>

          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Они уже
            <span
              className="block"
              style={{
                background: 'linear-gradient(135deg, #ffd600, #ff6b00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              защищены.
            </span>
          </motion.h2>
        </div>

        {/* Testimonials grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          {testimonials.slice(0, 3).map((t, i) => (
            <TestimonialCard
              key={t.id}
              testimonial={t}
              isActive={current === i}
              index={i}
            />
          ))}
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          {testimonials.slice(3).map((t, i) => (
            <TestimonialCard
              key={t.id}
              testimonial={t}
              isActive={current === i + 3}
              index={i + 3}
            />
          ))}
        </motion.div>

        {/* Tape progress indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="w-6 h-1 transition-all"
              style={{
                background: current === i ? '#00e5ff' : 'rgba(255,255,255,0.1)',
                boxShadow: current === i ? '0 0 6px rgba(0,229,255,0.6)' : 'none',
              }}
              aria-label={`Отзыв ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
