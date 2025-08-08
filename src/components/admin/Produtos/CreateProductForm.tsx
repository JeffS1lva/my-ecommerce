import React, { useState, useCallback } from "react";
import { Upload, Link2, X, Loader2, Package, Image, Palette, Ruler, ShoppingBag, DollarSign, Hash, ArrowLeft } from "lucide-react";
import type { FormErrors, ProductFormData } from "@/types";
import { SIZES, COLORS, CATEGORIES } from "@/data/product";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface CreateProductFormProps {
  onSubmit?: (productData: any) => Promise<void>;
  onCancel?: () => void;
}

export function CreateProductForm({ onSubmit, onCancel }: CreateProductFormProps = {}) {
  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    description: "",
    price: 0,
    stockQuantity: 0,
    category: "",
    imageUrl: "",
    sizes: [],
    colors: [],
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadMethod, setUploadMethod] = useState<"url" | "file">("url");
  const [_imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const formatPrice = (value: string): string => {
    const numericValue = value.replace(/\D/g, "");
    if (!numericValue) return "";

    const floatValue = parseFloat(numericValue) / 100;
    return floatValue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const parsePrice = (formattedPrice: string): number => {
    const cleaned = formattedPrice
      .replace(/[^\d,]/g, "")
      .replace(",", ".");
    return parseFloat(cleaned) || 0;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nome é obrigatório";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Nome deve ter pelo menos 2 caracteres";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Descrição é obrigatória";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Descrição deve ter pelo menos 10 caracteres";
    }

    if (!formData.imageUrl.trim() && !_imageFile) {
      newErrors.imageUrl = "Imagem é obrigatória";
    } else if (formData.imageUrl.trim() && !isValidUrl(formData.imageUrl)) {
      newErrors.imageUrl = "URL da imagem inválida";
    }

    if (formData.price <= 0) {
      newErrors.price = "Preço deve ser maior que zero";
    }

    // Validação mais rigorosa para stockQuantity
    const stockNum = Number(formData.stockQuantity);
    if (isNaN(stockNum) || stockNum < 0) {
      newErrors.stockQuantity = "Estoque deve ser um número positivo";
    } else if (!Number.isInteger(stockNum)) {
      newErrors.stockQuantity = "Estoque deve ser um número inteiro";
    }

    if (!formData.category.trim()) {
      newErrors.category = "Categoria é obrigatória";
    }

    if (formData.sizes.length === 0) {
      newErrors.sizes = "Selecione pelo menos um tamanho";
    }

    if (formData.colors.length === 0) {
      newErrors.colors = "Selecione pelo menos uma cor";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (string: string): boolean => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> |
    { target: { name: string; value: string | number } }
  ) => {
    const { name, value } = e.target;

    // Converte stockQuantity para número inteiro
    let processedValue: string | number = value;
    if (name === 'stockQuantity') {
      processedValue = parseInt(value.toString()) || 0;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue
    }));

    // Limpa o erro do campo se existir
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handlePriceDisplay = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPrice(e.target.value);
    const numericPrice = parsePrice(formatted);
    
    e.target.value = formatted;
    
    // Atualiza o formData com o valor numérico
    setFormData((prev) => ({
      ...prev,
      price: numericPrice
    }));

    // Limpa erro se existir
    if (errors.price) {
      setErrors((prev) => ({
        ...prev,
        price: undefined,
      }));
    }
  };

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, imageUrl: "Arquivo muito grande. Máximo 5MB." }));
        return;
      }

      if (!file.type.startsWith("image/")) {
        setErrors(prev => ({ ...prev, imageUrl: "Arquivo deve ser uma imagem." }));
        return;
      }

      setImageFile(file);

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleSizeToggle = (sizeValue: string) => {
    setFormData((prev) => {
      const exists = prev.sizes.includes(sizeValue);
      return {
        ...prev,
        sizes: exists
          ? prev.sizes.filter((s) => s !== sizeValue)
          : [...prev.sizes, sizeValue],
      };
    });
    if (errors.sizes) {
      setErrors((prev) => ({ ...prev, sizes: undefined }));
    }
  };

  const handleColorToggle = (colorValue: string) => {
    setFormData((prev) => {
      const exists = prev.colors.includes(colorValue);
      return {
        ...prev,
        colors: exists
          ? prev.colors.filter((c) => c !== colorValue)
          : [...prev.colors, colorValue],
      };
    });
    if (errors.colors) {
      setErrors((prev) => ({ ...prev, colors: undefined }));
    }
  };

  const createProduct = async (productData: ProductFormData) => {
    // Busca o token em ambos os locais para manter compatibilidade
    const token = localStorage.getItem('token')

    if (!token) {
      throw new Error('Token de autenticação não encontrado. Faça login novamente.');
    }

    // Preparar dados garantindo tipos corretos
    const requestData = {
      name: productData.name.trim(),
      description: productData.description.trim(),
      price: parseFloat(productData.price.toString()),
      stockQuantity: parseInt(productData.stockQuantity.toString(), 10),
      category: productData.category.trim(),
      imageUrl: productData.imageUrl.trim() || undefined,
      sizes: productData.sizes,
      colors: productData.colors,
    };

    // Remover campos undefined/null
    Object.keys(requestData).forEach(key => {
      if (requestData[key as keyof typeof requestData] === undefined || 
          requestData[key as keyof typeof requestData] === null || 
          requestData[key as keyof typeof requestData] === '') {
        delete requestData[key as keyof typeof requestData];
      }
    });

    console.log('Enviando dados do produto:', requestData); // Debug
    console.log('Tipos dos dados:', {
      price: typeof requestData.price,
      stockQuantity: typeof requestData.stockQuantity,
      isStockInteger: Number.isInteger(requestData.stockQuantity)
    });

    const response = await fetch(`${API_BASE_URL}/admin/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(requestData),
    });

    console.log('Response status:', response.status); // Debug

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Erro da API:', errorData); // Debug

      if (response.status === 401) {
        throw new Error('Acesso negado. Verifique suas permissões de administrador.');
      } else if (response.status === 400) {
        // Melhor tratamento de erros de validação
        if (errorData.errors && Array.isArray(errorData.errors)) {
          const errorMessages = errorData.errors.map((err: any) => `${err.path}: ${err.msg}`).join('; ');
          throw new Error(`Dados inválidos: ${errorMessages}`);
        }
        throw new Error(errorData.message || 'Dados inválidos. Verifique os campos obrigatórios.');
      } else if (response.status === 500) {
        throw new Error('Erro interno do servidor. Tente novamente mais tarde.');
      } else {
        throw new Error(errorData.message || 'Erro ao criar produto');
      }
    }

    return response.json();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");

    // Validação do formulário
    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      // Se há uma função onSubmit personalizada, usa ela
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Senão, usa a função createProduct padrão
        await createProduct(formData);
      }

      setSuccessMessage('✅ Produto criado com sucesso!');

      // Limpar formulário após sucesso
      setFormData({
        name: "",
        description: "",
        price: 0,
        stockQuantity: 0,
        category: "",
        imageUrl: "",
        sizes: [],
        colors: [],
      });
      setImagePreview("");
      setImageFile(null);

      // Aguardar um momento para o usuário ver a mensagem de sucesso e depois voltar
      setTimeout(() => {
        handleGoBack();
      }, 2000); // Aumentei para 2 segundos

    } catch (error: any) {
      console.error('Erro ao criar produto:', error);
      setErrors({
        general: error.message || "Erro ao criar produto. Tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearForm = () => {
    setFormData({
      name: "",
      description: "",
      price: 0,
      stockQuantity: 0,
      category: "",
      imageUrl: "",
      sizes: [],
      colors: [],
    });
    setErrors({});
    setImagePreview("");
    setImageFile(null);
    setSuccessMessage("");
  };
  
  // Função corrigida para voltar
  const handleGoBack = () => {
    console.log('handleGoBack chamado');
    
    // Se há uma função onCancel (vem do componente pai), usa ela
    if (onCancel) {
      console.log('Usando onCancel do componente pai');
      onCancel();
      return;
    }
    
    // Senão, tenta navegação normal
    try {
      console.log('Tentando navigate(-1)');
      navigate(-1);
    } catch (error) {
      console.warn('Erro ao usar navigate(-1):', error);
      
      try {
        console.log('Tentando window.history.back()');
        window.history.back();
      } catch (error2) {
        console.warn('Erro ao usar window.history.back():', error2);
        
        console.log('Navegando para rota padrão');
        navigate('/admin/products', { replace: true });
      }
    }
  };

  return (
    <div className="flex-1 min-h-screen ">
      <Button
        onClick={handleGoBack}
        variant="ghost"
        size="sm"
        className="mb-8 h-8 px-2 text-muted-foreground hover:text-foreground"
        disabled={isSubmitting} // Desabilita durante o envio
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Voltar
      </Button>
      <div className="w-full h-full p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-lg">
              <Package className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Criar Novo Produto
              </h1>
              <p className="text-gray-600">Adicione um produto ao seu catálogo</p>
            </div>
          </div>
        </div>

        {/* Mensagem de Sucesso */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-400 rounded-lg">
            <p className="text-green-700 font-medium">{successMessage}</p>
            <p className="text-green-600 text-sm mt-1">Redirecionando...</p>
          </div>
        )}

        {/* Mensagem de Erro Geral */}
        {errors.general && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-400 rounded-lg">
            <p className="text-red-700">{errors.general}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            {/* Coluna Principal - Informações Básicas */}
            <div className="xl:col-span-2 space-y-6">

              {/* Card Informações Básicas */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <ShoppingBag className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">Informações do Produto</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome do Produto *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.name ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-blue-300"
                        }`}
                      placeholder="Ex: Camiseta Básica Premium"
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Descrição *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none ${errors.description ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-blue-300"
                        }`}
                      placeholder="Descreva as características, material, cuidados..."
                      disabled={isSubmitting}
                    />
                    {errors.description && (
                      <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <DollarSign className="inline w-4 h-4 mr-1" />
                        Preço *
                      </label>
                      <input
                        type="text"
                        name="price"
                        onChange={handlePriceDisplay}
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-lg font-semibold ${errors.price ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-blue-300"
                          }`}
                        placeholder="R$ 0,00"
                        disabled={isSubmitting}
                      />
                      {errors.price && (
                        <p className="mt-1 text-sm text-red-600">{errors.price}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Hash className="inline w-4 h-4 mr-1" />
                        Estoque *
                      </label>
                      <input
                        type="number"
                        name="stockQuantity"
                        value={formData.stockQuantity || ""}
                        onChange={handleInputChange}
                        min="0"
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-lg font-semibold ${errors.stockQuantity ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-blue-300"
                          }`}
                        placeholder="0"
                        disabled={isSubmitting}
                      />
                      {errors.stockQuantity && (
                        <p className="mt-1 text-sm text-red-600">{errors.stockQuantity}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Categoria *
                      </label>
                      <Select
                        name="category"
                        value={formData.category}
                        onValueChange={(value) => handleInputChange({ target: { name: "category", value } })}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className={`w-full  ${errors.category ? "border-red-300 bg-red-50" : ""}`}>
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.category && (
                        <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Variações */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Palette className="w-5 h-5 text-purple-600" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">Variações</h2>
                </div>

                <div className="space-y-8">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Ruler className="w-5 h-5 text-indigo-600" />
                      <label className="text-sm font-medium text-gray-700">
                        Tamanhos Disponíveis *
                      </label>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {SIZES.map((size) => (
                        <button
                          key={size.value}
                          type="button"
                          onClick={() => handleSizeToggle(size.value)}
                          className={`px-4 py-2 rounded-lg border-2 font-medium transition-all hover:scale-105 ${formData.sizes.includes(size.value)
                            ? "border-indigo-500 bg-indigo-100 text-indigo-700 shadow-md"
                            : "border-gray-200 text-gray-600 hover:border-indigo-300 hover:bg-indigo-50"
                            }`}
                          disabled={isSubmitting}
                        >
                          {size.label}
                        </button>
                      ))}
                    </div>
                    {errors.sizes && (
                      <p className="mt-2 text-sm text-red-600">{errors.sizes}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Palette className="w-5 h-5 text-pink-600" />
                      <label className="text-sm font-medium text-gray-700">
                        Cores Disponíveis *
                      </label>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                      {COLORS.map((color) => (
                        <button
                          key={color.value}
                          type="button"
                          onClick={() => handleColorToggle(color.value)}
                          className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all hover:scale-105 ${formData.colors.includes(color.value)
                            ? "border-pink-500 bg-pink-50 text-pink-700 shadow-md"
                            : "border-gray-200 text-gray-600 hover:border-pink-300 hover:bg-pink-50"
                            }`}
                          disabled={isSubmitting}
                        >
                          <span
                            className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
                            style={{ backgroundColor: color.hex }}
                          />
                          {color.label}
                        </button>
                      ))}
                    </div>
                    {errors.colors && (
                      <p className="mt-2 text-sm text-red-600">{errors.colors}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna Lateral - Imagem */}
            <div className="xl:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Image className="w-5 h-5 text-green-600" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">Imagem</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setUploadMethod("url")}
                      className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all ${uploadMethod === "url"
                        ? "bg-blue-500 text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                      <Link2 className="w-4 h-4 mr-2" />
                      URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMethod("file")}
                      className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all ${uploadMethod === "file"
                        ? "bg-blue-500 text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </button>
                  </div>

                  {uploadMethod === "url" ? (
                    <input
                      type="url"
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={(e) => {
                        handleInputChange(e);
                        if (e.target.value && isValidUrl(e.target.value)) {
                          setImagePreview(e.target.value);
                        }
                      }}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.imageUrl ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-blue-300"
                        }`}
                      placeholder="https://exemplo.com/imagem.jpg"
                      disabled={isSubmitting}
                    />
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                        disabled={isSubmitting}
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-3">
                          <Upload className="w-6 h-6 text-gray-400" />
                        </div>
                        <p className="text-gray-600 font-medium">Clique para upload</p>
                        <p className="text-xs text-gray-400 mt-1">PNG, JPG até 5MB</p>
                      </label>
                    </div>
                  )}

                  {errors.imageUrl && (
                    <p className="text-sm text-red-600">{errors.imageUrl}</p>
                  )}

                  {imagePreview && (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-64 object-cover rounded-xl shadow-lg"
                        onError={() => setImagePreview("")}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview("");
                          setFormData(prev => ({ ...prev, imageUrl: "" }));
                          setImageFile(null);
                        }}
                        className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={clearForm}
              disabled={isSubmitting}
              className="px-6 py-3 text-gray-700 bg-gray-100 border border-gray-200 rounded-xl font-medium hover:bg-gray-200 disabled:opacity-50 transition-all"
            >
              Limpar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <Loader2 className="animate-spin w-5 h-5 mr-2" />
                  Criando...
                </span>
              ) : (
                <span className="flex items-center">
                  <Package className="w-5 h-5 mr-2" />
                  Criar Produto
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}