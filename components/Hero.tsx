import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      
      {/* Abstract Background Blobs - Smoother Apple Style */}
      <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-corgi-500/15 rounded-full blur-[150px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-20%] w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Typography Section */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <span className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white font-medium text-sm tracking-wide shadow-lg shadow-black/20">
                <span className="w-2 h-2 rounded-full bg-corgi-500 animate-[pulse_2s_infinite]" />
                НЕЙРОСЕТЬ V.3.0 АКТИВНА
              </span>
            </motion.div>

            <h1 className="font-display text-7xl sm:text-8xl md:text-9xl font-bold leading-[0.9] tracking-tighter text-white mb-8">
              <motion.span 
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="block"
              >
                РЕЦЕПТЫ
              </motion.span>
              <motion.span 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-corgi-500 via-corgi-400 to-yellow-400"
              >
                & КОРГИ
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl text-white/60 max-w-xl font-light leading-relaxed mb-12 tracking-wide"
            >
              Гиперсовременная платформа фуд-синтеза от блоггера "Рецепты и Корги". 
              Спроектировано для людей. Одобрено пушистыми экспертами.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <button 
                onClick={() => document.getElementById('generator')?.scrollIntoView({behavior: 'smooth'})}
                className="group relative px-8 py-4 bg-white text-black font-display font-bold text-lg rounded-full overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Создать Рецепт <Sparkles size={18} />
                </span>
                <div className="absolute inset-0 bg-corgi-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              </button>
              
              <button 
                onClick={() => document.getElementById('recipes')?.scrollIntoView({behavior: 'smooth'})}
                className="px-8 py-4 border border-white/10 bg-white/5 backdrop-blur-md text-white font-display font-bold text-lg rounded-full hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                Меню <ArrowDownRight size={18} />
              </button>
            </motion.div>
          </div>

          {/* Visual Section - Enhanced Glass */}
          <div className="lg:col-span-5 relative hidden lg:block perspective-1000">
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotateX: [0, 5, 0],
                rotateY: [0, 5, 0]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative z-20 preserve-3d"
            >
              <div className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_50px_100px_-20px_rgba(255,77,0,0.15)] bg-black">
                <img 
                  src="https://images.unsplash.com/photo-1612536053381-696179b53685?q=80&w=1000&auto=format&fit=crop" 
                  alt="Cyber Corgi" 
                  className="w-full h-full object-cover scale-110 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                {/* Glass Card Overlay */}
                <div className="absolute bottom-8 left-8 right-8 p-6 apple-glass rounded-3xl shadow-2xl">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-corgi-500 to-yellow-500 flex items-center justify-center text-black shadow-lg shadow-corgi-500/30">
                      <Zap size={24} className="fill-black" />
                    </div>
                    <div>
                      <div className="text-xs text-corgi-200 uppercase tracking-widest font-bold mb-1">Статус Системы</div>
                      <div className="font-display font-bold text-xl leading-none text-white">Перегрузка Милотой</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative Elements behind */}
            <div className="absolute top-10 -right-10 w-72 h-72 border border-white/5 rounded-full animate-spin-slow dashed-border" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;