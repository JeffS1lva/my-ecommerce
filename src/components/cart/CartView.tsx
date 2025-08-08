import React from 'react';
import { ShoppingCart, Sparkles, ArrowLeft, User, Lock } from 'lucide-react';
import type { CartItem as CartItemType } from '@/types/index';
import { CartItem } from './CartItem';
import { OrderSummary } from './OrderSummary';
import { Button } from '../ui/button';

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface CartViewProps {
  cart: CartItemType[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onSetCurrentView: (view: 'products' | 'cart') => void;
  totalItems: number;
  totalPrice: number;
  user: User | null;  // Added user prop
}

export const CartView: React.FC<CartViewProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  onSetCurrentView,
  totalItems,
  totalPrice,
  user  // Added user prop
}) => {
  // Show login required message if user is not logged in and has items in cart
  const showLoginRequired = !user && cart.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header moderno */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl shadow-lg">
              <ShoppingCart className="text-white" size={32} />
            </div>
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Seu Carrinho
              </h2>
              <p className="text-gray-500 mt-1">
                {user && user.name && (
                  <span className="text-emerald-600 font-medium">{user.name}, </span>
                )}
                {totalItems > 0 && `${totalItems} ${totalItems === 1 ? 'item selecionado' : 'itens selecionados'}`}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={() => onSetCurrentView('products')}
            className="flex items-center gap-2 hover:bg-emerald-50 hover:text-emerald-600 rounded-2xl px-6 py-3 transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft size={20} />
            Continuar comprando
          </Button>
        </div>

        {/* Login Required Banner */}
        {showLoginRequired && (
          <div className="mb-8 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-100 rounded-xl">
                <Lock className="text-amber-600" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-amber-800 mb-1">
                  Login necessário para finalizar compra
                </h3>
                <p className="text-amber-700 text-sm">
                  Você pode continuar navegando, mas precisará fazer login para finalizar sua compra.
                </p>
              </div>
              <Button
                onClick={() => onSetCurrentView('products')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-xl transition-colors duration-200"
              >
                Fazer Login
              </Button>
            </div>
          </div>
        )}

        {cart.length === 0 ? (
          <div className="text-center py-24">
            <div className="relative mb-8">
              <ShoppingCart size={120} className="mx-auto text-gray-200" />
              <Sparkles className="absolute top-4 right-1/2 translate-x-8 text-emerald-300 animate-pulse" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-3">
              Seu carrinho está vazio
            </h3>
            <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
              {user ? (
                `Olá ${user.name}! Que tal descobrir nossos produtos incríveis e começar suas compras?`
              ) : (
                'Que tal descobrir nossos produtos incríveis e começar suas compras?'
              )}
            </p>
            <Button
              onClick={() => onSetCurrentView('products')}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Explorar produtos
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-8 bg-gradient-to-b from-emerald-500 to-teal-600 rounded-full"></div>
                <h3 className="text-xl font-semibold text-gray-700">Itens do carrinho</h3>
              </div>
              {cart.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemove={onRemoveFromCart}
                  user={user}  // Pass user to CartItem
                />
              ))}
            </div>

            <div className="xl:col-span-1">
              <OrderSummary
                totalItems={totalItems}
                totalPrice={totalPrice}
                user={user}
                cartItems={cart.map(item => ({
                  name: item.name,
                  price: item.price,
                  quantity: item.quantity,
                  image: item.image,
                }))}
              />
            </div>
          </div>
        )}

      </div>
    </div>
  );
};