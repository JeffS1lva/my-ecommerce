"use client"

import type React from "react"
import { Plus, Minus, Trash2 } from "lucide-react"
import type { CartItem as CartItemType } from "@/types/index"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { COLORS, SIZES } from "@/data/product" // Importe COLORS e SIZES

interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (productId: string, quantity: number) => void
  onRemove: (productId: string) => void
  user?: User | null
}

export const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
  const selectedColorLabel = COLORS.find((c) => c.value === item.selectedColor)?.label || item.selectedColor
  const selectedColorHex = COLORS.find((c) => c.value === item.selectedColor)?.hex || item.selectedColor
  const selectedSizeLabel = SIZES.find((s) => s.value === item.selectedSize)?.label || item.selectedSize?.toUpperCase()

  return (
    <Card className="group p-6 border-0 bg-white shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl backdrop-blur-sm">
      <div className="flex items-center gap-6">
        {/* Imagem do produto com overlay moderno */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100">
          <img
            src={item.image || "/placeholder.svg"}
            alt={item.name}
            className="w-24 h-24 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        {/* Detalhes do produto */}
        <div className="flex-1 space-y-2">
          <h3 className="font-bold text-xl text-gray-900 group-hover:text-emerald-600 transition-colors">
            {item.name}
          </h3>
          {item.selectedSize && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Tamanho:</span>
              <span className="font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full text-sm">
                {selectedSizeLabel}
              </span>
            </div>
          )}
          {item.selectedColor && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Cor:</span>
              <span className="font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <span className="h-4 w-4 rounded-full border" style={{ backgroundColor: selectedColorHex }} />
                {selectedColorLabel}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Preço unitário:</span>
            <span className="font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full text-sm">
              R$ {item.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
        {/* Controles de quantidade modernos */}
        <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="h-10 w-10 rounded-full bg-white shadow-sm hover:shadow-md hover:bg-red-50 hover:text-red-600 transition-all duration-200"
            disabled={item.quantity <= 1}
          >
            <Minus size={18} />
          </Button>
          <div className="w-16 text-center">
            <span className="font-bold text-lg text-gray-900 bg-white px-3 py-2 rounded-xl shadow-sm">
              {item.quantity}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="h-10 w-10 rounded-full bg-white shadow-sm hover:shadow-md hover:bg-emerald-50 hover:text-emerald-600 transition-all duration-200"
          >
            <Plus size={18} />
          </Button>
        </div>
        {/* Valor total e ações */}
        <div className="text-right space-y-3 min-w-[120px]">
          {/* Subtotal display */}
          <div className="text-right mb-2">
            <div className="text-xs text-gray-500">Subtotal</div>
            <div className="font-bold text-lg text-emerald-600">
              R$ {(item.price * item.quantity).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={() => onRemove(item.id)}
            className="w-full text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200 group/remove"
          >
            <Trash2 size={16} className="mr-2 group-hover/remove:scale-110 transition-transform" />
            Remover
          </Button>
        </div>
      </div>
    </Card>
  )
}
