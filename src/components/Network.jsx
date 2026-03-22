import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const SERVER_LOCATIONS = [
  { name: 'Москва', x: 58, y: 28, users: '2.1M' },
  { name: 'Берлин', x: 49, y: 27, users: '1.8M' },
  { name: 'Нью-Йорк', x: 22, y: 33, users: '3.2M' },
  { name: 'Токио', x: 83, y: 33, users: '1.5M' },
  { name: 'Лондон', x: 46, y: 26, users: '2.0M' },
  { name: 'Сингапур', x: 78, y: 52, users: '0.9M' },
  { name: 'Сан-Паулу', x: 30, y: 65, users: '0.7M' },
  { name: 'Сидней', x: 87, y: 72, users: '0.5M' },
  { name: 'Дубай', x: 62, y: 42, users: '0.6M' },
  { name: 'Торонто', x: 19, y: 29, users: '1.1M' },
];

function WorldMapSVG({ animate: shouldAnimate }) {
  return (
    <svg
      viewBox="0 0 1000 500"
      className="w-full h-full"
      style={{ filter: 'drop-shadow(0 0 10px rgba(0,229,255,0.1))' }}
    >
      {/* Simplified world map paths - continents */}
      <g fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5">
        {/* North America */}
        <path d="M80,80 Q120,60 180,70 Q220,65 250,80 Q270,120 260,160 Q240,200 210,220 Q180,240 160,260 Q140,280 120,260 Q100,240 90,200 Q70,160 80,120 Z" />
        {/* South America */}
        <path d="M160,280 Q200,270 230,300 Q260,340 250,380 Q230,420 200,440 Q170,460 150,440 Q130,420 130,380 Q130,340 140,310 Z" />
        {/* Europe */}
        <path d="M440,60 Q480,55 510,65 Q530,75 520,100 Q505,115 490,110 Q470,105 455,95 Q440,85 440,70 Z" />
        {/* Africa */}
        <path d="M450,150 Q500,140 530,160 Q560,190 555,250 Q545,310 510,360 Q480,400 450,380 Q420,360 415,310 Q410,260 425,210 Q435,180 450,160 Z" />
        {/* Asia */}
        <path d="M530,60 Q620,50 700,60 Q760,70 800,85 Q850,100 870,120 Q860,150 820,155 Q780,160 740,145 Q700,130 660,125 Q620,120 580,130 Q545,140 530,120 Q515,100 520,80 Z" />
        {/* Australia */}
        <path d="M810,360 Q860,350 890,370 Q920,395 905,430 Q880,455 845,450 Q810,445 800,415 Q790,385 810,365 Z" />
      </g>

      {/* Grid lines */}
      <g stroke="rgba(0,229,255,0.04)" strokeWidth="0.5">
        {[0, 100, 200, 300, 400].map(y => (
          <line key={y} x1="0" y1={y} x2="1000" y2={y} />
        ))}
        {[0, 125, 250, 375, 500, 625, 750, 875, 1000].map(x => (
          <line key={x} x1={x} y1="0" x2={x} y2="500" />
        ))}
      </g>
    </svg>
  );
}

function ConnectionLines({ locations, active }) {
  const connections = [
    [0, 2], [0, 1], [1, 4], [2, 9], [3, 5], [4, 1], [5, 8], [6, 2], [7, 5], [8, 3],
  ];

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {connections.map(([from, to], i) => {
        const a = locations[from];
        const b = locations[to];
        const isActive = active === from || active === to;
        return (
          <motion.line
            key={i}
            x1={a.x} y1={a.y}
            x2={b.x} y2={b.y}
            stroke={isActive ? 'rgba(0,229,255,0.5)' : 'rgba(0,229,255,0.08)'}
            strokeWidth={isActive ? '0.2' : '0.1'}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: 'easeOut' }}
            style={{
              filter: isActive ? 'drop-shadow(0 0 2px rgba(0,229,255,0.8))' : 'none',
            }}
          />
        );
      })}
    </svg>
  );
}

