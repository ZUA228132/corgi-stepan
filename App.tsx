import React from 'react';
import Hero from './components/Hero';
import RecipeGenerator from './components/RecipeGenerator';
import RecipeCard from './components/RecipeCard';
import Marquee from './components/Marquee';
import Footer from './components/Footer';
import { MOCK_RECIPES } from './constants';
import { Menu, Search, User, Zap, ArrowUpRight } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-corgi-500 selection:text-white overflow-x-hidden font-sans">
      
      {/* Noise Overlay */}
      <div className="noise-bg" />

      {/* Navigation - Apple Glass Style */}
      <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <div className="w-full max-w-6xl apple-glass rounded-full px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              <Zap size={16} className="text-black fill-black" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">Рецепты и Корги</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70 tracking-wide">
            <a href="#" className="hover:text-white transition-colors">Главная</a>
            <a href="#recipes" className="hover:text-white transition-colors">Меню</a>
            <a href="#about" className="hover:text-white transition-colors">Блог</a>
            <a href="#contact" className="hover:text-white transition-colors">Связь</a>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-full hover:bg-white/10 transition-colors">
              <Search size={18} className="text-white/70 hover:text-white" />
            </button>
            <button className="hidden md:block px-5 py-2 rounded-full bg-white text-black text-xs font-bold hover:bg-zinc-200 transition-colors tracking-wide">
              ВОЙТИ
            </button>
            <button className="md:hidden p-2.5 text-white/70 hover:text-white transition-colors">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        
        <Marquee />
        
        <div id="generator" className="relative px-6">
          <RecipeGenerator />
        </div>

        <section id="recipes" className="container mx-auto px-6 py-40">
          <div className="flex items-end justify-between mb-20">
            <div>
              <span className="text-corgi-500 font-mono text-sm tracking-[0.2em] uppercase mb-4 block">Выбор Редакции</span>
              <h2 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight">Популярное <br />Сейчас</h2>
            </div>
            <a href="#" className="hidden md:flex items-center gap-3 text-zinc-400 border-b border-zinc-700 pb-1 hover:text-white hover:border-corgi-500 transition-colors group">
              Смотреть всё меню <ArrowUpRight size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MOCK_RECIPES.map((recipe, index) => (
              <RecipeCard key={recipe.id} recipe={recipe} featured={index === 0} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-40 bg-corgi-500 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-white/30 to-transparent blur-3xl rounded-full" />
          
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="font-display text-6xl md:text-9xl font-black text-black mb-10 leading-[0.85] tracking-tighter">
              ВСТУПАЙ В <br /> КЛУБ КОРГИ
            </h2>
            <p className="text-2xl text-black/80 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Еженедельные рецепты, хаос и никакой рекламы. Только чистая энергия.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="vash@email.com" 
                className="flex-1 px-8 py-6 rounded-full bg-black text-white placeholder:text-zinc-500 focus:outline-none focus:ring-4 focus:ring-black/20 font-bold text-lg"
              />
              <button className="px-12 py-6 bg-white text-black font-black uppercase tracking-wide rounded-full hover:scale-105 transition-transform shadow-2xl shadow-black/25">
                Старт
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;