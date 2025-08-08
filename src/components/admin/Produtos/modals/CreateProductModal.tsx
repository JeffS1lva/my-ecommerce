import type { ProductFormData } from "@/types";
import { CreateProductForm } from "../CreateProductForm";

export const CreateProductModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (productData: ProductFormData) => Promise<void>;
  isLoading: boolean;
}> = ({ isOpen, onClose, onSubmit, isLoading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center backdrop-blur-sm bg-black/30">
      <div className="">
        {/* Botão fechar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
          aria-label="Fechar modal"
        >
          ×
        </button>

        {/* Conteúdo do modal */}
        <CreateProductForm
          onSubmit={onSubmit}
          onCancel={onClose}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};