"use client"

import type React from "react"
import { Trash2, UserPlus, UserMinus, Users, MoreHorizontal, Crown, Mail, Calendar, Shield } from "lucide-react"
import type { User } from "@/types/index" // Assuming this type exists
import { formatDate, PROTECTED_ADMIN_ID } from "@/utils/utils" // Assuming these utilities exist
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Skeleton } from "@/components/ui/skeleton"

interface ModernUsersTableProps {
  users: User[]
  onPromote: (id: string) => void
  onDemote: (id: string) => void
  onDelete: (id: string) => void
  onClearAll: () => void
  loading: boolean
}

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

const getRoleColor = (role: string, isProtected: boolean) => {
  if (isProtected) return "bg-gradient-to-r from-yellow-400 to-orange-500 text-white"
  if (role === "admin") return "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
  return "bg-gradient-to-r from-gray-400 to-gray-500 text-white"
}

const getRoleIcon = (role: string, isProtected: boolean) => {
  if (isProtected) return <Crown className="w-3 h-3" />
  if (role === "admin") return <Shield className="w-3 h-3" />
  return <Users className="w-3 h-3" />
}

// Componente de esqueleto para o estado de carregamento
const UserTableSkeleton: React.FC = () => (
  <Card className="border-0 shadow-lg overflow-hidden">
    <CardContent className="p-0">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Usuário</TableHead>
            <TableHead className="font-semibold">Função</TableHead>
            <TableHead className="font-semibold">Data de Cadastro</TableHead>
            <TableHead className="text-right font-semibold">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 5 }).map((_, i) => (
            <TableRow key={i}>
              <TableCell className="py-4">
                <div className="flex items-center space-x-3">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <Skeleton className="h-7 w-28 rounded-full" />
              </TableCell>
              <TableCell className="py-4">
                <Skeleton className="h-5 w-36" />
              </TableCell>
              <TableCell className="text-right py-4">
                <Skeleton className="h-8 w-8 rounded-md ml-auto" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </CardContent>
  </Card>
)

export const ModernUsersTable: React.FC<ModernUsersTableProps> = ({
  users,
  onPromote,
  onDemote,
  onDelete,
  onClearAll,
  loading,
}) => {
  if (loading) {
    return <UserTableSkeleton />
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 dark:opacity-10">
          <img
            src="https://images.unsplash.com/photo-1753215120443-e1974873f346?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3MHx8fGVufDB8fHx8fA%3D%3D"
            alt="Background pattern"
            className="w-full h-full object-cover"
          />
        </div>
        <CardHeader className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">Gerenciar Usuários</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {users.length === 0
                    ? "Nenhum usuário"
                    : `${users.length} usuário${users.length !== 1 ? "s" : ""} registrado${users.length !== 1 ? "s" : ""}`}
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              onClick={onClearAll}
              disabled={loading || users.length === 0}
              className="shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Limpar Usuários
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Table Card */}
      <Card className="border-0 shadow-lg overflow-hidden">
        <CardContent className="p-0">
          {users.length === 0 ? (
            <div className="text-center py-16 bg-background">
              <div className="p-4 bg-muted/50 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Users className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Nenhum usuário encontrado</h3>
              <p className="text-muted-foreground">Os usuários aparecerão aqui quando forem registrados.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 border-b border-border/50">
                    <TableHead className="font-semibold text-foreground py-3 px-4">Usuário</TableHead>
                    <TableHead className="font-semibold text-foreground py-3 px-4">Função</TableHead>
                    <TableHead className="font-semibold text-foreground py-3 px-4">Data de Cadastro</TableHead>
                    <TableHead className="text-right font-semibold text-foreground py-3 px-4">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user, _index) => {
                    const isProtectedAdmin = user.id === PROTECTED_ADMIN_ID
                    return (
                      <TableRow
                        key={user.id}
                        className="hover:bg-muted/50 transition-colors duration-200 group border-b border-border/30 last:border-b-0"
                      >
                        <TableCell className="py-4 px-4">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-12 w-12 shadow-md">
                              <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-600 text-white font-semibold text-lg">
                                {getInitials(user.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <div className="font-semibold text-foreground text-base">{user.name}</div>
                                {isProtectedAdmin && (
                                  <TooltipProvider>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Crown className="w-4 h-4 text-yellow-500" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>Administrador Protegido</p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </TooltipProvider>
                                )}
                              </div>
                              <div className="flex items-center space-x-1 text-sm text-muted-foreground mt-1">
                                <Mail className="w-3 h-3" />
                                <span>{user.email}</span>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-4">
                          <Badge
                            className={`${getRoleColor(user.role, isProtectedAdmin)} shadow-sm border-0 font-medium px-3 py-1.5`}
                          >
                            <span className="flex items-center space-x-1">
                              {getRoleIcon(user.role, isProtectedAdmin)}
                              <span>
                                {isProtectedAdmin ? "Super Admin" : user.role === "admin" ? "Administrador" : "Usuário"}
                              </span>
                            </span>
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 px-4">
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(user.createdAt)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right py-4 px-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-muted"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Abrir menu de ações</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              {user.role === "user" ? (
                                <DropdownMenuItem
                                  onClick={() => onPromote(user.id)}
                                  disabled={loading}
                                  className="text-green-600 focus:text-green-600 cursor-pointer"
                                >
                                  <UserPlus className="mr-2 h-4 w-4" />
                                  Promover para Admin
                                </DropdownMenuItem>
                              ) : !isProtectedAdmin ? (
                                <DropdownMenuItem
                                  onClick={() => onDemote(user.id)}
                                  disabled={loading}
                                  className="text-yellow-600 focus:text-yellow-600 cursor-pointer"
                                >
                                  <UserMinus className="mr-2 h-4 w-4" />
                                  Rebaixar para Usuário
                                </DropdownMenuItem>
                              ) : null}
                              {!isProtectedAdmin && (
                                <>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={() => onDelete(user.id)}
                                    disabled={loading}
                                    className="text-destructive focus:text-destructive cursor-pointer"
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Deletar Usuário
                                  </DropdownMenuItem>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
