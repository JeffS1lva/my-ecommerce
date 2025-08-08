import React, { useState } from 'react';
import type { Product, Category } from '@/types';
import { Button } from '@/components/ui/button';
import { CategoryFilter } from '@/components/product/CategoryFilter';
import { CreateProductForm } from '@/components/admin/Produtos/CreateProductForm';

interface EditProductsViewProps {
  products: Product[];
  categories: Category[];
  onGoBack: () => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onCreateProduct: (productData: any) => Promise<void>;
}

interface EditingProduct extends Product {
  sizes: any;
  colors: any;
  isEditing: boolean;
}


// Cores e tamanhos disponíveis
const AVAILABLE_COLORS = [
  { name: 'Vermelho', hex: '#EF4444' },
  { name: 'Azul', hex: '#3B82F6' },
  { name: 'Verde', hex: '#10B981' },
  { name: 'Amarelo', hex: '#FACC15' },
  { name: 'Preto', hex: '#000000' },
  { name: 'Branco', hex: '#FFFFFF' },
];

const AVAILABLE_SIZES = ['P', 'M', 'G', 'GG', 'XG'];

export const EditProductsView: React.FC<EditProductsViewProps> = ({
  products,
  categories,
  onGoBack,
  onUpdateProduct,
  onDeleteProduct,
  onCreateProduct,
}) => {
  const [editingProducts, setEditingProducts] = useState<EditingProduct[]>(
    products.map(product => ({
      ...product,
      colors: product.colors ?? [],
      sizes: product.sizes ?? [],
      isEditing: false
    }))
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredProducts = editingProducts.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEdit = (productId: string) => {
    setEditingProducts(prev =>
      prev.map(product =>
        product.id === productId
          ? { ...product, isEditing: true }
          : { ...product, isEditing: false }
      )
    );
  };

  const handleCancel = (productId: string) => {
    setEditingProducts(prev =>
      prev.map(product =>
        product.id === productId
          ? {
            ...products.find(p => p.id === productId)!,
            isEditing: false
          }
          : product
      )
    );
  };

  const handleSave = (productId: string) => {
    const productToSave = editingProducts.find(p => p.id === productId);
    if (productToSave) {
      const { isEditing, ...productData } = productToSave;
      onUpdateProduct(productData);
      setEditingProducts(prev =>
        prev.map(product =>
          product.id === productId
            ? { ...product, isEditing: false }
            : product
        )
      );
    }
  };

  const handleInputChange = (productId: string, field: keyof Product, value: any) => {
    setEditingProducts(prev =>
      prev.map(product =>
        product.id === productId
          ? { ...product, [field]: value }
          : product
      )
    );
  };

  const handleCreateProduct = async (productData: any) => {
    try {
      await onCreateProduct(productData);
      setShowCreateForm(false);
      setError(null);
    } catch (error) {
      // O erro será tratado no componente CreateProductForm
      throw error;
    }
  };

  const handleCancelCreate = () => {
    setShowCreateForm(false);
    setError(null);
  };

  const handleDelete = async (productId: string) => {
    if (!window.confirm('Tem certeza que deseja excluir este produto?')) return;

    setDeletingProductId(productId);
    setError(null);

    try {
      
      const productExists = editingProducts.find(p => p.id === productId);
      if (!productExists) {
        throw new Error('Produto não encontrado na lista local');
      }
      
      // Usa a função do App.tsx que tem toda a lógica correta
      await onDeleteProduct(productId);
      
      // Se chegou até aqui, a deleção foi bem-sucedida
      
      // Remove o produto da lista local
      setEditingProducts(prev => prev.filter(product => product.id !== productId));
      
      
      // Limpa qualquer erro anterior
      setError(null);
      
    } catch (error) {
      console.error('[EditProductsView] Erro capturado na deleção:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      
      // Se o produto não foi encontrado, talvez já tenha sido deletado
      if (errorMessage.includes('não encontrado') || errorMessage.includes('já foi deletado')) {
        // Remove da lista local para sincronizar
        setEditingProducts(prev => prev.filter(product => product.id !== productId));
        
        setError('Produto já havia sido deletado. Lista atualizada.');
        
        // Remove a mensagem de erro após alguns segundos
        setTimeout(() => setError(null), 3000);
      } else {
        setError(`Erro ao excluir produto: ${errorMessage}`);
      }
    } finally {
      setDeletingProductId(null);
    }
  };

  // Função para limpar erro
  const clearError = () => {
    setError(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Exibição de erro */}
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={clearError}
              className="text-red-700 hover:text-red-900 font-bold"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {showCreateForm ? (
        <div className="mb-8">
          <CreateProductForm
            onSubmit={handleCreateProduct}
            onCancel={handleCancelCreate}
          />
        </div>
      ) : (
        <>
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Editar Produtos</h1>
            <div className="flex gap-2">
              <Button onClick={() => setShowCreateForm(true)} className="bg-green-600 hover:bg-green-700">
                Criar Produto
              </Button>
              <Button onClick={onGoBack} variant="outline">
                Voltar
              </Button>
            </div>
          </div>

          <div className="mb-6">
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <div className="space-y-4">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {product.isEditing ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                            <input
                              type="text"
                              value={product.name}
                              onChange={(e) => handleInputChange(product.id, 'name', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Preço</label>
                            <input
                              type="number"
                              step="0.01"
                              value={product.price}
                              onChange={(e) => handleInputChange(product.id, 'price', parseFloat(e.target.value))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
                          <textarea
                            value={product.description}
                            onChange={(e) => handleInputChange(product.id, 'description', e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                            <select
                              value={product.category}
                              onChange={(e) => handleInputChange(product.id, 'category', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                            >
                              {categories.map(category => (
                                <option key={category.id} value={category.id}>
                                  {category.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Estoque</label>
                            <input
                              type="number"
                              value={product.stockQuantity}
                              onChange={(e) => handleInputChange(product.id, 'stockQuantity', parseInt(e.target.value))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">URL da Imagem</label>
                            <input
                              type="url"
                              value={product.image}
                              onChange={(e) => handleInputChange(product.id, 'image', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                        </div>

                        {/* Seletor visual de cores e tamanhos */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* CORES */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Cores disponíveis</label>
                            <div className="flex flex-wrap gap-2">
                              {AVAILABLE_COLORS.map(color => {
                                const isSelected = product.colors?.includes(color.name);
                                return (
                                  <label
                                    key={color.name}
                                    className={`flex items-center gap-2 px-3 py-1 border rounded-lg cursor-pointer ${
                                      isSelected ? 'ring-2 ring-indigo-500' : 'border-gray-300'
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={isSelected}
                                      onChange={() => {
                                        const newColors = isSelected
                                          ? product.colors.filter((c: string) => c !== color.name)
                                          : [...(product.colors || []), color.name];
                                        handleInputChange(product.id, 'colors', newColors);
                                      }}
                                      className="hidden"
                                    />
                                    <span
                                      className="w-4 h-4 rounded-full border"
                                      style={{ backgroundColor: color.hex }}
                                    />
                                    <span className="text-sm">{color.name}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>

                          {/* TAMANHOS */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Tamanhos disponíveis</label>
                            <div className="flex flex-wrap gap-2">
                              {AVAILABLE_SIZES.map(size => {
                                const isSelected = product.sizes?.includes(size);
                                return (
                                  <label
                                    key={size}
                                    className={`px-3 py-1 border rounded-lg cursor-pointer ${
                                      isSelected ? 'ring-2 ring-indigo-500' : 'border-gray-300'
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={isSelected}
                                      onChange={() => {
                                        const newSizes = isSelected
                                          ? product.sizes.filter((s: string) => s !== size)
                                          : [...(product.sizes || []), size];
                                        handleInputChange(product.id, 'sizes', newSizes);
                                      }}
                                      className="hidden"
                                    />
                                    <span className="text-sm">{size}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-4">
                          <Button onClick={() => handleSave(product.id)} size="sm">Salvar</Button>
                          <Button onClick={() => handleCancel(product.id)} variant="outline" size="sm">Cancelar</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-20 object-cover rounded-lg"
                          onError={(e) => { e.currentTarget.src = '/placeholder-image.jpg'; }}
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
                          <p className="text-gray-600 mb-2">{product.description}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>Preço: R$ {product.price.toFixed(2)}</span>
                            <span>Estoque: {product.stockQuantity}</span>
                            <span>
                              Categoria: {categories.find(c => c.id === product.category)?.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                            <span>Cores: {product.colors?.join(', ') || '—'}</span>
                            <span>Tamanhos: {product.sizes?.join(', ') || '—'}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {!product.isEditing && (
                    <div className="flex gap-2 ml-4">
                      <Button onClick={() => handleEdit(product.id)} variant="outline" size="sm">Editar</Button>
                      <Button
                        onClick={() => handleDelete(product.id)}
                        variant="destructive"
                        size="sm"
                        disabled={deletingProductId === product.id}
                      >
                        {deletingProductId === product.id ? 'Excluindo...' : 'Excluir'}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};