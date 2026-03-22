import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

function CRTScreen({ children }) {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        borderRadius: '12px',
        background: '#050510',
        border: '3px solid #1a1a2a',
        boxShadow: `
          0 0 0 1px #0a0a15,
          0 0 0 8px #111118,
          inset 0 0 60px rgba(0,0,0,0.8),
          0 0 80px rgba(0,100,200,0.1),
          0 20px 60px rgba(0,0,0,0.8)
        `,
      }}
    >
      {/* CRT scanlines */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)',
          borderRadius: '10px',
        }}
      />

      {/* Screen glow */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.5) 100%)',
          borderRadius: '10px',
        }}
      />

      {/* CRT curve effect */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 30px rgba(0,0,0,0.6)',
          borderRadius: '10px',
        }}
      />

      {children}
    </div>
  );
}

function AppUI() {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const handleConnect = () => {
    if (connected) {
      setConnected(false);
      return;
    }
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setConnected(true);
    }, 1500);
  };

  return (
    <div
      className="relative z-10 p-6"
      style={{
        background: 'linear-gradient(180deg, #060610 0%, #080816 100%)',
        minHeight: '400px',
      }}
    >
      {/* App header */}
      <div className="flex items-center justify-between mb-6">
        <div className="font-mono-vhs text-xs text-cyan-800 tracking-widest">PHANTOM VPN</div>
        <div className="flex items-center gap-2">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: connected ? '#00c853' : '#c0392b',
              boxShadow: connected ? '0 0 6px rgba(0,200,83,0.8)' : '0 0 6px rgba(192,57,43,0.8)',
              animation: 'pulse 2s infinite',
            }}
          />
          <div className="font-mono-vhs text-[9px] text-gray-600">
            {connecting ? 'СОЕДИНЕНИЕ...' : connected ? 'АКТИВЕН' : 'ОТКЛЮЧЁН'}
          </div>
        </div>
      </div>

      {/* Main connect button */}
      <div className="flex flex-col items-center my-8">
        <motion.button
          className="relative w-24 h-24 rounded-full cursor-pointer"
          style={{
            background: connected
              ? 'radial-gradient(circle, rgba(0,200,83,0.2), rgba(0,100,40,0.1))'
              : 'radial-gradient(circle, rgba(0,229,255,0.1), rgba(0,50,100,0.05))',
            border: `2px solid ${connected ? 'rgba(0,200,83,0.6)' : 'rgba(0,229,255,0.3)'}`,
            boxShadow: connected
              ? '0 0 30px rgba(0,200,83,0.3), inset 0 0 20px rgba(0,200,83,0.1)'
              : '0 0 20px rgba(0,229,255,0.15)',
          }}
          onClick={handleConnect}
          whileTap={{ scale: 0.95 }}
          animate={connected ? { boxShadow: ['0 0 30px rgba(0,200,83,0.3)', '0 0 50px rgba(0,200,83,0.5)', '0 0 30px rgba(0,200,83,0.3)'] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {connecting ? (
            <motion.div
              className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full mx-auto"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
            />
          ) : (
            <div
              className="font-mono-vhs text-[10px] tracking-widest"
              style={{ color: connected ? '#00c853' : '#00e5ff' }}
            >
              {connected ? 'OFF' : 'ON'}
            </div>
          )}
        </motion.button>

        <div className="font-mono-vhs text-[10px] text-gray-600 mt-3 tracking-widest">
          {connecting ? 'ПОДКЛЮЧЕНИЕ...' : connected ? 'НАЖМИТЕ ДЛЯ ОТКЛЮЧЕНИЯ' : 'НАЖМИТЕ ДЛЯ ЗАЩИТЫ'}
        </div>
      </div>

      {/* Server selection */}
      <div
        className="p-3 mb-3"
        style={{
          background: 'rgba(0,229,255,0.03)',
          border: '1px solid rgba(0,229,255,0.08)',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm">🇩🇪</span>
            <div>
              <div className="font-mono-vhs text-[10px] text-white/70">Франкфурт, DE</div>
              <div className="font-mono-vhs text-[8px] text-gray-700">12ms · Оптимальный</div>
            </div>
          </div>
          <div className="font-mono-vhs text-[9px] text-cyan-800">ИЗМЕНИТЬ ›</div>
        </div>
      </div>

      {/* IP info */}
      {connected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-2"
        >
          <div
            className="p-2"
            style={{ background: 'rgba(0,200,83,0.03)', border: '1px solid rgba(0,200,83,0.08)' }}
          >
            <div className="font-mono-vhs text-[8px] text-gray-700 mb-1">ВИРТУАЛЬНЫЙ IP</div>
            <div className="font-mono-vhs text-[10px] text-green-600">185.234.xxx.xxx</div>
          </div>
          <div
            className="p-2"
            style={{ background: 'rgba(192,57,43,0.03)', border: '1px solid rgba(192,57,43,0.08)' }}
          >
            <div className="font-mono-vhs text-[8px] text-gray-700 mb-1">РЕАЛЬНЫЙ IP</div>
            <div className="font-mono-vhs text-[10px] text-red-900">СКРЫТ</div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function AppPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="app" className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #060816 50%, #0a0a0a 100%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto" ref={ref}>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <div>
            <motion.div
              className="inline-flex items-center gap-3 mb-6"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
            >
              <div className="h-px w-12 bg-blue-900" />
              <div className="font-mono-vhs text-[10px] text-blue-700/80 tracking-[0.4em] uppercase">
                ● ИНТЕРФЕЙС
              </div>
              <div className="h-px w-12 bg-blue-900" />
            </motion.div>

            <motion.h2
              className="font-display text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              Просто.
              <br />
              Быстро.
              <span
                className="block mt-1"
                style={{
                  background: 'linear-gradient(135deg, #0066ff, #00e5ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Безопасно.
              </span>
            </motion.h2>

            <motion.p
              className="text-gray-500 text-sm leading-relaxed mb-8"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              Один клик — и вы защищены. Интерфейс разработан для максимальной простоты. Никаких сложных настроек, никаких лишних кнопок.
            </motion.p>

            {/* Feature list */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              {[
                { text: 'Автоматическое подключение при запуске', color: '#00c853' },
                { text: 'Выбор из 1000+ серверов в 95 странах', color: '#00e5ff' },
                { text: 'Kill Switch при обрыве соединения', color: '#7b2dff' },
                { text: 'Раздельное туннелирование приложений', color: '#c0392b' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: item.color, boxShadow: `0 0 4px ${item.color}` }}
                  />
                  <span className="font-mono-vhs text-[11px] text-gray-400">{item.text}</span>
                </div>
              ))}
            </motion.div>

            {/* Platforms */}
            <motion.div
              className="mt-8 flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
            >
              {['Windows', 'macOS', 'iOS', 'Android', 'Linux'].map(platform => (
                <div
                  key={platform}
                  className="font-mono-vhs text-[9px] tracking-widest px-3 py-1"
                  style={{
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                >
                  {platform}
                </div>
              ))}
            </motion.div>
          </div>

          {/* CRT Screen */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <CRTScreen>
              <AppUI />
            </CRTScreen>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
