import React from 'react';
import { Button } from '../ui/button';
import type { Category } from '@/types/index';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange
}) => (
  <div className="flex flex-wrap gap-3 mb-8">
    {categories.map((category, index) => (
      <Button
        key={category.id}
        variant={selectedCategory === category.id ? "default" : "outline"}
        onClick={() => onCategoryChange(category.id)}
        className={`
          relative overflow-hidden rounded-full px-6 py-2.5
          transform transition-all duration-300 ease-in-out
          hover:scale-105 hover:shadow-lg hover:-translate-y-0.5
          active:scale-95 active:translate-y-0
          ${selectedCategory === category.id
            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl border-0'
            : 'bg-white/50 backdrop-blur-sm border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50/80 text-gray-700 hover:text-blue-700'
          }
          before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent
          before:translate-x-[-100%] before:transition-transform before:duration-700
          hover:before:translate-x-[100%]
          group
        `}
        style={{
          animationDelay: selectedCategory === category.id ? `${index * 0.1}s` : '0s'
        }}
      >
        <span className="relative z-10 font-medium tracking-wide">
          {category.name}
        </span>

        {/* Efeito de brilho no hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent 
                          transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out" />
        </div>

        {/* Indicador ativo com ponto pulsante */}
        {selectedCategory === category.id && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping">
            <div className="absolute inset-0 w-3 h-3 bg-yellow-300 rounded-full animate-pulse" />
          </div>
        )}

        {/* Efeito ripple ao clicar */}
        <div className="absolute inset-0 rounded-full opacity-0 group-active:opacity-100 
                        bg-gradient-radial from-white/30 to-transparent animate-ping" />
      </Button>
    ))}
  </div>
);