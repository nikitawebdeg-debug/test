import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer
      className="relative py-12 px-6 border-t"
      style={{ borderColor: 'rgba(255,255,255,0.04)', background: '#050505' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-xl font-black tracking-[0.15em] text-white mb-1">PHANTOM</div>
            <div className="font-mono-vhs text-[9px] text-gray-700 tracking-[0.5em] mb-4">VPN</div>
            <p className="font-mono-vhs text-[10px] text-gray-600 leading-relaxed max-w-[180px]">
              Ваша приватность — не привилегия. Это право.
            </p>
          </div>

          {/* Links */}
          {[
            {
              title: 'Продукт',
              links: ['Возможности', 'Тарифы', 'Загрузить', 'Роутеры'],
            },
            {
              title: 'Компания',
              links: ['О нас', 'Блог', 'Пресса', 'Карьера'],
            },
            {
              title: 'Поддержка',
              links: ['Помощь', 'Статус', 'Политика', 'Контакты'],
            },
          ].map(col => (
            <div key={col.title}>
              <div className="font-mono-vhs text-[10px] text-gray-600 tracking-widest uppercase mb-4">
                {col.title}
              </div>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-mono-vhs text-[11px] text-gray-600 hover:text-gray-300 transition-colors tracking-wide"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t"
          style={{ borderColor: 'rgba(255,255,255,0.04)' }}
        >
          <div className="font-mono-vhs text-[9px] text-gray-700 tracking-widest">
            © 2024 PHANTOM VPN. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
          </div>
          <div className="font-mono-vhs text-[9px] text-gray-800 tracking-widest">
            ◄◄ REW ● STOP ▶ PLAY ▶▶ FF ■ END
          </div>
          <div className="font-mono-vhs text-[9px] text-gray-700 tracking-widest">
            ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ
          </div>
        </div>
      </div>
    </footer>
  );
}
