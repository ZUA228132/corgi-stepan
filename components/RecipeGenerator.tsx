import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, ArrowRight, Save, Share2 } from 'lucide-react';
import { Recipe, LoadingState } from '../types';
import { generateRecipe } from '../services/geminiService';

const RecipeGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);
  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(LoadingState.LOADING);
    setGeneratedRecipe(null);

    const recipe = await generateRecipe(prompt);
    
    if (recipe) {
      setGeneratedRecipe(recipe);
      setLoading(LoadingState.SUCCESS);
    } else {
      setLoading(LoadingState.ERROR);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto my-32 relative z-10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[40px] apple-glass p-1"
      >
        {/* Subtle Gradient Overlay */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-gradient-to-b from-corgi-500/15 to-transparent pointer-events-none blur-3xl" />

        <div className="relative z-10 p-8 md:p-20">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Нейро-Кухня
            </h2>
            <p className="text-white/60 text-xl max-w-2xl mx-auto font-normal leading-relaxed">
              Опишите ингредиенты или настроение. Искусственный интеллект создаст идеальный рецепт.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="max-w-3xl mx-auto relative group">
            {/* iOS Spotlight Style Input */}
            <div className="relative flex items-center input-glass rounded-full p-2 transition-all duration-300 focus-within:bg-white/10 focus-within:ring-1 focus-within:ring-white/20">
              <div className="pl-6 text-corgi-500">
                <Sparkles size={24} />
              </div>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Полезный ужин для корги..."
                className="w-full px-4 py-4 bg-transparent text-xl text-white placeholder:text-white/30 focus:outline-none font-sans font-medium"
              />
              <button
                type="submit"
                disabled={loading === LoadingState.LOADING || !prompt}
                className="p-3 bg-white text-black rounded-full hover:bg-corgi-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-black shadow-lg"
              >
                {loading === LoadingState.LOADING ? (
                  <Loader2 className="animate-spin" size={24} />
                ) : (
                  <ArrowRight size={24} />
                )}
              </button>
            </div>
          </form>

          {/* Loading Visualization */}
          <AnimatePresence>
            {loading === LoadingState.LOADING && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-16 text-center"
              >
                <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                  <Loader2 className="animate-spin text-corgi-500" size={18} />
                  <span className="text-white/80 font-sans text-sm font-medium tracking-wide">
                    Анализ вкусовых паттернов...
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result Display - Holographic Dashboard Look */}
          <AnimatePresence>
            {generatedRecipe && (
              <motion.div 
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="mt-20 bg-black/40 rounded-[40px] border border-white/10 overflow-hidden backdrop-blur-3xl shadow-2xl"
              >
                <div className="grid md:grid-cols-12 gap-0">
                  {/* Left Panel: Info */}
                  <div className="md:col-span-5 bg-white/5 p-10 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between">
                     <div>
                        <div className="flex flex-wrap gap-2 mb-8">
                          {generatedRecipe.tags.slice(0, 3).map((tag, idx) => (
                            <span key={idx} className="px-4 py-1.5 text-xs font-semibold text-black bg-white rounded-full">
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="font-display text-4xl font-bold text-white mb-6 leading-[1.1]">
                          {generatedRecipe.title}
                        </h3>
                        <p className="text-zinc-400 mb-10 leading-relaxed text-lg font-normal">
                          {generatedRecipe.description}
                        </p>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 bg-black/30 rounded-3xl border border-white/5">
                          <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2 font-bold">Время</div>
                          <div className="font-display text-2xl text-white">{generatedRecipe.prepTime}</div>
                        </div>
                        <div className="p-5 bg-black/30 rounded-3xl border border-white/5">
                          <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2 font-bold">Уровень</div>
                          <div className="font-display text-2xl text-corgi-500">{generatedRecipe.difficulty}</div>
                        </div>
                      </div>
                  </div>

                  {/* Right Panel: Data */}
                  <div className="md:col-span-7 p-10 bg-black/20">
                    <div className="flex justify-end gap-3 mb-8">
                        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors border border-white/5">
                            <Save size={20} />
                        </button>
                        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors border border-white/5">
                            <Share2 size={20} />
                        </button>
                    </div>

                    <div className="mb-10">
                      <h4 className="flex items-center gap-3 font-display text-xl text-white mb-6 border-b border-white/10 pb-4">
                        <span className="text-corgi-500 font-mono">01.</span> ИНГРЕДИЕНТЫ
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {generatedRecipe.ingredients.map((ing, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-white/80 font-light group">
                            <span className="w-1.5 h-1.5 bg-zinc-600 group-hover:bg-corgi-500 transition-colors rounded-full" />
                            {ing}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-3 font-display text-xl text-white mb-6 border-b border-white/10 pb-4">
                        <span className="text-corgi-500 font-mono">02.</span> ПРОЦЕСС
                      </h4>
                      <div className="space-y-6">
                        {generatedRecipe.instructions.map((step, idx) => (
                          <div key={idx} className="flex gap-5">
                            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-xl bg-white/5 text-corgi-500 font-mono text-sm border border-white/10 font-bold">
                              {idx + 1}
                            </span>
                            <p className="text-white/80 leading-relaxed pt-1 font-light">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default RecipeGenerator;