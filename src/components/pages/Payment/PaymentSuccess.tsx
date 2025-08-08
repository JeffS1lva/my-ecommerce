import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Package, Mail, Home, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface SessionDetails {
  id: string;
  amount_total: number;
  customer_details: {
    name: string;
    email: string;
    phone: string;
    address: {
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postal_code: string;
      country: string;
    };
  };
  line_items: {
    data: Array<{
      description: string;
      quantity: number;
      amount_total: number;
    }>;
  };
  payment_status: string;
  shipping_details?: {
    name: string;
    address: {
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postal_code: string;
      country: string;
    };
  };
}

export const SuccessPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [sessionDetails, setSessionDetails] = useState<SessionDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (sessionId) {
      fetchSessionDetails();
    } else {
      setError('ID da sessão não encontrado');
      setLoading(false);
    }
  }, [sessionId]);

  const fetchSessionDetails = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/checkout-session/${sessionId}`);
      
      if (response.ok) {
        const details = await response.json();
        setSessionDetails(details);
      } else {
        setError('Erro ao carregar detalhes do pedido');
      }
    } catch (err) {
      console.error('Erro ao buscar detalhes:', err);
      setError('Erro de conexão');
    } finally {
      setLoading(false);
    }
  };

  const handleContinueShopping = () => {
    // Limpar dados do checkout
    sessionStorage.removeItem('checkout_info');
    navigate('/');
  };

  const sendConfirmationEmail = async () => {
    // Aqui você pode implementar o envio de email de confirmação
    alert('Email de confirmação enviado!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-emerald-600 mx-auto mb-4" />
          <p className="text-gray-600">Carregando detalhes do pedido...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center">
        <Card className="max-w-md mx-4">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">❌</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Erro</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={() => navigate('/')} className="w-full">
              Voltar ao início
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header de Sucesso */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Pagamento Realizado com Sucesso! 🎉
          </h1>
          <p className="text-gray-600 text-lg">
            Seu pedido foi confirmado e está sendo processado
          </p>
          {sessionDetails && (
            <p className="text-sm text-gray-500 mt-2">
              ID do Pedido: <span className="font-mono font-bold">{sessionDetails.id}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Detalhes do Pedido */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="text-emerald-600" size={20} />
                Detalhes do Pedido
              </CardTitle>
            </CardHeader>
            <CardContent>
              {sessionDetails?.line_items?.data ? (
                <div className="space-y-3">
                  {sessionDetails.line_items.data.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                      <div>
                        <p className="font-medium">{item.description}</p>
                        <p className="text-sm text-gray-500">Quantidade: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">
                        R$ {(item.amount_total / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  ))}
                  <div className="pt-3 border-t-2 border-emerald-100">
                    <div className="flex justify-between items-center">
                      <p className="text-lg font-bold">Total:</p>
                      <p className="text-xl font-bold text-emerald-600">
                        R$ {sessionDetails.amount_total ? 
                          (sessionDetails.amount_total / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) 
                          : '0,00'
                        }
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500">Detalhes do pedido não disponíveis</p>
              )}
            </CardContent>
          </Card>

          {/* Informações de Entrega */}
          {sessionDetails?.shipping_details && (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Home className="text-blue-600" size={20} />
                  Endereço de Entrega
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">{sessionDetails.shipping_details.name}</p>
                  <p>{sessionDetails.shipping_details.address.line1}</p>
                  {sessionDetails.shipping_details.address.line2 && (
                    <p>{sessionDetails.shipping_details.address.line2}</p>
                  )}
                  <p>
                    {sessionDetails.shipping_details.address.city}, {sessionDetails.shipping_details.address.state}
                  </p>
                  <p>CEP: {sessionDetails.shipping_details.address.postal_code}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Informações do Cliente */}
          {sessionDetails?.customer_details && (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="text-purple-600" size={20} />
                  Informações de Contato
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Nome:</span> {sessionDetails.customer_details.name}</p>
                  <p><span className="font-medium">Email:</span> {sessionDetails.customer_details.email}</p>
                  {sessionDetails.customer_details.phone && (
                    <p><span className="font-medium">Telefone:</span> {sessionDetails.customer_details.phone}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Status do Pagamento */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="text-green-600" size={20} />
                Status do Pagamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full font-medium">
                  {sessionDetails?.payment_status === 'paid' ? '✅ Pago' : 'Processando'}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Você receberá um email de confirmação em breve
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Próximos Passos */}
        <Card className="mt-6 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardContent className="p-6">
            <h3 className="font-bold text-lg mb-4 text-center">Próximos Passos</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="space-y-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xl">📧</span>
                </div>
                <h4 className="font-medium">Confirmação por Email</h4>
                <p className="text-sm text-gray-600">Você receberá um email com todos os detalhes</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xl">📦</span>
                </div>
                <h4 className="font-medium">Preparação do Pedido</h4>
                <p className="text-sm text-gray-600">Seu pedido será preparado em até 24h</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xl">🚚</span>
                </div>
                <h4 className="font-medium">Envio e Rastreamento</h4>
                <p className="text-sm text-gray-600">Código de rastreamento será enviado</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ações */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <Button
            onClick={sendConfirmationEmail}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Mail size={16} />
            Reenviar Confirmação
          </Button>
          <Button
            onClick={handleContinueShopping}
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white flex items-center gap-2"
          >
            <Home size={16} />
            Continuar Comprando
          </Button>
        </div>
      </div>
    </div>
  );
};