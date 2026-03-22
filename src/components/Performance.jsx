import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

function AnalogBar({ label, value, color, delay, inView }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [flickering, setFlickering] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(() => {
      let current = 0;
      const step = () => {
        current += Math.random() * 8 + 2;
        if (current >= value) {
          setDisplayValue(value);
          // Occasional flicker
          const flickerInterval = setInterval(() => {
            if (Math.random() > 0.85) {
              setFlickering(true);
              setTimeout(() => {
                setFlickering(false);
                setDisplayValue(value + (Math.random() - 0.5) * 5);
                setTimeout(() => setDisplayValue(value), 200);
              }, 80);
            }
          }, 2000);
          return () => clearInterval(flickerInterval);
        } else {
          setDisplayValue(current);
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    }, delay);

    return () => clearTimeout(timeout);
  }, [inView, value, delay]);

  return (
    <div className="relative">
      <div className="flex justify-between items-baseline mb-2">
        <span className="font-mono-vhs text-[10px] text-gray-500 tracking-widest uppercase">{label}</span>
        <span
          className="font-mono-vhs text-[13px]"
          style={{
            color,
            textShadow: `0 0 8px ${color}80`,
            opacity: flickering ? 0.4 : 1,
            transition: 'opacity 0.05s',
          }}
        >
          {Math.round(displayValue)}%
        </span>
      </div>

      {/* Bar track */}
      <div
        className="relative h-6 overflow-hidden"
        style={{
          background: 'rgba(0,0,0,0.5)',
          border: `1px solid ${color}20`,
        }}
      >
        {/* Fill */}
        <motion.div
          className="absolute inset-y-0 left-0 flex items-center"
          style={{
            width: `${Math.round(displayValue)}%`,
            background: `linear-gradient(to right, ${color}40, ${color})`,
            boxShadow: `0 0 10px ${color}60`,
            transition: 'width 0.1s ease-out',
          }}
        >
          {/* Shimmer */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background: `linear-gradient(90deg, transparent, ${color}80, transparent)`,
            }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>

        {/* Tick marks */}
        {[25, 50, 75].map(tick => (
          <div
            key={tick}
            className="absolute top-0 bottom-0 w-px opacity-20"
            style={{ left: `${tick}%`, background: color }}
          />
        ))}

        {/* Scan line effect */}
        <motion.div
          className="absolute inset-y-0 w-0.5 opacity-60"
          style={{
            background: 'rgba(255,255,255,0.8)',
            left: `${Math.round(displayValue)}%`,
            boxShadow: '0 0 4px rgba(255,255,255,0.8)',
            opacity: flickering ? 0 : 0.6,
          }}
        />
      </div>

      {/* Analog segment display */}
      <div className="flex gap-0.5 mt-1">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 h-1"
            style={{
              background: i < Math.round(displayValue / 5)
                ? color
                : 'rgba(255,255,255,0.05)',
              opacity: flickering && i < Math.round(displayValue / 5) ? Math.random() : 1,
              boxShadow: i < Math.round(displayValue / 5) ? `0 0 4px ${color}80` : 'none',
              transition: 'opacity 0.05s',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function Speedometer({ value, max, label, unit, color }) {
  const angle = (value / max) * 240 - 120;

  return (
    <div className="relative flex flex-col items-center">
      <svg viewBox="0 0 120 80" className="w-full max-w-[120px]">
        {/* Arc track */}
        <path
          d="M10 70 A 50 50 0 0 1 110 70"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Arc fill */}
        <motion.path
          d="M10 70 A 50 50 0 0 1 110 70"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="157"
          initial={{ strokeDashoffset: 157 }}
          animate={{ strokeDashoffset: 157 - (value / max) * 157 }}
          transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 4px ${color}80)` }}
        />
        {/* Needle */}
        <motion.line
          x1="60" y1="70"
          x2="60" y2="30"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ rotate: -120 }}
          animate={{ rotate: angle }}
          transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
          style={{ transformOrigin: '60px 70px' }}
        />
        {/* Center dot */}
        <circle cx="60" cy="70" r="3" fill={color} style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
      </svg>
      <div
        className="font-mono-vhs text-base font-bold -mt-2"
        style={{ color, textShadow: `0 0 8px ${color}60` }}
      >
        {value}
      </div>
      <div className="font-mono-vhs text-[9px] text-gray-600 tracking-widest">{unit}</div>
      <div className="font-mono-vhs text-[10px] text-gray-500 mt-1 tracking-wide uppercase">{label}</div>
    </div>
  );
}

export default function Performance() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const bars = [
    { label: 'Скорость загрузки', value: 92, color: '#00e5ff' },
    { label: 'Скорость отдачи', value: 87, color: '#7b2dff' },
    { label: 'Стабильность канала', value: 99, color: '#00c853' },
    { label: 'Уровень шифрования', value: 100, color: '#c0392b' },
  ];

  return (
    <section id="performance" className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #080a10 50%, #0a0a0a 100%)' }}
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
              ● ПРОИЗВОДИТЕЛЬНОСТЬ
            </div>
            <div className="h-px w-12 bg-purple-900" />
          </motion.div>

          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Скорость без
            <span
              className="block"
              style={{
                background: 'linear-gradient(135deg, #7b2dff, #00e5ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              компромиссов.
            </span>
          </motion.h2>
        </div>

        {/* Main performance panel */}
        <motion.div
          className="rounded-sm overflow-hidden"
          style={{
            background: 'rgba(5,5,12,0.9)',
            border: '1px solid rgba(123,45,255,0.15)',
            boxShadow: '0 0 60px rgba(0,0,0,0.8)',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          {/* Panel header — VHS UI */}
          <div
            className="flex items-center justify-between px-6 py-3 border-b"
            style={{ borderColor: 'rgba(123,45,255,0.1)', background: 'rgba(0,0,0,0.3)' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500" style={{ boxShadow: '0 0 6px rgba(0,200,83,0.8)' }} />
              <div className="font-mono-vhs text-[10px] text-gray-500 tracking-widest">PHANTOM // MONITOR v2.1</div>
            </div>
            <div className="font-mono-vhs text-[10px] text-gray-700">
              <span className="rec-blink text-red-600">●</span> LIVE
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
              {/* Bars */}
              <div className="space-y-6">
                <div className="font-mono-vhs text-[10px] text-gray-600 tracking-widest mb-4 uppercase">
                  // Показатели сети
                </div>
                {bars.map((bar, i) => (
                  <AnalogBar
                    key={i}
                    {...bar}
                    delay={i * 150}
                    inView={inView}
                  />
                ))}
              </div>

              {/* Speedometers */}
              <div>
                <div className="font-mono-vhs text-[10px] text-gray-600 tracking-widest mb-6 uppercase">
                  // Скоростные показатели
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {inView && (
                    <>
                      <Speedometer value={847} max={1000} label="Загрузка" unit="Мбит/с" color="#00e5ff" />
                      <Speedometer value={712} max={1000} label="Отдача" unit="Мбит/с" color="#7b2dff" />
                      <Speedometer value={18} max={100} label="Пинг" unit="мс" color="#00c853" />
                      <Speedometer value={0} max={100} label="Логов" unit="шт" color="#c0392b" />
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Panel footer */}
          <div
            className="flex items-center justify-between px-6 py-2 border-t"
            style={{ borderColor: 'rgba(123,45,255,0.06)', background: 'rgba(0,0,0,0.2)' }}
          >
            <div className="font-mono-vhs text-[9px] text-gray-700 tracking-widest">
              ПРОТОКОЛ: WIREGUARD + AES-256
            </div>
            <div className="font-mono-vhs text-[9px] text-green-900">
              СТАТУС: АКТИВЕН
            </div>
          </div>
        </motion.div>

        {/* Bottom comparison */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { label: 'Без VPN', sublabel: 'Ваш провайдер видит всё', icon: '⚠', color: '#c0392b' },
            { label: 'С Phantom VPN', sublabel: 'Полная анонимность', icon: '✓', color: '#00c853' },
            { label: 'Kill Switch', sublabel: 'Авто-отключение', icon: '⚡', color: '#00e5ff' },
            { label: 'DNS защита', sublabel: 'Без утечек', icon: '🔒', color: '#7b2dff' },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-4 text-center border border-white/5"
              style={{ background: `${item.color}05` }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.9 + i * 0.1 }}
            >
              <div className="text-xl mb-2">{item.icon}</div>
              <div className="font-display text-xs font-semibold text-white">{item.label}</div>
              <div className="font-mono-vhs text-[9px] text-gray-600 mt-1">{item.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
