import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#features', label: 'Защита' },
    { href: '#network', label: 'Сеть' },
    { href: '#performance', label: 'Скорость' },
    { href: '#pricing', label: 'Тарифы' },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[9980] px-6 py-4"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
      style={{
        background: scrolled
          ? 'rgba(8,8,8,0.92)'
          : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative">
            <div
              className="font-display text-xl font-black tracking-[0.15em] text-white group-hover:text-cyan-400 transition-colors"
              style={{ textShadow: '0 0 10px rgba(0,229,255,0.3)' }}
            >
              PHANTOM
            </div>
            <div className="font-mono-vhs text-[8px] text-gray-600 tracking-[0.5em] -mt-1">VPN</div>
          </div>
          <div className="font-mono-vhs text-[9px] text-red-600/70 ml-1">
            <span className="rec-blink">●</span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono-vhs text-[11px] tracking-widest text-gray-400 hover:text-white transition-colors relative group uppercase"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-500 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <motion.a
            href="#pricing"
            className="font-mono-vhs text-[11px] tracking-widest px-5 py-2 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 transition-all uppercase"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Включить защиту
          </motion.a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-px bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden mt-4 pb-4 border-t border-white/5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="flex flex-col gap-4 pt-4">
              {links.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono-vhs text-[11px] tracking-widest text-gray-400 uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#pricing"
                className="font-mono-vhs text-[11px] tracking-widest px-5 py-2 border border-cyan-500/40 text-cyan-400 text-center uppercase"
                onClick={() => setMenuOpen(false)}
              >
                Включить защиту
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
