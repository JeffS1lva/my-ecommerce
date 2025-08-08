// Constants

export const PROTECTED_ADMIN_ID = 'admin_001';

// Utility functions
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleString('pt-BR');
};

export const getStoredToken = (): string | null => {
  return localStorage.getItem('token');
};

export const removeStoredToken = (): void => {
  localStorage.removeItem('token');
};