export default function Network() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [activeNode, setActiveNode] = useState(null);
  const [glitchNode, setGlitchNode] = useState(null);

  useEffect(() => {
    if (!inView) return;
    const cycle = () => {
      const idx = Math.floor(Math.random() * SERVER_LOCATIONS.length);
      setActiveNode(idx);
      setGlitchNode(idx);
      setTimeout(() => setGlitchNode(null), 300);
    };
    const t = setInterval(cycle, 1800);
    cycle();
    return () => clearInterval(t);
  }, [inView]);

  return (
    <section id="network" className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #080814 50%, #0a0a0a 100%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >
            <div className="h-px w-12 bg-cyan-900" />
            <div className="font-mono-vhs text-[10px] text-cyan-700/80 tracking-[0.4em] uppercase">
              ● ГЛОБАЛЬНАЯ СЕТЬ
            </div>
            <div className="h-px w-12 bg-cyan-900" />
          </motion.div>

          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            95+ стран.
            <span
              className="block"
              style={{
                background: 'linear-gradient(135deg, #00e5ff, #0066ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Тысячи серверов.
            </span>
          </motion.h2>

          <motion.p
            className="text-gray-500 max-w-xl mx-auto text-sm"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            Наша сеть распределена по всему миру. Подключайтесь к любой точке планеты мгновенно.
          </motion.p>
        </div>

        {/* Map container */}
        <motion.div
          className="relative rounded-sm overflow-hidden"
          style={{
            border: '1px solid rgba(0,229,255,0.08)',
            background: 'rgba(0,5,15,0.8)',
            boxShadow: '0 0 60px rgba(0,0,0,0.8), inset 0 0 40px rgba(0,0,0,0.5)',
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {/* VHS distortion overlay */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 4px)',
            }}
          />

          {/* Map */}
          <div className="relative" style={{ paddingBottom: '50%' }}>
            <div className="absolute inset-0 p-2">
              <WorldMapSVG animate={inView} />
            </div>

            {/* Connection lines */}
            {inView && (
              <div className="absolute inset-0 p-2">
                <ConnectionLines locations={SERVER_LOCATIONS} active={activeNode} />
              </div>
            )}

            {/* Server nodes */}
            {SERVER_LOCATIONS.map((loc, i) => (
              <motion.div
                key={i}
                className="absolute cursor-pointer"
                style={{ left: `${loc.x}%`, top: `${loc.y}%`, transform: 'translate(-50%, -50%)' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.06, type: 'spring', stiffness: 200 }}
                onHoverStart={() => setActiveNode(i)}
              >
                {/* Pulse ring */}
                {activeNode === i && (
                  <motion.div
                    className="absolute rounded-full border border-cyan-400/40"
                    style={{ inset: '-8px' }}
                    animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}

                {/* Node dot */}
                <motion.div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: activeNode === i ? '#00e5ff' : '#0066aa',
                    boxShadow: activeNode === i
                      ? '0 0 8px rgba(0,229,255,0.9), 0 0 20px rgba(0,229,255,0.4)'
                      : '0 0 4px rgba(0,100,170,0.5)',
                  }}
                  animate={glitchNode === i ? { x: [-2, 2, 0], opacity: [1, 0.3, 1] } : {}}
                  transition={{ duration: 0.2 }}
                />

                {/* Tooltip */}
                {activeNode === i && (
                  <motion.div
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none whitespace-nowrap"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <div
                      className="font-mono-vhs text-[8px] px-2 py-1"
                      style={{
                        background: 'rgba(0,5,15,0.95)',
                        border: '1px solid rgba(0,229,255,0.3)',
                        color: '#00e5ff',
                        textShadow: '0 0 6px rgba(0,229,255,0.5)',
                      }}
                    >
                      {loc.name} // {loc.users}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Map footer */}
          <div
            className="flex items-center justify-between px-4 py-2 border-t"
            style={{ borderColor: 'rgba(0,229,255,0.06)' }}
          >
            <div className="font-mono-vhs text-[9px] text-cyan-900">
              СЕРВЕРЫ ОНЛАЙН: {SERVER_LOCATIONS.length * 143}
            </div>
            <div className="font-mono-vhs text-[9px] text-red-900">
              <span className="rec-blink">●</span> LIVE
            </div>
            <div className="font-mono-vhs text-[9px] text-cyan-900">
              ЗАДЕРЖКА: &lt; 20ms
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            { value: '10 Гбит/с', label: 'Пропускная способность' },
            { value: '99.9%', label: 'Время работы' },
            { value: '< 20ms', label: 'Средняя задержка' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center p-4 border border-white/5"
              style={{ background: 'rgba(255,255,255,0.02)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 + i * 0.1 }}
            >
              <div
                className="font-display text-xl font-bold text-cyan-400"
                style={{ textShadow: '0 0 8px rgba(0,229,255,0.3)' }}
              >
                {stat.value}
              </div>
              <div className="font-mono-vhs text-[9px] text-gray-600 mt-1 tracking-widest uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
