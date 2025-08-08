import React from 'react';
import type { Product, Category } from '@/types/index';
import { CategoryFilter } from './CategoryFilter';
import { ProductCard } from './ProductCard';
import { Button } from '../ui/button';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
}

interface ProductsViewProps {
  products: Product[];
  categories: Category[];
  searchTerm: string;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  favorites: string[];
  user: User | null;
  onEditProductsClick?: () => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  products,
  categories,
  searchTerm,
  selectedCategory,
  onCategoryChange,
  onAddToCart,
  onToggleFavorite,
  favorites,
  user,
  onEditProductsClick,
}) => {
  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {user?.role === 'admin' && onEditProductsClick && (
        <div className="mb-6 text-right">
          <Button
            onClick={onEditProductsClick}
            variant="outline"
          >
            Editar Produtos
          </Button>
        </div>
      )}

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
      />

      <div className="mb-4 flex items-center justify-between">
        {(searchTerm || selectedCategory !== 'all') && filteredProducts.length > 0 && (
          <button
            onClick={() => onCategoryChange('all')}
            className="text-sm text-indigo-600 hover:text-indigo-800 underline"
          >
            Limpar filtros
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
            isFavorite={favorites.includes(product.id)}
            user={user}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum produto encontrado</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm ? (
                <>Não encontramos produtos para "{searchTerm}"</>
              ) : (
                <>Não há produtos disponíveis nesta categoria</>
              )}
            </p>
            <p className="text-sm text-gray-400">
              Tente ajustar seus filtros ou termos de busca
            </p>
          </div>
        </div>
      )}
    </div>
  );
};