"use client"

import type React from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react" // Changed icon to Eye for "View Details"

interface Product {
  id: number
  name: string
  // Removed price property as per request
  image: string
  description: string // Added a short description for marketing
}

const products: Product[] = [
  {
    id: 1,
    name: "Vestido de Seda Elegante",
    image: "/placeholder.svg?height=400&width=300",
    description: "A peça perfeita para ocasiões especiais, com caimento impecável.",
  },
  {
    id: 2,
    name: "Blusa de Linho Premium",
    image: "/placeholder.svg?height=400&width=300",
    description: "Leveza e sofisticação para o seu dia a dia.",
  },
  {
    id: 3,
    name: "Calça Alfaiataria Slim Fit",
    image: "/placeholder.svg?height=400&width=300",
    description: "Corte moderno e tecido de alta qualidade para um visual impecável.",
  },
  {
    id: 4,
    name: "Jaqueta Bomber Estilosa",
    image: "/placeholder.svg?height=400&width=300",
    description: "Adicione um toque de atitude ao seu look.",
  },
]

export const FeaturedProducts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((product) => (
        <Card
          key={product.id}
          className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-none"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-white to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <CardContent className="relative p-6 text-center">
            <h3 className="text-lg font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:from-indigo-700 group-hover:to-purple-700 transition-all duration-300">
              {product.name}
            </h3>
            <p className="text-sm text-gray-600 mb-4">{product.description}</p>
          </CardContent>
          <CardFooter className="relative flex justify-center pb-6">
            <Button
              className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
              onClick={() => console.log(`Ver detalhes de ${product.name}`)}
            >
              <Eye size={16} className="mr-2" />
              Ver Detalhes
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
