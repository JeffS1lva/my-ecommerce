import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { ApiError, ApiSuccess, AuthModalProps, FormData,  } from '@/types';


export const AuthModal: React.FC<AuthModalProps> = ({ 
  isOpen, 
  onClose, 
  type, 
  onSwitchType,
  onAuthSuccess 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const handleInputChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    // Limpar erro do campo quando o usuário começar a digitar
    if (fieldErrors[field]) {
      setFieldErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (type === 'register') {
      if (!formData.name.trim() || formData.name.length < 2) {
        errors.name = 'Nome deve ter pelo menos 2 caracteres';
      }
      
      if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(formData.name.trim())) {
        errors.name = 'Nome deve conter apenas letras e espaços';
      }
      
      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Confirmação de senha não confere';
      }
    }
    
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email deve ter um formato válido';
    }
    
    if (!formData.password || formData.password.length < 6) {
      errors.password = 'Senha deve ter pelo menos 6 caracteres';
    }
    
    if (type === 'register') {
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;
      if (!passwordRegex.test(formData.password)) {
        errors.password = 'Senha deve conter pelo menos: 1 letra minúscula, 1 maiúscula e 1 número';
      }
    }
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    setAlert(null);
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      const endpoint = type === 'login' ? '/login' : '/register';
      const payload = type === 'login' 
        ? { email: formData.email, password: formData.password }
        : {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            confirmPassword: formData.confirmPassword
          };
      
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      const data: ApiSuccess | ApiError = await response.json();
      
      if (data.success) {
        setAlert({
          type: 'success',
          message: data.message
        });
        
        // ✅ IMPORTANTE: Salvar token no localStorage se for login
        if (type === 'login' && 'token' in data && data.token) {
          console.log('Salvando token no localStorage:', data.token);
          localStorage.setItem('token', data.token);
        }
        
        // Resetar formulário
        setFormData({
          name: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
        
        // Callback de sucesso
        if (onAuthSuccess && 'user' in data) {
          console.log('Chamando onAuthSuccess com user:', data.user);
          onAuthSuccess(data.user);
        }
        
        // Fechar modal após um delay
        setTimeout(() => {
          onClose();
          setAlert(null);
        }, 1500);
        
      } else {
        // Tratar erros de validação do backend
        if (data.errors && Array.isArray(data.errors)) {
          const backendErrors: Record<string, string> = {};
          data.errors.forEach((error) => {
            backendErrors[error.param] = error.msg;
          });
          setFieldErrors(backendErrors);
        }
        
        setAlert({
          type: 'error',
          message: data.message
        });
      }
      
    } catch (error) {
      console.error('Erro na requisição:', error);
      setAlert({
        type: 'error',
        message: 'Erro de conexão. Verifique se o servidor está rodando.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    setFieldErrors({});
    setAlert(null);
  };

  const handleSwitchType = () => {
    resetForm();
    onSwitchType();
  };

  // Generate avatar initials from name or email
  const getAvatarInitials = () => {
    if (formData.name.trim()) {
      return formData.name.trim().split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
    }
    if (formData.email.trim()) {
      return formData.email.trim().substring(0, 2).toUpperCase();
    }
    return 'U';
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {
      resetForm();
      onClose();
    }}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-violet-50 via-white to-cyan-50 border-2 border-violet-200 shadow-2xl rounded-3xl overflow-hidden">
        {/* Decorative background patterns */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-violet-300 to-purple-300 rounded-full -translate-x-16 -translate-y-16 blur-xl"></div>
          <div className="absolute bottom-0 right-0 w-28 h-28 bg-gradient-to-tl from-cyan-300 to-blue-300 rounded-full translate-x-14 translate-y-14 blur-xl"></div>
        </div>
        
        <DialogHeader className="relative text-center space-y-6 pt-6">
          {/* Avatar Section */}
          <div className="mx-auto">
            <Avatar className="w-20 h-20 border-4 border-white shadow-xl ring-2 ring-violet-200">
              <AvatarImage src="" alt="User Avatar" />
              <AvatarFallback className="bg-gradient-to-br from-violet-500 to-purple-600 text-white text-xl font-bold">
                {getAvatarInitials()}
              </AvatarFallback>
            </Avatar>
          </div>
          
          <div className="space-y-3">
            <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              {type === 'login' ? 'Acesse sua conta' : 'Junte-se a nós'}
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              {type === 'login' 
                ? 'Digite suas credenciais para continuar' 
                : 'Crie sua conta e comece sua jornada'
              }
            </DialogDescription>
          </div>
        </DialogHeader>
        
        {alert && (
          <Alert className={`relative border-2 ${
            alert.type === 'success' 
              ? 'border-emerald-300 bg-emerald-50' 
              : 'border-rose-300 bg-rose-50'
          } rounded-2xl`}>
            {alert.type === 'success' ? (
              <CheckCircle className="h-5 w-5 text-emerald-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-rose-600" />
            )}
            <AlertDescription className={`font-medium ${
              alert.type === 'success' ? 'text-emerald-800' : 'text-rose-800'
            }`}>
              {alert.message}
            </AlertDescription>
          </Alert>
        )}
        
        <div className="space-y-6 relative pt-4">
          {type === 'register' && (
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                <div className="w-8 h-8 bg-gradient-to-br from-violet-100 to-purple-100 rounded-full flex items-center justify-center">
                  <User className="text-violet-600" size={18} />
                </div>
              </div>
              <Input 
                type="text" 
                placeholder="Nome completo"
                value={formData.name}
                onChange={handleInputChange('name')}
                className={`pl-16 h-14 bg-white/70 border-2 border-violet-200 focus:bg-white focus:border-violet-400 focus:ring-4 focus:ring-violet-100 rounded-2xl text-lg placeholder:text-gray-500 transition-all duration-300 shadow-sm hover:shadow-md ${
                  fieldErrors.name ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100' : ''
                }`}
              />
              {fieldErrors.name && (
                <p className="text-rose-600 text-sm mt-2 ml-2 font-medium">{fieldErrors.name}</p>
              )}
            </div>
          )}
          
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full flex items-center justify-center">
                <Mail className="text-cyan-600" size={18} />
              </div>
            </div>
            <Input 
              type="email" 
              placeholder="E-mail"
              value={formData.email}
              onChange={handleInputChange('email')}
              className={`pl-16 h-14 bg-white/70 border-2 border-violet-200 focus:bg-white focus:border-violet-400 focus:ring-4 focus:ring-violet-100 rounded-2xl text-lg placeholder:text-gray-500 transition-all duration-300 shadow-sm hover:shadow-md ${
                fieldErrors.email ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100' : ''
              }`}
            />
            {fieldErrors.email && (
              <p className="text-rose-600 text-sm mt-2 ml-2 font-medium">{fieldErrors.email}</p>
            )}
          </div>
          
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                <Lock className="text-purple-600" size={18} />
              </div>
            </div>
            <Input 
              type={showPassword ? "text" : "password"}
              placeholder="Senha"
              value={formData.password}
              onChange={handleInputChange('password')}
              className={`pl-16 pr-14 h-14 bg-white/70 border-2 border-violet-200 focus:bg-white focus:border-violet-400 focus:ring-4 focus:ring-violet-100 rounded-2xl text-lg placeholder:text-gray-500 transition-all duration-300 shadow-sm hover:shadow-md ${
                fieldErrors.password ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100' : ''
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              {showPassword ? <EyeOff size={18} className="text-gray-600" /> : <Eye size={18} className="text-gray-600" />}
            </button>
            {fieldErrors.password && (
              <p className="text-rose-600 text-sm mt-2 ml-2 font-medium">{fieldErrors.password}</p>
            )}
          </div>
          
          {type === 'register' && (
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                  <Lock className="text-purple-600" size={18} />
                </div>
              </div>
              <Input 
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirmar senha"
                value={formData.confirmPassword}
                onChange={handleInputChange('confirmPassword')}
                className={`pl-16 pr-14 h-14 bg-white/70 border-2 border-violet-200 focus:bg-white focus:border-violet-400 focus:ring-4 focus:ring-violet-100 rounded-2xl text-lg placeholder:text-gray-500 transition-all duration-300 shadow-sm hover:shadow-md ${
                  fieldErrors.confirmPassword ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100' : ''
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                {showConfirmPassword ? <EyeOff size={18} className="text-gray-600" /> : <Eye size={18} className="text-gray-600" />}
              </button>
              {fieldErrors.confirmPassword && (
                <p className="text-rose-600 text-sm mt-2 ml-2 font-medium">{fieldErrors.confirmPassword}</p>
              )}
            </div>
          )}
          
          <Button 
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-2xl h-14 font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl shadow-lg mt-8"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-3">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>{type === 'login' ? 'Entrando...' : 'Criando conta...'}</span>
              </div>
            ) : (
              type === 'login' ? 'Entrar na conta' : 'Criar conta'
            )}
          </Button>
        </div>
        
        <div className="text-center space-y-6 relative pt-6 pb-2">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-gradient-to-r from-transparent via-violet-200 to-transparent"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-6 py-2 bg-white text-gray-500 font-medium rounded-full shadow-sm border border-violet-100">ou</span>
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-violet-100">
            <p className="text-gray-700 font-medium">
              {type === 'login' ? 'Ainda não tem conta?' : 'Já tem uma conta?'}{' '}
              <button
                type="button"
                onClick={handleSwitchType}
                className="font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent hover:from-violet-700 hover:to-purple-700 transition-all duration-300 underline decoration-violet-300 hover:decoration-violet-500"
              >
                {type === 'login' ? 'Cadastre-se aqui' : 'Entre aqui'}
              </button>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};