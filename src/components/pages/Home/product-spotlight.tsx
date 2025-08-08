"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

interface ProductSpotlightProps {
  image: string
  alt: string
  title: string
  description: string
  discount: string
  buttonText: string
  buttonLink: string
}

export const ProductSpotlight: React.FC<ProductSpotlightProps> = ({
  alt,
  title,
  description,
  discount,
  buttonText,
  buttonLink,
}) => {
  return (
    <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row items-center justify-center p-6 md:p-10 lg:p-12 border border-gray-100">
      {/* Gradiente de fundo sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-white to-purple-50/30"></div>

      {/* Imagem do Produto - Lado Esquerdo */}
      <div className="relative w-full lg:w-1/2 h-80 md:h-96 lg:h-[500px] flex-shrink-0 rounded-2xl overflow-hidden shadow-lg lg:mr-10 mb-8 lg:mb-0">
        <img
          src={"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJvdXBhc3xlbnwwfDB8MHx8fDA%3D"}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* Selo de Desconto */}
        <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-rose-600 text-white text-lg font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
          {discount}
        </div>
      </div>

      {/* Conteúdo de Marketing - Lado Direito */}
      <div className="relative z-10 w-full lg:w-1/2 text-center lg:text-left space-y-6">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 leading-tight">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">{description}</p>
        <Button
          className="mt-6 px-8 py-3 md:px-10 md:py-4 text-lg font-semibold rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          onClick={() => console.log(`Navigate to ${buttonLink}`)}
        >
          {buttonText}
          <Sparkles size={20} className="ml-3" />
        </Button>
      </div>
    </div>
  )
}
