import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';

interface PaymentCanceledProps {
  onNavigateToProducts: () => void;
}

export function PaymentCanceled({ onNavigateToProducts }: PaymentCanceledProps) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true); // abre automaticamente ao carregar
  }, []);

  const handleReturnToCart = () => {
    onNavigateToProducts();
    navigate('/');
  };

  const handleKeepShopping = () => {
    navigate('/');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-sm text-center">
        <DialogHeader>
          <div className="flex flex-col items-center gap-2">
            <XCircle className="text-red-500 w-10 h-10" />
            <DialogTitle className="text-xl font-bold">Pagamento Cancelado</DialogTitle>
            <DialogDescription>Você não completou o pagamento.</DialogDescription>
          </div>
        </DialogHeader>

        <DialogFooter className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button variant="destructive" onClick={handleReturnToCart}>
            Voltar ao Carrinho
          </Button>
          <Button variant="outline" onClick={handleKeepShopping}>
            Continuar Comprando
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
