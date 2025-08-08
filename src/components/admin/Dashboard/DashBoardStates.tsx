import React from 'react';
import { Users, TrendingUp, Shield, Activity, Clock, CheckCircle } from 'lucide-react';
import type { Stats } from '@/types/index';
import { formatDate } from '@/utils/utils';

export const DashboardStats: React.FC<{ stats: Stats }> = ({ stats }) => (
  <div className="space-y-8">
    {/* Welcome Header */}
    <div className="text-center py-8">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
        Dashboard Administrativo
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Monitore e gerencie todos os aspectos do seu sistema em tempo real
      </p>
    </div>

    {/* Stats Grid */}
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {/* Total Users */}
      <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 h-16 w-16 rounded-full bg-white/10"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-20 w-20 rounded-full bg-white/5"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <Users className="h-6 w-6" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{stats.totalUsers}</div>
              <div className="text-blue-100 text-sm font-medium">Total</div>
            </div>
          </div>
          <div className="text-blue-100">
            <div className="font-semibold">Usuários Registrados</div>
            <div className="text-xs opacity-80">Todos os usuários do sistema</div>
          </div>
        </div>
      </div>

      {/* Admins */}
      <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 h-16 w-16 rounded-full bg-white/10"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-20 w-20 rounded-full bg-white/5"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <Shield className="h-6 w-6" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{stats.adminCount}</div>
              <div className="text-emerald-100 text-sm font-medium">Admins</div>
            </div>
          </div>
          <div className="text-emerald-100">
            <div className="font-semibold">Administradores</div>
            <div className="text-xs opacity-80">Usuários com privilégios</div>
          </div>
        </div>
      </div>

      {/* Regular Users */}
      <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 h-16 w-16 rounded-full bg-white/10"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-20 w-20 rounded-full bg-white/5"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <Users className="h-6 w-6" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{stats.userCount}</div>
              <div className="text-purple-100 text-sm font-medium">Usuários</div>
            </div>
          </div>
          <div className="text-purple-100">
            <div className="font-semibold">Usuários Comuns</div>
            <div className="text-xs opacity-80">Usuários padrão do sistema</div>
          </div>
        </div>
      </div>

      {/* Today's Registrations */}
      <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 h-16 w-16 rounded-full bg-white/10"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-20 w-20 rounded-full bg-white/5"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{stats.usersRegisteredToday}</div>
              <div className="text-orange-100 text-sm font-medium">Hoje</div>
            </div>
          </div>
          <div className="text-orange-100">
            <div className="font-semibold">Registros Hoje</div>
            <div className="text-xs opacity-80">Novos usuários hoje</div>
          </div>
        </div>
      </div>
    </div>

    {/* System Info Cards */}
    <div className="grid gap-6 lg:grid-cols-2">
      {/* System Status */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Activity className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Status do Sistema</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-lg font-semibold text-green-600">Sistema Operacional</span>
            </div>
            <CheckCircle className="h-6 w-6 text-green-500" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Uptime</span>
              <span className="text-sm font-semibold text-gray-900">99.9%</span>
            </div>
            <div className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Performance</span>
              <span className="text-sm font-semibold text-green-600">Excelente</span>
            </div>
            <div className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Segurança</span>
              <span className="text-sm font-semibold text-green-600">Ativa</span>
            </div>
          </div>
        </div>
      </div>

      {/* Last Update Info */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Informações do Sistema</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Última Atualização</label>
              <div className="mt-2 flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gray-400" />
                <span className="text-lg font-semibold text-gray-900">{formatDate(stats.lastUpdate)}</span>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{((stats.adminCount / stats.totalUsers) * 100).toFixed(1)}%</div>
                  <div className="text-xs text-blue-600 font-medium">Taxa de Admins</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{stats.usersRegisteredToday > 0 ? '+' : ''}{stats.usersRegisteredToday}</div>
                  <div className="text-xs text-green-600 font-medium">Crescimento Hoje</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);