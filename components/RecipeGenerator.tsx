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
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[3rem] apple-glass"
      >
        {/* Subtle Gradient Overlay */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-gradient-to-b from-corgi-500/10 to-transparent pointer-events-none blur-3xl" />

        <div className="relative z-10 p-8 md:p-20">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              НЕЙРО-КУХНЯ
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Активируйте алгоритм для генерации гастрономических шедевров. 
              Просто введите ингредиенты или желаемое настроение.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="max-w-4xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-corgi-500 to-purple-500 rounded-3xl blur opacity-20 group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />
            <div className="relative flex items-center bg-black/60 rounded-3xl p-3 border border-white/10 focus-within:border-corgi-500/50 transition-colors backdrop-blur-xl">
              <div className="pl-6 text-corgi-500">
                <Sparkles size={28} />
              </div>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Что будем готовить? (например: полезный ужин для корги)"
                className="w-full px-6 py-5 bg-transparent text-xl text-white placeholder:text-zinc-500 focus:outline-none font-display"
              />
              <button
                type="submit"
                disabled={loading === LoadingState.LOADING || !prompt}
                className="px-8 py-5 bg-white text-black font-bold rounded-2xl hover:bg-corgi-400 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading === LoadingState.LOADING ? (
                  <Loader2 className="animate-spin" size={24} />
                ) : (
                  <ArrowRight size={28} />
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
                  <Loader2 className="animate-spin text-corgi-500" size={20} />
                  <span className="text-white/80 font-mono text-sm tracking-wider uppercase">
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
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mt-20 bg-black/30 rounded-[2.5rem] border border-white/10 overflow-hidden backdrop-blur-3xl shadow-2xl"
              >
                <div className="grid md:grid-cols-12 gap-0">
                  {/* Left Panel: Info */}
                  <div className="md:col-span-5 bg-white/5 p-10 border-r border-white/5 flex flex-col justify-between">
                     <div>
                        <div className="flex flex-wrap gap-2 mb-8">
                          {generatedRecipe.tags.slice(0, 3).map((tag, idx) => (
                            <span key={idx} className="px-4 py-1.5 text-xs font-bold text-black bg-white rounded-full">
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="font-display text-4xl font-bold text-white mb-6 leading-[1.1]">
                          {generatedRecipe.title}
                        </h3>
                        <p className="text-zinc-400 mb-10 leading-relaxed text-lg font-light">
                          {generatedRecipe.description}
                        </p>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 bg-black/50 rounded-2xl border border-white/5">
                          <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2 font-bold">Время</div>
                          <div className="font-display text-2xl text-white">{generatedRecipe.prepTime}</div>
                        </div>
                        <div className="p-5 bg-black/50 rounded-2xl border border-white/5">
                          <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2 font-bold">Уровень</div>
                          <div className="font-display text-2xl text-corgi-500">{generatedRecipe.difficulty}</div>
                        </div>
                      </div>
                  </div>

                  {/* Right Panel: Data */}
                  <div className="md:col-span-7 p-10 bg-black/20">
                    <div className="flex justify-end gap-4 mb-8">
                        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors">
                            <Save size={20} />
                        </button>
                        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors">
                            <Share2 size={20} />
                        </button>
                    </div>

                    <div className="mb-10">
                      <h4 className="flex items-center gap-3 font-display text-xl text-white mb-6 border-b border-white/10 pb-4">
                        <span className="text-corgi-500 font-mono">01.</span> ИНГРЕДИЕНТЫ
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {generatedRecipe.ingredients.map((ing, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-zinc-300 group">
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
                            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-corgi-500 font-mono text-sm border border-white/10">
                              {idx + 1}
                            </span>
                            <p className="text-zinc-300 leading-relaxed pt-1">{step}</p>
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