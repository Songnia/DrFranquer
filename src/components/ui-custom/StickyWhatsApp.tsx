import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface StickyWhatsAppProps {
  onClick: () => void;
}

export function StickyWhatsApp({ onClick }: StickyWhatsAppProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Label */}
      <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 animate-fade-in">
        <span className="text-sm font-medium text-slate-700">Réserver un RDV</span>
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
      </div>
      
      {/* Button */}
      <Button
        onClick={onClick}
        className="btn-whatsapp pulse-whatsapp w-14 h-14 md:w-auto md:h-auto md:px-6 rounded-full shadow-2xl"
        aria-label="Réserver sur WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden md:inline">Réserver sur WhatsApp</span>
      </Button>
    </div>
  );
}
