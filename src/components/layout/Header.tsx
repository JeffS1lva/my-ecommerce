"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import {
  ShoppingCart,
  Search,
  Sparkles,
  LogOut,
  Settings,
  Key,
  Package,
  UserCircle,
  Crown,
  Star,
  Shield,
} from "lucide-react"

interface HeaderUser {
  id: string
  name: string
  email: string
  role: "admin" | "user" // Adicionado role
  createdAt: string
}

interface HeaderProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  currentView: string
  setCurrentView: (view: "inicio" | "products" | "cart" | "admin") => void // Adicionado 'admin'
  onShowLogin: () => void
  onShowRegister: () => void
  totalItems: number
  user: HeaderUser | null
  onLogout: () => void
  onEditProfile?: () => void
  onChangePassword?: () => void
  onViewOrders?: () => void
}

export const Header: React.FC<HeaderProps> = ({
  searchTerm,
  setSearchTerm,
  currentView,
  setCurrentView,
  onShowLogin,
  onShowRegister,
  totalItems,
  user,
  onLogout,
  onEditProfile,
  onChangePassword,
  onViewOrders,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0) // Novo estado para o progresso da rolagem
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Fechar dropdown quando clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isDropdownOpen])

  // Lógica para calcular o progresso da rolagem
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = document.documentElement.scrollTop
      if (totalHeight > 0) {
        setScrollProgress((scrolled / totalHeight) * 100)
      } else {
        setScrollProgress(0)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Simular dados do usuário para tornar mais realístico
  const getUserStatus = () => {
    if (user) {
      // Se for admin, sempre mostrar como VIP
      if (user.role === "admin") return { level: "Admin", color: "from-red-500 to-rose-600", icon: Shield }
      const accountAge = new Date().getTime() - new Date(user.createdAt).getTime()
      const daysOld = Math.floor(accountAge / (1000 * 60 * 60 * 24))
      if (daysOld > 365) return { level: "VIP", color: "from-amber-400 to-yellow-500", icon: Crown }
      if (daysOld > 90) return { level: "Premium", color: "from-purple-400 to-pink-500", icon: Star }
      return { level: "Membro", color: "from-blue-400 to-cyan-500", icon: UserCircle }
    }
    return { level: "Novo", color: "from-gray-400 to-gray-500", icon: UserCircle }
  }
  const userStatus = getUserStatus()

  // Gerar iniciais do nome ou email para o avatar
  const getAvatarInitials = () => {
    if (user?.name) {
      return user.name
        .trim()
        .split(" ")
        .map((word) => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    }
    if (user?.email) {
      return user.email.trim().substring(0, 2).toUpperCase()
    }
    return "U"
  }

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100 sticky top-0 z-50">
      {/* Gradiente de fundo sutil */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/30 via-white to-purple-50/30"></div>
      <div className="container mx-auto px-4 py-4 relative">
        <div className="flex items-center justify-between">
          {/* Logo e Navegação */}
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="p-2 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl shadow-sm group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                <Sparkles
                  className="text-indigo-600 group-hover:text-purple-600 transition-colors duration-300"
                  size={20}
                />
              </div>
              <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:from-indigo-700 hover:to-purple-700 transition-all duration-300">
                Lola Luxo
              </h1>
            </div>
            <nav className="hidden md:flex space-x-2">
              <button
                onClick={() => setCurrentView("inicio")}
                className={`px-6 py-2.5 text-gray-600 hover:text-gray-900 transition-all duration-300 rounded-xl font-medium ${
                  currentView === "inicio"
                    ? "bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 shadow-sm transform scale-105"
                    : "hover:bg-gray-50 hover:scale-105 hover:shadow-sm"
                }`}
              >
                Inicio
              </button>
              <button
                onClick={() => setCurrentView("products")}
                className={`px-6 py-2.5 text-gray-600 hover:text-gray-900 transition-all duration-300 rounded-xl font-medium ${
                  currentView === "products"
                    ? "bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 shadow-sm transform scale-105"
                    : "hover:bg-gray-50 hover:scale-105 hover:shadow-sm"
                }`}
              >
                Produtos
              </button>
              
              <button className="px-6 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-300 rounded-xl font-medium hover:scale-105 hover:shadow-sm">
                Sobre
              </button>
              <button className="px-6 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-300 rounded-xl font-medium hover:scale-105 hover:shadow-sm">
                Contato
              </button>
            </nav>
          </div>
          {/* Área direita - Busca e Ações */}
          <div className="flex items-center space-x-4">
            {/* Campo de busca - ocultar na view admin */}
            {currentView !== "admin" && (
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-3 w-72 rounded-2xl bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-500 focus:bg-white focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 focus:w-80 hover:shadow-sm focus:outline-none"
                />
                <Search
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-indigo-500 group-focus-within:text-indigo-500 transition-colors duration-300"
                  size={20}
                />
                {/* Efeito de brilho no hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-100/0 via-indigo-50/50 to-purple-100/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            )}
            {/* Carrinho - ocultar na view admin */}
            {currentView !== "admin" && (
              <button
                onClick={() => setCurrentView("cart")}
                className="relative text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl h-12 w-12 flex items-center justify-center transition-all duration-300 hover:scale-110 group shadow-sm hover:shadow-lg"
              >
                <ShoppingCart size={24} className="group-hover:animate-pulse" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-bold flex items-center justify-center animate-pulse shadow-lg border-2 border-white">
                    {totalItems}
                  </span>
                )}
              </button>
            )}
            {/* User Authentication Section */}
            {user ? (
              // User is logged in - show avatar dropdown
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`relative w-12 h-12 bg-gradient-to-r ${userStatus.color} rounded-full flex items-center justify-center text-white font-bold text-sm hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl border-3 border-white overflow-hidden group`}
                >
                  {getAvatarInitials()}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${userStatus.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-full blur-sm scale-110`}
                  ></div>
                </button>
                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-80 bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-200/50 py-2 z-50 transform transition-all duration-300 scale-100 opacity-100 overflow-hidden">
                    {/* Background decorations */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-white to-purple-50/30"></div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-100/30 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-100/30 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
                    <div className="relative">
                      {/* User Info Section */}
                      <div className="px-6 py-5 border-b border-gray-100/70">
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <div
                              className={`w-14 h-14 bg-gradient-to-r ${userStatus.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg ring-4 ring-white`}
                            >
                              {getAvatarInitials()}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <p className="text-lg font-bold text-gray-900 truncate">{user.name}</p>
                              <div className={`px-2 py-1 bg-gradient-to-r ${userStatus.color} rounded-full`}>
                                <span className="text-white text-xs font-bold">{userStatus.level}</span>
                              </div>
                            </div>
                            <p className="text-sm text-gray-500 truncate">{user.email}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              Membro desde {new Date(user.createdAt).toLocaleDateString("pt-BR")}
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* Menu Items */}
                      <div className="py-2">
                        {/* Botão Admin Dashboard - apenas para admins */}
                        {user.role === "admin" && (
                          <button
                            onClick={() => {
                              setCurrentView("admin")
                              setIsDropdownOpen(false)
                            }}
                            className="w-full flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-rose-50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-sm mx-2 rounded-2xl"
                          >
                            <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-rose-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                              <Shield
                                size={20}
                                className="text-red-600 group-hover:text-rose-600 transition-colors duration-300"
                              />
                            </div>
                            <div className="flex-1 text-left">
                              <p className="font-semibold text-gray-900">Painel Admin</p>
                              <p className="text-xs text-gray-500">Gerenciar sistema e usuários</p>
                            </div>
                          </button>
                        )}
                        <button
                          onClick={() => {
                            onEditProfile?.()
                            setIsDropdownOpen(false)
                          }}
                          className="w-full flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-sm mx-2 rounded-2xl"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                            <UserCircle
                              size={20}
                              className="text-indigo-600 group-hover:text-purple-600 transition-colors duration-300"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-semibold text-gray-900">Editar Perfil</p>
                            <p className="text-xs text-gray-500">Atualize suas informações pessoais</p>
                          </div>
                        </button>
                        <button
                          onClick={() => {
                            onChangePassword?.()
                            setIsDropdownOpen(false)
                          }}
                          className="w-full flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-amber-50 hover:to-orange-50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-sm mx-2 rounded-2xl"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                            <Key
                              size={20}
                              className="text-amber-600 group-hover:text-orange-600 transition-colors duration-300"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-semibold text-gray-900">Alterar Senha</p>
                            <p className="text-xs text-gray-500">Mantenha sua conta segura</p>
                          </div>
                        </button>
                        <button
                          onClick={() => {
                            onViewOrders?.()
                            setIsDropdownOpen(false)
                          }}
                          className="w-full flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-sm mx-2 rounded-2xl"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                            <Package
                              size={20}
                              className="text-emerald-600 group-hover:text-green-600 transition-colors duration-300"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-semibold text-gray-900">Meus Pedidos</p>
                            <p className="text-xs text-gray-500">Acompanhe seus pedidos e histórico</p>
                          </div>
                        </button>
                        <button
                          onClick={() => {
                            // Placeholder para configurações gerais
                            setIsDropdownOpen(false)
                          }}
                          className="w-full flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-slate-50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-sm mx-2 rounded-2xl"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-slate-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                            <Settings
                              size={20}
                              className="text-gray-600 group-hover:text-slate-600 transition-colors duration-300"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-semibold text-gray-900">Configurações</p>
                            <p className="text-xs text-gray-500">Preferências e notificações</p>
                          </div>
                        </button>
                      </div>
                      {/* Logout Section */}
                      <div className="border-t border-gray-100/70 pt-2 pb-2">
                        <button
                          onClick={() => {
                            onLogout()
                            setIsDropdownOpen(false)
                          }}
                          className="w-full flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-sm mx-2 rounded-2xl"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-pink-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                            <LogOut
                              size={20}
                              className="text-red-600 group-hover:text-pink-600 transition-colors duration-300"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-semibold text-gray-900 group-hover:text-red-700">Sair da Conta</p>
                            <p className="text-xs text-gray-500">Fazer logout do sistema</p>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // User is not logged in - show login/register buttons
              <>
                <button
                  onClick={onShowLogin}
                  className="text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl px-6 py-2.5 transition-all duration-300 hover:scale-105 group shadow-sm hover:shadow-md flex items-center font-medium"
                >
                  <UserCircle size={20} className="mr-2 group-hover:animate-pulse" />
                  <span className="hidden sm:block">Entrar</span>
                </button>
                <button
                  onClick={onShowRegister}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl px-8 py-2.5 font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-lg"
                >
                  Cadastrar
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Linha de progresso da rolagem na parte inferior */}
      <div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-75 ease-out"
        style={{ width: `${scrollProgress}%` }}
      ></div>
    </header>
  )
}
