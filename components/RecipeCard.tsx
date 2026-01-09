import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, ArrowUpRight } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  featured?: boolean;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, featured = false }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.4 }}
      className={`group relative flex flex-col bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-corgi-500/30 rounded-[2rem] overflow-hidden transition-all duration-500 shadow-2xl shadow-black/50 ${featured ? 'md:col-span-2' : ''}`}
    >
      <div className={`relative overflow-hidden ${featured ? 'h-80 md:h-96' : 'h-72'}`}>
        <img 
          src={recipe.imageUrl || `https://placehold.co/600x400/1a1a1a/FFF?text=${recipe.title.substring(0,10)}`} 
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent opacity-80" />
        
        {/* Floating Tags */}
        <div className="absolute top-5 left-5 flex gap-2">
          {recipe.tags.slice(0, 2).map((tag, idx) => (
            <span key={idx} className="px-4 py-1.5 text-xs font-bold text-white bg-black/40 backdrop-blur-md border border-white/10 rounded-full uppercase tracking-wider">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex-1 p-8 flex flex-col">
        <div className="mb-auto">
          <h3 className="font-display text-2xl font-bold text-white mb-4 group-hover:text-corgi-500 transition-colors leading-tight">
            {recipe.title}
          </h3>
          <p className="text-zinc-400 text-sm line-clamp-2 mb-8 font-light leading-relaxed">
            {recipe.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <div className="flex items-center gap-5 text-xs font-medium text-zinc-500 uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <Clock size={16} className="text-corgi-500" />
              {recipe.prepTime}
            </span>
            <span className="flex items-center gap-2">
              <Users size={16} className="text-corgi-500" />
              {recipe.servings} ПЕРС.
            </span>
          </div>

          <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-corgi-500 hover:text-white transition-all duration-300 transform group-hover:rotate-45">
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default RecipeCard;