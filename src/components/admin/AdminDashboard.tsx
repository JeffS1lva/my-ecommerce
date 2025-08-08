import { AlertCircle, ArrowLeft, BarChart3, RefreshCw, Shield, ShoppingCart, Users } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import { OrderDetailsModal, OrdersTable } from "./Dashboard/OrdersTable";
import { ModernUsersTable } from "./Dashboard/UsersTable";
import { DashboardStats } from "./Dashboard/DashBoardStates";
import { Alert, AlertDescription } from "../ui/alert";
import { Button } from "../ui/button";
import { useApiCall } from "@/hooks/useApi";
import type { AdminDashboardProps, ExtendedTabType, Order, User } from "@/types";
import type { Stats } from "fs";
import { useCallback, useEffect, useState } from "react";

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ExtendedTabType>('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const { apiCall } = useApiCall();

  const handleError = useCallback((err: unknown, defaultMessage: string) => {
    setError(err instanceof Error ? err.message : defaultMessage);
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiCall('/admin/users');
      setUsers(response.users || []);
    } catch (err) {
      handleError(err, 'Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  }, [apiCall, handleError]);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiCall('/admin/orders');
      setOrders(response.orders || []);
    } catch (err) {
      handleError(err, 'Erro ao carregar pedidos');
    } finally {
      setLoading(false);
    }
  }, [apiCall, handleError]);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiCall('/admin/stats');
      setStats(response.stats || null);
    } catch (err) {
      handleError(err, 'Erro ao carregar estatísticas');
    } finally {
      setLoading(false);
    }
  }, [apiCall, handleError]);

  const updateOrderStatus = useCallback(async (orderId: string, status: Order['status']) => {
    try {
      await apiCall(`/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
        headers: { 'Content-Type': 'application/json' }
      });
      await fetchOrders();
    } catch (err) {
      handleError(err, 'Erro ao atualizar status do pedido');
    }
  }, [apiCall, fetchOrders, handleError]);

  const promoteUser = useCallback(async (userId: string) => {
    try {
      await apiCall(`/admin/users/${userId}/promote`, { method: 'PATCH' });
      await fetchUsers();
    } catch (err) {
      handleError(err, 'Erro ao promover usuário');
    }
  }, [apiCall, fetchUsers, handleError]);

  const demoteUser = useCallback(async (userId: string) => {
    try {
      await apiCall(`/admin/users/${userId}/demote`, { method: 'PATCH' });
      await fetchUsers();
    } catch (err) {
      handleError(err, 'Erro ao rebaixar usuário');
    }
  }, [apiCall, fetchUsers, handleError]);

  const deleteUser = useCallback(async (userId: string) => {
    if (!confirm('Tem certeza que deseja deletar este usuário?')) return;

    try {
      await apiCall(`/admin/users/${userId}`, { method: 'DELETE' });
      await fetchUsers();
    } catch (err) {
      handleError(err, 'Erro ao deletar usuário');
    }
  }, [apiCall, fetchUsers, handleError]);

  const clearUsers = useCallback(async () => {
    if (!confirm('Tem certeza que deseja remover todos os usuários (exceto admins)?')) return;

    try {
      await apiCall('/admin/users', { method: 'DELETE' });
      await fetchUsers();
    } catch (err) {
      handleError(err, 'Erro ao limpar usuários');
    }
  }, [apiCall, fetchUsers, handleError]);

  const handleRefresh = useCallback(() => {
    window.location.reload();
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const handleViewOrderDetails = useCallback((order: Order) => {
    setSelectedOrder(order);
  }, []);

  const handleCloseOrderDetails = useCallback(() => {
    setSelectedOrder(null);
  }, []);

  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetchStats();
    } else if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab, fetchStats, fetchUsers, fetchOrders]);

  const sidebarItems = [
    {
      title: "Dashboard",
      icon: BarChart3,
      id: 'dashboard' as ExtendedTabType,
    },
    {
      title: "Usuários",
      icon: Users,
      id: 'users' as ExtendedTabType,
    },
    {
      title: "Pedidos",
      icon: ShoppingCart,
      id: 'orders' as ExtendedTabType,
    },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        {/* Sidebar */}
        <Sidebar className="w-64">
          <SidebarContent>
            <div className="p-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-primary" />
                <span className="font-semibold text-lg">Admin Panel</span>
              </div>
            </div>

            <SidebarGroup>
              <SidebarGroupLabel>Menu Principal</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => setActiveTab(item.id)}
                        isActive={activeTab === item.id}
                        className="w-full"
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {onBack && (
              <div className="p-4 mt-auto">
                <Button
                  variant="outline"
                  onClick={onBack}
                  className="w-full"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
              </div>
            )}
          </SidebarContent>
        </Sidebar>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center px-4 lg:px-6">
              <div className="flex items-center space-x-4">
                <SidebarTrigger />
                <div className="flex items-center space-x-2">
                  <h1 className="text-lg font-semibold">
                    {activeTab === 'dashboard' && 'Dashboard'}
                    {activeTab === 'users' && 'Gerenciar Usuários'}
                    {activeTab === 'orders' && 'Gerenciar Pedidos'}
                  </h1>
                </div>
              </div>

              <div className="ml-auto">
                <Button variant="outline" size="sm" onClick={handleRefresh}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Atualizar
                </Button>
              </div>
            </div>
          </header>

          {/* Error Display */}
          {error && (
            <div className="p-4">
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="flex items-center justify-between">
                  {error}
                  <Button variant="ghost" size="sm" onClick={clearError}>
                    ×
                  </Button>
                </AlertDescription>
              </Alert>
            </div>
          )}

          {/* Content */}
          <main className="flex-1 p-4 lg:p-6">
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {loading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : stats ? (
                  <DashboardStats stats={stats} />
                ) : (
                  <Card>
                    <CardContent className="flex items-center justify-center h-64">
                      <div className="text-center">
                        <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Não foi possível carregar as estatísticas</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'users' && (
              <ModernUsersTable
                users={users}
                onPromote={promoteUser}
                onDemote={demoteUser}
                onDelete={deleteUser}
                onClearAll={clearUsers}
                loading={loading}
              />
            )}

            {activeTab === 'orders' && (
              <OrdersTable
                orders={orders}
                onUpdateStatus={updateOrderStatus}
                onViewDetails={handleViewOrderDetails}
                loading={loading}
              />
            )}
          </main>
        </div>

        {/* Modal de detalhes do pedido */}
        <OrderDetailsModal 
          order={selectedOrder} 
          onClose={handleCloseOrderDetails} 
        />
      </div>
    </SidebarProvider>
  );
};