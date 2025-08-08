import React, { useState } from 'react';
import { CreditCard, Shield, Truck, Gift, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
} from '../ui/card';
import { Button } from '../ui/button';

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface ProductInCart {
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface OrderSummaryProps {
  totalItems: number;
  totalPrice: number;
  user?: User | null;
  cartItems: ProductInCart[];
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  totalItems,
  totalPrice,
  user,
  cartItems
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch(`${API_BASE_URL}/create-checkout-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          products: cartItems,
          userInfo: user ? {
            id: user.id,
            email: user.email,
            name: user.name
          } : null
        }),
      });

      const data = await response.json();

      if (data.url) {
        // Salvar informações do checkout no sessionStorage para recuperar depois
        sessionStorage.setItem('checkout_info', JSON.stringify({
          totalItems,
          totalPrice,
          timestamp: new Date().toISOString()
        }));
        
        window.location.href = data.url;
      } else {
        alert('Erro ao redirecionar para pagamento.');
      }
    } catch (error) {
      console.error('Erro ao iniciar pagamento:', error);
      alert('Erro ao iniciar pagamento. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Card principal do resumo */}
      <Card className="border-0 shadow-xl rounded-2xl bg-white/80 backdrop-blur-sm overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 rounded-tl-lg rounded-tr-lg">
          <CardTitle className="text-white text-2xl font-bold flex items-center gap-3">
            <CreditCard size={28} />
            Resumo do Pedido
          </CardTitle>
          {user && (
            <p className="text-emerald-100 text-sm mt-2">
              Pedido para: {user.name}
            </p>
          )}
        </div>

        <CardContent className="p-6 space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-gray-600">
              Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'itens'})
            </span>
            <span className="font-semibold text-lg">
              R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Truck size={18} className="text-emerald-500" />
              <span className="text-gray-600">Frete</span>
            </div>
            <div className="flex items-center gap-2">
              <Gift size={16} className="text-emerald-500" />
              <span className="font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Grátis
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="font-bold text-xl text-gray-900">Total</span>
              <span className="font-bold text-2xl text-emerald-600">
                R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-6 bg-gray-50/50">
          <Button
            className={`w-full py-4 rounded-xl text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 group ${
              user && !isLoading
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!user || isLoading}
            onClick={handleCheckout}
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="mr-2 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Shield size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                {user ? 'Finalizar Compra Segura' : 'Login Necessário'}
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Card de benefícios */}
      <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardContent className="p-6">
          <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Gift className="text-indigo-500" size={20} />
            Vantagens da sua compra
          </h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
              <span>Pagamento 100% seguro com Stripe</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
              <span>Aceita cartão e boleto bancário</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
              <span>Garantia de satisfação</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
              <span>Suporte ao cliente 24/7</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card de informações de entrega */}
      <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50">
        <CardContent className="p-6">
          <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Truck className="text-emerald-500" size={20} />
            Opções de Entrega
          </h4>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-emerald-100">
              <div>
                <span className="font-medium text-gray-800">Frete Grátis</span>
                <p className="text-gray-500 text-xs">3 a 7 dias úteis</p>
              </div>
              <span className="text-emerald-600 font-bold">Grátis</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-emerald-100">
              <div>
                <span className="font-medium text-gray-800">Entrega Expressa</span>
                <p className="text-gray-500 text-xs">1 a 2 dias úteis</p>
              </div>
              <span className="text-gray-700 font-bold">R$ 15,00</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};