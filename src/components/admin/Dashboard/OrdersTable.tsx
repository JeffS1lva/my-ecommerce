import React, {  } from 'react';
import {  ShoppingCart, Package, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import type {  TabType } from '@/types/index';

import { Button } from '@/components/ui/button';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';


// Tipos para os pedidos
interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  totalAmount: number;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

// Estender o tipo TabType
type ExtendedTabType = TabType | 'orders';

// Componente da tabela de pedidos
export const OrdersTable: React.FC<{
  orders: Order[];
  onUpdateStatus: (orderId: string, status: Order['status']) => Promise<void>;
  onViewDetails: (order: Order) => void;
  loading: boolean;
}> = ({ orders, onUpdateStatus, onViewDetails, loading }) => {
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'processing': return <Package className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'Pendente';
      case 'processing': return 'Processando';
      case 'completed': return 'Concluído';
      case 'cancelled': return 'Cancelado';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Nenhum pedido encontrado</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Estatísticas rápidas dos pedidos */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="text-sm font-medium">Pendentes</p>
                <p className="text-2xl font-bold">
                  {orders.filter(order => order.status === 'pending').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Processando</p>
                <p className="text-2xl font-bold">
                  {orders.filter(order => order.status === 'processing').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm font-medium">Concluídos</p>
                <p className="text-2xl font-bold">
                  {orders.filter(order => order.status === 'completed').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm font-medium">Cancelados</p>
                <p className="text-2xl font-bold">
                  {orders.filter(order => order.status === 'cancelled').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de pedidos */}
      <Card>
        <CardHeader>
          <CardTitle>Pedidos Realizados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">ID do Pedido</th>
                  <th className="text-left p-3">Cliente</th>
                  <th className="text-left p-3">Status</th>
                  <th className="text-left p-3">Valor Total</th>
                  <th className="text-left p-3">Data</th>
                  <th className="text-left p-3">Ações</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-mono text-sm">#{order.id.slice(0, 8)}</td>
                    <td className="p-3">
                      <div>
                        <p className="font-medium">{order.customerName}</p>
                        <p className="text-sm text-gray-500">{order.customerEmail}</p>
                      </div>
                    </td>
                    <td className="p-3">
                      <Badge className={`${getStatusColor(order.status)} flex items-center w-fit space-x-1`}>
                        {getStatusIcon(order.status)}
                        <span>{getStatusText(order.status)}</span>
                      </Badge>
                    </td>
                    <td className="p-3 font-medium">
                      R$ {order.totalAmount.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="p-3 text-sm">
                      {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onViewDetails(order)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Ver
                        </Button>
                        {order.status === 'pending' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onUpdateStatus(order.id, 'processing')}
                          >
                            Processar
                          </Button>
                        )}
                        {order.status === 'processing' && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onUpdateStatus(order.id, 'completed')}
                            >
                              Concluir
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onUpdateStatus(order.id, 'cancelled')}
                            >
                              Cancelar
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Modal de detalhes do pedido
export const OrderDetailsModal: React.FC<{
  order: Order | null;
  onClose: () => void;
}> = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Detalhes do Pedido #{order.id.slice(0, 8)}</h2>
          <Button variant="ghost" onClick={onClose}>
            <XCircle className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-4">
          {/* Informações do cliente */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informações do Cliente</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Nome:</strong> {order.customerName}</p>
              <p><strong>Email:</strong> {order.customerEmail}</p>
            </CardContent>
          </Card>

          {/* Status e datas */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Status do Pedido</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Status:</strong> <Badge className={`ml-2`}>{order.status}</Badge></p>
              <p><strong>Criado em:</strong> {new Date(order.createdAt).toLocaleString('pt-BR')}</p>
              <p><strong>Atualizado em:</strong> {new Date(order.updatedAt).toLocaleString('pt-BR')}</p>
            </CardContent>
          </Card>

          {/* Itens do pedido */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Itens do Pedido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium">{item.productName}</p>
                      <p className="text-sm text-gray-500">
                        Quantidade: {item.quantity} x R$ {item.unitPrice.toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                    <p className="font-bold">
                      R$ {item.totalPrice.toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <p className="text-lg font-bold">Total do Pedido:</p>
                  <p className="text-lg font-bold text-green-600">
                    R$ {order.totalAmount.toFixed(2).replace('.', ',')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};