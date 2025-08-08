import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Shirt, Sparkles, ShirtIcon as TShirt, BeanIcon as Jeans, PocketIcon as Jacket } from "lucide-react"

interface Category {
  id: number
  name: string
  image: string
  icon: React.ElementType
  link: string
}

const categories: Category[] = [
  {
    id: 1,
    name: "Vestidos",
    image: "/placeholder.svg?height=300&width=400",
    icon: Shirt, // Usando Shirt como um ícone genérico para vestuário
    link: "/products?category=dresses",
  },
  {
    id: 2,
    name: "Blusas & Camisas",
    image: "/placeholder.svg?height=300&width=400",
    icon: TShirt,
    link: "/products?category=tops",
  },
  {
    id: 3,
    name: "Calças & Saias",
    image: "/placeholder.svg?height=300&width=400",
    icon: Jeans,
    link: "/products?category=bottoms",
  },
  {
    id: 4,
    name: "Casacos & Jaquetas",
    image: "/placeholder.svg?height=300&width=400",
    icon: Jacket,
    link: "/products?category=outerwear",
  },
]

export const FeaturedCategories: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {categories.map((category) => (
        <Card
          key={category.id}
          className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-none"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-white to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <img
            src={category.image || "/placeholder.svg"}
            alt={category.name}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <CardContent className="relative p-6 text-center">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
              <category.icon
                size={28}
                className="text-indigo-600 group-hover:text-purple-600 transition-colors duration-300"
              />
            </div>
            <h3 className="text-xl font-bold mt-4 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:from-indigo-700 group-hover:to-purple-700 transition-all duration-300">
              {category.name}
            </h3>
            <p className="text-sm text-gray-600 mb-4">Descubra nossa seleção de {category.name.toLowerCase()}.</p>
            <button className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
              Ver Tudo
              <Sparkles size={16} className="ml-2" />
            </button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
