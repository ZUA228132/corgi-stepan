import React from 'react';

const Marquee: React.FC = () => {
  return (
    <div className="relative w-full py-6 bg-corgi-500 overflow-hidden transform -skew-y-2 border-y-4 border-black z-20">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 mx-4">
            <span className="text-5xl font-display font-black text-black uppercase tracking-tighter">
              СВЕЖИЕ РЕЦЕПТЫ
            </span>
            <span className="text-4xl">🦴</span>
            <span className="text-5xl font-display font-black text-white uppercase tracking-tighter">
              СЧАСТЛИВЫЕ КОРГИ
            </span>
            <span className="text-4xl">🔥</span>
            <span className="text-5xl font-display font-black text-black uppercase tracking-tighter">
              СИЛА НЕЙРОСЕТИ
            </span>
            <span className="text-4xl">⚡</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;