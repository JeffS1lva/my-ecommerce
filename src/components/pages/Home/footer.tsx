import type React from "react"
import { Sparkles, Instagram, Facebook, Twitter } from "lucide-react"

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/95 backdrop-blur-md border-t border-gray-100 py-12 relative">
      {/* Gradiente de fundo sutil */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/30 via-white to-purple-50/30"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left space-y-8 md:space-y-0">
          {/* Logo e Descrição */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center space-x-3 group cursor-pointer mb-4">
              <div className="p-2 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl shadow-sm">
                <Sparkles className="text-indigo-600" size={20} />
              </div>
              <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Lola Luxo
              </h1>
            </div>
            <p className="text-gray-600 max-w-xs">
              Elegância e exclusividade em cada detalhe. Descubra o luxo que você merece.
            </p>
          </div>

          {/* Links de Navegação */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Navegação</h3>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
              Início
            </a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
              Produtos
            </a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
              Novidades
            </a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
              Sobre Nós
            </a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
              Contato
            </a>
          </div>

          {/* Redes Sociais */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Siga-nos</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors duration-300">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-300">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-600 hover:text-sky-500 transition-colors duration-300">
                <Twitter size={24} />
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Newsletter</h3>
            <p className="text-gray-600 text-sm">Receba as últimas novidades e ofertas exclusivas.</p>
            <div className="flex w-full max-w-sm">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="flex-1 px-4 py-2 rounded-l-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-2 rounded-r-xl font-semibold transition-all duration-300">
                Assinar
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Lola Luxo. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
