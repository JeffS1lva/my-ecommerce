import React from 'react';
import { ShoppingCart, Heart, User } from 'lucide-react';
import type { Product } from '@/types/index';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
  token?: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  isFavorite: boolean;
  user: User | null;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
  user,
}) => {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) {
      alert('Por favor, faça login para adicionar produtos ao carrinho');
      return;
    }
    onAddToCart(product);
  };

  const handleToggleFavorite = () => {
    if (!user) {
      alert('Por favor, faça login para favoritar produtos');
      return;
    }
    onToggleFavorite(product.id);
  };

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <Card onClick={handleCardClick} className="group relative overflow-hidden bg-gradient-to-br from-white to-gray-50/50 shadow-md hover:shadow-2xl transition-all duration-500  backdrop-blur-sm p-0 cursor-pointer">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform translate-x-[-100%] group-hover:translate-x-[100%] z-10" />

      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover transition-all duration-700"
        />

        {user?.role !== 'admin' && (
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              handleToggleFavorite();
            }}
            className={`absolute top-4 right-4 z-20 rounded-full shadow-lg transition-all duration-300 ${isFavorite
              ? 'bg-red-500 text-white hover:bg-red-600 scale-100'
              : 'bg-white/90 hover:bg-white text-gray-800 hover:scale-110'
              } ${!user ? 'opacity-75' : ''}`}
            title={!user ? 'Faça login para favoritar' : isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
          </Button>
        )}

        {!user && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 z-15">
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <div className="flex items-center space-x-2 text-gray-700">
                <User size={16} />
                <span className="text-sm font-medium">Faça login para comprar</span>
              </div>
            </div>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <CardHeader>
        <CardTitle className="text-xl font-bold line-clamp-2 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent group-hover:from-indigo-600 group-hover:to-purple-600 transition-all duration-300">
          {product.name}
        </CardTitle>
        <CardDescription className="line-clamp-3 text-gray-600 leading-relaxed">
          {product.description}
        </CardDescription>
      </CardHeader>

      <CardFooter className="pt-0 pb-6">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col">
            <span className="text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
            <span className="text-xs text-gray-500 line-through">
              R$ {(product.price * 1.2).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>

          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 px-6 py-3 rounded-xl font-bold ${user
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white'
              : 'bg-gray-400 hover:bg-gray-500 text-white cursor-not-allowed'}`}
            disabled={!user}
            title={!user ? 'Faça login para adicionar ao carrinho' : 'Adicionar ao carrinho'}
          >
            <ShoppingCart size={18} className="mr-2" />
            {user ? 'Comprar' : 'Login'}
          </Button>
        </div>
      </CardFooter>

      <div className="absolute inset-0 rounded-xl shadow-2xl shadow-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </Card>
  );
};
