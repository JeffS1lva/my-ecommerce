import { useCallback } from 'react';
import { getStoredToken, removeStoredToken } from '@/utils/utils';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// Custom hooks
export const useApiCall = () => {
  const apiCall = useCallback(async (endpoint: string, options: RequestInit = {}) => {
    const token = getStoredToken();
    
    if (!token) {
      throw new Error('Token não encontrado. Faça login novamente.');
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          ...options.headers,
        },
      });
      
      const data = await response.json();
      
      if (response.status === 401 || response.status === 403) {
        removeStoredToken();
        throw new Error('Sessão expirada. Faça login novamente.');
      }
      
      if (!response.ok) {
        throw new Error(data.message || 'Erro na requisição');
      }
      
      return data;
    } catch (err) {
      console.error('API Error:', err);
      throw err;
    }
  }, []);

  return { apiCall };
};