import { HeroCarousel } from "@/components/pages/Home/hero-carousel"
import { ProductSpotlight } from "@/components/pages/Home/product-spotlight" // Importar o novo componente
import { FeaturedProducts } from "@/components/pages/Home/featured-products"
import { Footer } from "@/components/pages/Home/footer"
import type { HomeProps } from "@/types"

export function Home({ onNavigateToProducts }: HomeProps) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <main className="flex-1">
        <HeroCarousel />
        <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Destaque da Semana
            </h2>
            <p className="text-lg md:text-xl text-gray-700 text-center max-w-3xl mx-auto mb-16">
              Aproveite nossa oferta especial em uma peça exclusiva, selecionada para você brilhar.
            </p>
            <ProductSpotlight
              image="/placeholder.svg?height=800&width=600"
              alt="Vestido de Gala Elegante"
              title="Elegância Incomparável: Vestido de Gala"
              description="Deslumbre-se com a sofisticação e o caimento perfeito deste vestido de gala. Uma peça única, ideal para eventos especiais, que combina luxo e conforto em cada detalhe."
              discount="40% OFF"
              buttonText="Comprar Agora"
              buttonLink="/products/vestido-gala-elegante"
            />
          </div>
        </section>
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
              Novidades e Destaques
            </h2>
            <p className="text-lg md:text-xl text-gray-700 text-center max-w-3xl mx-auto mb-16">
              Fique por dentro das últimas tendências e das peças de vestuário mais cobiçadas. Qualidade e design que
              encantam.
            </p>
            <FeaturedProducts />
          </div>
        </section>
        <section className="py-16 md:py-24 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-700">
              Descubra o Luxo. Viva a Elegância.
            </h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
              Na Lola Luxo, cada peça de vestuário é cuidadosamente selecionada para oferecer a você uma experiência de
              compra inigualável. Qualidade, design e exclusividade em um só lugar.
            </p>
            <button
            onClick={onNavigateToProducts} 
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl px-10 py-4 font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-lg">
              Explore a Coleção Completa
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
