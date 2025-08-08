import type { Category } from '@/types/index';

export const SIZES = [
  { value: "pp", label: "PP" },
  { value: "p", label: "P" },
  { value: "m", label: "M" },
  { value: "g", label: "G" },
  { value: "gg", label: "GG" },
  { value: "xgg", label: "XGG" },
  { value: "xxgg", label: "XXGG" },
];

export const COLORS = [
  { value: "preto", label: "Preto", hex: "#1f2937" },
  { value: "branco", label: "Branco", hex: "#ffffff" },
  { value: "azul", label: "Azul", hex: "#3b82f6" },
  { value: "vermelho", label: "Vermelho", hex: "#ef4444" },
  { value: "verde", label: "Verde", hex: "#10b981" },
  { value: "rosa", label: "Rosa", hex: "#f472b6" },
  { value: "amarelo", label: "Amarelo", hex: "#f59e0b" },
  { value: "roxo", label: "Roxo", hex: "#8b5cf6" },
  { value: "cinza", label: "Cinza", hex: "#6b7280" },
  { value: "marrom", label: "Marrom", hex: "#a3744a" },
];

export const CATEGORIES = [
  "Camisetas",
  "Blusas",
  "Jaquetas",
  "Acessórios",
  "Bolsas"
];

export const categories: Category[] = [
  { id: 'all', name: 'Todos' },
  { id: 'bolsas', name: 'Bolsas' },
  { id: 'camisetas', name: 'Camisetas' }
];

