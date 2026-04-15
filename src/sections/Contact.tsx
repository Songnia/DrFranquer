import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { MessageCircle, HelpCircle, Mail, Phone, MapPin, Send, Shield } from 'lucide-react';

interface ContactProps {
  onOpenWhatsApp: () => void;
}

export function Contact({ onOpenWhatsApp }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent || !formData.name) return;

    // Build WhatsApp message
    const whatsappMessage = `Bonjour Docteur Franquer,%0A%0AJ'ai une question avant de réserver :%0A%0A*Nom :* ${formData.name}%0A*Email :* ${formData.email}%0A*Message :* ${formData.message}%0A%0AMerci de votre réponse.`;
    
    // Open WhatsApp
    const whatsappUrl = `https://wa.me/23793799251?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="section-padding gradient-medical">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 mb-6">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-slate-700">Une question ?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Contactez-moi avant de réserver
          </h2>
          <p className="text-lg text-slate-600">
            Remplissez ce formulaire pour préparer votre message. 
            Je vous répondrai directement sur WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-6 lg:p-8 border border-slate-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="contact-name" className="flex items-center gap-2 text-slate-700">
                  Votre nom complet *
                </Label>
                <Input
                  id="contact-name"
                  placeholder="Ex: Marie Dupont"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-slate-700">
                  Votre email (optionnel)
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="Ex: marie@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message" className="text-slate-700">
                  Votre message *
                </Label>
                <Textarea
                  id="contact-message"
                  placeholder="Décrivez votre question ou préoccupation..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  className="border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 resize-none"
                />
              </div>

              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                <Checkbox
                  id="contact-consent"
                  checked={formData.consent}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, consent: checked as boolean })
                  }
                  className="mt-0.5 border-slate-300 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                />
                <Label htmlFor="contact-consent" className="text-sm text-slate-600 cursor-pointer">
                  J'accepte que le Dr. Franquer me recontacte via WhatsApp et que mes données 
                  soient traitées confidentiellement.
                </Label>
              </div>

              <Button
                type="submit"
                disabled={!formData.consent || !formData.name || !formData.message}
                className="w-full btn-whatsapp h-12 text-base disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
                Envoyer & Ouvrir WhatsApp
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Informations de contact
              </h3>
              <p className="text-slate-600 mb-6">
                N'hésitez pas à me contacter pour toute question. Je vous répondrai 
                dans les plus brefs délais sur WhatsApp.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">WhatsApp / Téléphone</p>
                  <p className="font-semibold text-slate-900">+237 6 93 79 92 51</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-semibold text-slate-900">gfnp13franquer@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Localisation</p>
                  <p className="font-semibold text-slate-900">Douala, Cameroun</p>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-emerald-500 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-6 h-6" />
                <h4 className="font-bold">Horaires de réponse</h4>
              </div>
              <p className="text-emerald-100">
                Lundi - Vendredi : 9h - 18h
              </p>
              <p className="text-emerald-100">
                Réponse garantie sous 2 heures (horaires ouvrés)
              </p>
              <div className="mt-4 pt-4 border-t border-emerald-400">
                <p className="text-sm">
                  <strong>Urgence vitale ?</strong> Appelez le 15 ou les urgences.
                </p>
              </div>
            </div>

            {/* Direct WhatsApp CTA */}
            <Button
              onClick={onOpenWhatsApp}
              className="w-full btn-whatsapp"
            >
              <MessageCircle className="w-5 h-5" />
              Réserver directement sur WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
