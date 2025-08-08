"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Minus, Plus, ShoppingCart, Zap } from "lucide-react"
import { toast } from "sonner"
import type { Product, ProductOverviewProps } from "@/types"
import { COLORS, SIZES } from "@/data/product"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const ProductOverview: React.FC<ProductOverviewProps> = ({ onAddToCart }) => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState<(Product & { sizes: string[]; colors: string[] }) | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState<string>("")

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/products/${productId}`)
        const data = await res.json()
        if (data.success && data.product) {
          const p = data.product
          setProduct({
            id: p.id,
            name: p.name || p.title || "",
            description: p.description,
            price: p.price,
            category: p.category,
            image: p.image || p.imageUrl || "",
            stockQuantity: p.stockQuantity ?? p.stock ?? 0,
            rating: p.rating ?? 0,
            sizes: p.sizes || [],      // assume que backend retorna array de strings
            colors: p.colors || [],    // assume que backend retorna array de strings
          })

          // Inicializa selectedSize e selectedColor com a primeira opção disponível para melhor UX
          if (p.sizes && p.sizes.length > 0) setSelectedSize(p.sizes[0])
          if (p.colors && p.colors.length > 0) setSelectedColor(p.colors[0])
        } else {
          toast.error("Produto não encontrado.")
        }
      } catch (error) {
        console.error("Erro ao carregar produto:", error)
        toast.error("Erro ao carregar produto.")
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [productId])

  const handleGoBack = () => {
    navigate(-1)
  }

  const validateSelection = () => {
    if (!selectedSize) {

      toast.error("Por favor, selecione um tamanho.")
      return false
    }
    if (!selectedColor) {
      toast.error("Por favor, selecione uma cor.")
      return false
    }
    return true
  }

  const handleAddToCart = () => {
    if (!validateSelection()) return

    for (let i = 0; i < quantity; i++) {
      onAddToCart({ ...product!, selectedSize, selectedColor })
    }

    const selectedColorLabel = COLORS.find((c) => c.value === selectedColor)?.label
    toast.success(
      `${quantity} ${quantity === 1 ? "produto adicionado" : "produtos adicionados"} ao carrinho! ${selectedSize.toUpperCase()} - ${selectedColorLabel}`,
    )
  }

  const handleBuyNow = () => {
    if (!validateSelection()) return

    for (let i = 0; i < quantity; i++) {
      onAddToCart({ ...product!, selectedSize, selectedColor })
    }

    const selectedColorLabel = COLORS.find((c) => c.value === selectedColor)?.label
    toast.success(`Redirecionando para o checkout... ${selectedSize.toUpperCase()} - ${selectedColorLabel}`)

  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-foreground" />
          <p className="text-sm text-muted-foreground">Carregando...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center space-y-4">
        <div className="text-center">
          <h2 className="text-lg font-semibold">Produto não encontrado</h2>
          <p className="text-sm text-muted-foreground">O produto que você procura não existe.</p>
        </div>
        <Button onClick={handleGoBack} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>
      </div>
    )
  }

  // Filtra tamanhos e cores para exibir somente as disponíveis no produto
  const availableSizes = SIZES.filter((size) => product.sizes.includes(size.value))
  const availableColors = COLORS.filter((color) => product.colors.includes(color.value))

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button
        onClick={handleGoBack}
        variant="ghost"
        size="sm"
        className="mb-8 h-8 px-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Voltar
      </Button>

      {/* Product Layout */}
      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        {/* Product Image */}
        <div className="aspect-square overflow-hidden rounded-lg border bg-muted/50">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="h-full w-full object-cover transition-transform hover:scale-105"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col space-y-6">
          {/* Header */}
          <div className="space-y-3">
            <Badge variant="secondary" className="w-fit text-xs">
              {product.category}
            </Badge>

            <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">{product.name}</h1>
          </div>

          {/* Price */}
          <div className="space-y-1">
            <div className="text-3xl font-bold">R$ {product.price.toFixed(2)}</div>
            <p className="text-sm text-muted-foreground">ou 12x de R$ {(product.price / 12).toFixed(2)} sem juros</p>
          </div>

          <Separator />

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-medium">Descrição</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
          </div>

          <Separator />

          {/* Color Selection */}
          <div className="space-y-3">
            <h3 className="font-medium">Cor</h3>
            <div className="flex flex-wrap gap-2">
              {availableColors.length > 0 ? (
                availableColors.map((color) => (
                  <button
                    key={color.value}
                    className={`relative h-10 w-10 rounded-full border-2 transition-all ${
                      selectedColor === color.value
                        ? "border-foreground scale-110"
                        : "border-muted-foreground/30 hover:border-muted-foreground/60"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => setSelectedColor(color.value)}
                    title={color.label}
                  >
                    {selectedColor === color.value && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            color.hex === "#FFFFFF" ? "bg-black" : "bg-white"
                          }`}
                        />
                      </div>
                    )}
                  </button>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Nenhuma cor disponível.</p>
              )}
            </div>
            {selectedColor && (
              <p className="text-xs text-muted-foreground">
                Cor selecionada:{" "}
                <span className="font-medium">{availableColors.find((c) => c.value === selectedColor)?.label}</span>
              </p>
            )}
          </div>

          <Separator />

          {/* Size Selection */}
          <div className="space-y-3">
            <h3 className="font-medium">Tamanho</h3>
            <div className="flex flex-wrap gap-2">
              {availableSizes.length > 0 ? (
                availableSizes.map((size) => (
                  <Button
                    key={size.value}
                    variant={selectedSize === size.value ? "default" : "outline"}
                    size="sm"
                    className={`h-10 w-12 ${
                      selectedSize === size.value
                        ? "bg-foreground text-background hover:bg-foreground/90"
                        : "bg-transparent hover:bg-muted"
                    }`}
                    onClick={() => setSelectedSize(size.value)}
                  >
                    {size.label}
                  </Button>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Nenhum tamanho disponível.</p>
              )}
            </div>
            {selectedSize && (
              <p className="text-xs text-muted-foreground">
                Tamanho selecionado: <span className="font-medium">{selectedSize.toUpperCase()}</span>
              </p>
            )}
          </div>

          <Separator />

          {/* Quantity */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Quantidade</span>
            <div className="flex items-center">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 bg-transparent"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <div className="flex h-8 w-12 items-center justify-center text-sm">{quantity}</div>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 bg-transparent"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              className="w-full bg-foreground text-background hover:bg-foreground/90"
              size="lg"
              onClick={handleBuyNow}
              disabled={product.stockQuantity === 0}
            >
              <Zap className="mr-2 h-4 w-4" />
              {product.stockQuantity === 0 ? "Fora de Estoque" : "Comprar Agora"}
            </Button>

            <Button
              variant="outline"
              className="w-full bg-transparent hover:bg-muted"
              size="lg"
              onClick={handleAddToCart}
              disabled={product.stockQuantity === 0}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Adicionar ao Carrinho
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
