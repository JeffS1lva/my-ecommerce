import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Header } from '@/components/layout/Header';
import { AuthModal } from '@/components/layout/Login/AuthModal';
import { ProductsView } from '@/components/product/ProductsView';
import { CartView } from '@/components/cart/CartView';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { CreateProductModal } from '@/components/admin/Produtos/modals/CreateProductModal';
import { EditProductsView } from '@/components/admin/Produtos/EditProductsView'; // Novo componente
import { ProductOverview } from '@/components/product/ProductOverview/ProductOverview';
import { useCart } from '@/hooks/useCart';
import { useFavorites } from '@/hooks/useFavorites';
import { toast } from 'sonner';
import type { ApiProduct, Category, Product, ProductFormData } from '@/types';
import { Home } from './components/pages/Home/HomePage';
import { PaymentCanceled } from './components/pages/Payment/PaymentCanceled';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
}
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const mapApiProductToProduct = (product: ApiProduct): Product => ({
  id: product.id,
  name: product.name || product.title || '',
  description: product.description,
  price: product.price,
  category: product.category,
  image: product.image || product.imageUrl || '',
  stockQuantity: product.stockQuantity ?? product.stock ?? 0,
  rating: product.rating ?? 0,
  sizes: [],
  colors: [],
});

export function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentView, setCurrentView] = useState<'inicio' | 'products' | 'cart' | 'admin' | 'editProducts'>('inicio');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCreateProductModal, setShowCreateProductModal] = useState(false);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [authModalType, setAuthModalType] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    getTotalItems,
  } = useCart();

  const { favorites, toggleFavorite } = useFavorites();

  const fetchProductsAndCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) throw new Error('Erro ao buscar produtos');
      const data = await response.json();

      if (data.success) {
        const mappedProducts = (data.products || []).map(mapApiProductToProduct);
        setProducts(mappedProducts);
        setCategories(data.categories || []);
      } else {
        setProducts([]);
        setCategories([]);
      }
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      setProducts([]);
      setCategories([]);
    }
  };

  const createProduct = async (productData: ProductFormData): Promise<void> => {
    setIsCreatingProduct(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Token de autenticação não encontrado');

      const body = {
        ...productData,
        title: productData.name,
        stock: productData.stockQuantity,
        image: productData.imageUrl,
        imageUrl: productData.imageUrl,
      };

      const response = await fetch(`${API_BASE_URL}/admin/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Erro ao criar produto');

      if (data.success && data.product) {
        setProducts(prev => [mapApiProductToProduct(data.product), ...prev]);
        setShowCreateProductModal(false);
        toast.success('Produto criado com sucesso!', {
          style: { background: '#fff', color: '#237e34' },
          duration: 4000,
        });
      }
    } catch (error) {
      console.error('Erro ao criar produto:', error);
      toast.error('Erro ao criar produto!');
      throw error; // Re-throw para o componente tratar
    } finally {
      setIsCreatingProduct(false);
    }
  };

  // Nova função para atualizar produto
  const updateProduct = async (updatedProduct: Product): Promise<void> => {
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Token de autenticação não encontrado');

      const body = {
        ...updatedProduct,
        title: updatedProduct.name,
        stock: updatedProduct.stockQuantity,
        imageUrl: updatedProduct.image,
      };

      const response = await fetch(`${API_BASE_URL}/admin/products/${updatedProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Erro ao atualizar produto');

      if (data.success) {
        setProducts(prev =>
          prev.map(product =>
            product.id === updatedProduct.id ? updatedProduct : product
          )
        );
        toast.success('Produto atualizado com sucesso!', {
          style: { background: '#fff', color: '#237e34' },
          duration: 4000,
        });
      }
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      toast.error('Erro ao atualizar produto!');
      throw error;
    }
  };

  // Nova função para excluir produto
  const deleteProduct = async (productId: string): Promise<void> => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Token de autenticação não encontrado');
      }

      console.log(`[App] Deletando produto ID: ${productId}`);

      const response = await fetch(`${API_BASE_URL}/admin/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      console.log(`[App] Status da resposta: ${response.status}`);

      let responseData = null;
      let errorMessage = `Erro ${response.status}: ${response.statusText}`;

      // Tenta ler a resposta como JSON
      try {
        responseData = await response.json();
        console.log('[App] Dados da resposta:', responseData);
      } catch (jsonError) {
        console.log('[App] Resposta não é JSON válido');
        // Se não for JSON, tenta ler como texto
        try {
          const textResponse = await response.text();
          if (textResponse) {
            errorMessage = textResponse;
          }
        } catch (textError) {
          console.error('[App] Erro ao ler resposta:', textError);
        }
      }

      // Verifica se a resposta indica sucesso
      if (!response.ok) {
        // Se temos dados da resposta JSON, usa a mensagem de lá
        if (responseData && responseData.message) {
          errorMessage = responseData.message;
        } else if (responseData && responseData.error) {
          errorMessage = responseData.error;
        }

        // Tratamento específico para diferentes códigos de erro
        switch (response.status) {
          case 404:
            // Para 404, consideramos que o produto já foi deletado
            console.log('[App] Produto não encontrado (404) - removendo da lista local');
            setProducts(prev => prev.filter(product => product.id !== productId));
            toast.success('Produto removido da lista (já havia sido deletado)', {
              style: { background: '#fff', color: '#237e34' },
              duration: 4000,
            });
            return; // Sai da função sem erro
          case 401:
            throw new Error('Não autorizado. Faça login novamente');
          case 403:
            throw new Error('Acesso negado. Permissões insuficientes');
          case 400:
            throw new Error(errorMessage || 'Dados inválidos');
          case 500:
            throw new Error(errorMessage || 'Erro interno do servidor');
          default:
            throw new Error(errorMessage);
        }
      }

      // Se chegou até aqui, a deleção foi bem-sucedida
      console.log('[App] Produto deletado com sucesso na API');

      // Verifica se a resposta confirma sucesso
      if (responseData && responseData.success !== undefined) {
        if (responseData.success) {
          setProducts(prev => prev.filter(product => product.id !== productId));
          toast.success('Produto excluído com sucesso!', {
            style: { background: '#fff', color: '#237e34' },
            duration: 4000,
          });
        } else {
          throw new Error(responseData.message || 'Falha ao excluir produto');
        }
      } else {
        // Se não tem campo success, mas response.ok é true, considera sucesso
        setProducts(prev => prev.filter(product => product.id !== productId));
        toast.success('Produto excluído com sucesso!', {
          style: { background: '#fff', color: '#237e34' },
          duration: 4000,
        });
      }

    } catch (error) {
      console.error('[App] Erro ao excluir produto:', error);

      let errorMessage = 'Erro desconhecido';
      if (error instanceof Error) {
        errorMessage = error.message;
      }

      // Tratamento específico para erros de conexão
      if (error instanceof TypeError && error.message.includes('fetch')) {
        errorMessage = 'Erro de conexão com o servidor. Verifique sua conexão com a internet.';
      }

      toast.error(`Erro ao excluir produto: ${errorMessage}`, {
        style: { background: '#fff', color: '#dc2626' },
        duration: 5000,
      });

      throw error;
    }
  };

  const verifyToken = async (token: string): Promise<User | null> => {
    try {
      const response = await fetch(`${API_BASE_URL}/verify-token`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (response.ok && data.success && data.user) return data.user;
      localStorage.removeItem('token');
      return null;
    } catch (error) {
      console.error('Erro ao verificar token:', error);
      localStorage.removeItem('token');
      return null;
    }
  };

  useEffect(() => {
    const initialize = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        const userData = await verifyToken(token);
        if (userData) {
          setUser(userData);
          if (userData.role === 'admin') setCurrentView('admin');
        }
      }
      setIsLoadingAuth(false);
      fetchProductsAndCategories();
    };

    initialize();
  }, []);

  const handleSwitchAuthType = () => setAuthModalType(authModalType === 'login' ? 'register' : 'login');

  // Loading component
  const LoadingScreen = () => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-violet-600 border-t-transparent mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Verificando autenticação...</p>
      </div>
    </div>
  );

  // Home page component (products/cart/admin/editProducts views)
  const HomePage = () => {
    if (currentView === 'inicio') {
      return <Home onNavigateToProducts={() => setCurrentView('products')} />;
    }

    if (currentView === 'admin') {
      return <AdminDashboard onBack={() => setCurrentView('inicio')} />;
    }

    if (currentView === 'editProducts') {
      return (
        <EditProductsView
          products={products}
          categories={categories}
          onGoBack={() => setCurrentView('products')}
          onUpdateProduct={updateProduct}
          onDeleteProduct={deleteProduct}
          onCreateProduct={createProduct}
        />
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        {currentView === 'products' && (
          <ProductsView
            products={products}
            categories={categories}
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onAddToCart={addToCart}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
            user={user}
            onEditProductsClick={() => setCurrentView('editProducts')}
          />
        )}

        {currentView === 'cart' && (
          <CartView
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemoveFromCart={removeFromCart}
            onSetCurrentView={setCurrentView}
            totalItems={getTotalItems()}
            totalPrice={getTotalPrice()}
            user={user}
          />
        )}
      </div>
    );
  };

  if (isLoadingAuth) {
    return <LoadingScreen />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {/* Header fixo em todas as telas */}
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          currentView={currentView}
          setCurrentView={setCurrentView}
          onShowLogin={() => { setAuthModalType('login'); setShowAuthModal(true); }}
          onShowRegister={() => { setAuthModalType('register'); setShowAuthModal(true); }}
          totalItems={getTotalItems()}
          user={user}
          onLogout={() => { setUser(null); setCurrentView('inicio'); localStorage.removeItem('token'); }}
        />

        {/* Modais globais */}
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          type={authModalType}
          onSwitchType={handleSwitchAuthType}
          onAuthSuccess={(userData) => {
            setUser(userData);
            setShowAuthModal(false);
            if (userData.role === 'admin') setCurrentView('admin');
          }}
        />

        <CreateProductModal
          isOpen={showCreateProductModal}
          onClose={() => setShowCreateProductModal(false)}
          onSubmit={createProduct}
          isLoading={isCreatingProduct}
        />

        {/* Rotas */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/products/:productId"
            element={
              <ProductOverview
                user={user}
                onAddToCart={addToCart}
              />
            }
          />
          <Route path="/cancel" element={<PaymentCanceled onNavigateToProducts={() => setCurrentView('products')} />} />
        </Routes>
      </div>

      <Toaster />
    </BrowserRouter>
  );
}