import React from 'react';
import { Heart, Instagram, Twitter, Coffee } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black border-t border-white/5 py-16 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-corgi-500/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          
          <div className="text-center md:text-left">
            <h4 className="text-3xl font-black text-white mb-2 font-display">РЕЦЕПТЫ & КОРГИ</h4>
            <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">
              Готовим с любовью и шерстью. Самый пушистый и технологичный кулинарный блог в интернете.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="#" className="p-4 apple-glass rounded-full text-zinc-400 hover:text-white hover:border-corgi-500/50 transition-all duration-300">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-4 apple-glass rounded-full text-zinc-400 hover:text-white hover:border-corgi-500/50 transition-all duration-300">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-4 apple-glass rounded-full text-zinc-400 hover:text-white hover:border-corgi-500/50 transition-all duration-300">
              <Coffee size={20} />
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-600">
          <p>© 2024 Рецепты и Корги. Все права защищены (и лапки тоже).</p>
          <p className="flex items-center gap-1 mt-2 md:mt-0">
            Сделано с <Heart size={12} className="text-corgi-500 fill-corgi-500" /> и Gemini API
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;