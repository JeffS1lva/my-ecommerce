"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Slide {
  id: number
  image: string
  alt: string
  title: string
  description: string
  buttonText: string
  buttonLink: string
}

const slides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Coleção de Verão 2025",
    title: "Coleção de Verão 2025",
    description: "Descubra as últimas tendências e peças exclusivas para a estação mais quente do ano.",
    buttonText: "Ver Coleção",
    buttonLink: "/products?collection=summer",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Alfaiataria Premium",
    title: "Elegância em Alfaiataria",
    description: "Peças sob medida que combinam sofisticação e conforto para o seu dia a dia.",
    buttonText: "Comprar Alfaiataria",
    buttonLink: "/products?category=tailoring",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1665815844395-06f64f44b5e3?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Moda Casual Chic",
    title: "Estilo para Cada Momento",
    description: "Roupas versáteis e modernas para você se sentir bem em qualquer ocasião.",
    buttonText: "Explorar Casual",
    buttonLink: "/products?category=casual",
  },
]

export const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Auto-play every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative w-full overflow-hidden rounded-b-3xl shadow-xl">
      <div
        ref={carouselRef}
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0 relative h-[350px] md:h-[450px] lg:h-[500px]">
            <img src={slide.image || "/placeholder.svg"} alt={slide.alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 flex items-center justify-center p-4">
              <div className="text-center text-white max-w-3xl space-y-3">
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-lg">{slide.title}</h2>
                <p className="text-base md:text-lg lg:text-xl opacity-90 drop-shadow-md">{slide.description}</p>
                <button
                  className="mt-4 px-6 py-2.5 md:px-8 md:py-3 text-base md:text-lg font-semibold rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-white border-none cursor-pointer"
                  onClick={() => console.log(`Navigate to ${slide.buttonLink}`)}
                >
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white hover:text-gray-900 rounded-full p-2 transition-all duration-300 backdrop-blur-sm border-none cursor-pointer w-12 h-12 flex items-center justify-center"
        onClick={goToPrevSlide}
      >
        <ChevronLeft size={24} />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white hover:text-gray-900 rounded-full p-2 transition-all duration-300 backdrop-blur-sm border-none cursor-pointer w-12 h-12 flex items-center justify-center"
        onClick={goToNextSlide}
      >
        <ChevronRight size={24} />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`h-3 w-3 rounded-full transition-all duration-300 border-none cursor-pointer ${
              currentSlide === index ? "bg-white scale-125 shadow-md" : "bg-white/50 hover:bg-white/80"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}