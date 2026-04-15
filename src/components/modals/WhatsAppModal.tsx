import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { MessageCircle, Calendar, User, FileText, Shield, Clock } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function WhatsAppModal({ isOpen, onClose, defaultService = '' }: WhatsAppModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    motif: defaultService,
    creneau: '',
    message: '',
    consent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;
    
    setIsSubmitting(true);
    
    // Build WhatsApp message
    const message = `Bonjour Docteur Franquer,%0A%0AJe viens de votre site et souhaite réserver une consultation.%0A%0A*Nom :* ${formData.name}%0A*Motif :* ${formData.motif || 'Non précisé'}%0A*Créneau souhaité :* ${formData.creneau || 'À définir'}%0A${formData.message ? `*Message :* ${formData.message}` : ''}%0A%0ACordialement,%0A${formData.name}`;
    
    // Open WhatsApp
    const whatsappUrl = `https://wa.me/23793799251?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
      // Reset form
      setFormData({
        name: '',
        motif: '',
        creneau: '',
        message: '',
        consent: false,
      });
    }, 500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto p-0 gap-0">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 text-white">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
                <MessageCircle className="w-6 h-6" />
                Réserver sur WhatsApp
              </DialogTitle>
            </div>
            <p className="text-emerald-50 text-sm mt-2">
              Remplissez ce formulaire pour préparer votre message. Vous serez redirigé vers WhatsApp.
            </p>
          </DialogHeader>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2 text-slate-700">
              <User className="w-4 h-4 text-emerald-500" />
              Votre nom complet *
            </Label>
            <Input
              id="name"
              placeholder="Ex: Marie Dupont"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
            />
          </div>

          {/* Motif Field */}
          <div className="space-y-2">
            <Label htmlFor="motif" className="flex items-center gap-2 text-slate-700">
              <FileText className="w-4 h-4 text-emerald-500" />
              Motif de la consultation
            </Label>
            <Input
              id="motif"
              placeholder="Ex: Renouvellement ordonnance, conseil médical..."
              value={formData.motif}
              onChange={(e) => setFormData({ ...formData, motif: e.target.value })}
              className="border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
            />
          </div>

          {/* Creneau Field */}
          <div className="space-y-2">
            <Label htmlFor="creneau" className="flex items-center gap-2 text-slate-700">
              <Calendar className="w-4 h-4 text-emerald-500" />
              Créneau souhaité
            </Label>
            <Input
              id="creneau"
              placeholder="Ex: Lundi 15 mai, entre 14h et 16h"
              value={formData.creneau}
              onChange={(e) => setFormData({ ...formData, creneau: e.target.value })}
              className="border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
            />
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-slate-700">
              Message complémentaire (optionnel)
            </Label>
            <Textarea
              id="message"
              placeholder="Précisez vos symptômes ou questions..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={3}
              className="border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 resize-none"
            />
          </div>

          {/* Response Time Info */}
          <div className="flex items-center gap-2 p-3 bg-emerald-50 rounded-lg">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span className="text-sm text-emerald-700">
              Réponse garantie sous <strong>2 heures</strong> (horaires ouvrés)
            </span>
          </div>

          {/* Consent Checkbox */}
          <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
            <Checkbox
              id="consent"
              checked={formData.consent}
              onCheckedChange={(checked) => 
                setFormData({ ...formData, consent: checked as boolean })
              }
              className="mt-0.5 border-slate-300 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
            />
            <div className="space-y-1">
              <Label htmlFor="consent" className="text-sm text-slate-600 cursor-pointer">
                J'accepte que le Dr. Franquer me recontacte via WhatsApp et que mes données 
                soient traitées confidentiellement conformément à la déontologie médicale.
              </Label>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Shield className="w-3 h-3" />
                Vos données sont protégées et ne seront jamais partagées.
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!formData.consent || !formData.name || isSubmitting}
            className="w-full btn-whatsapp text-base h-12 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Ouverture de WhatsApp...
              </span>
            ) : (
              <>
                <MessageCircle className="w-5 h-5" />
                📲 Lancer la réservation WhatsApp
              </>
            )}
          </Button>

          <p className="text-center text-xs text-slate-400">
            En cliquant, vous serez redirigé vers WhatsApp avec votre message pré-rempli.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
