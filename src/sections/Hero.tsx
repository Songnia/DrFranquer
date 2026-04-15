import { Button } from '@/components/ui/button';
import { MessageCircle, Shield, Clock, MapPin, CheckCircle, Stethoscope } from 'lucide-react';

interface HeroProps {
  onOpenWhatsApp: () => void;
}

export function Hero({ onOpenWhatsApp }: HeroProps) {
  return (
    <section className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-100 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 min-h-screen flex items-center">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center w-full">
          {/* Left Content */}
          <div className="order-1 space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-emerald-100 shadow-sm">
              <Stethoscope className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-slate-700">Dr. Franquer</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full" />
              <span className="text-sm text-slate-500">Médecin de Famille</span>
            </div>

            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Prenez rendez-vous{' '}
                <span className="text-gradient">en 2 clics</span>
                <br />
                <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-700">
                  Consultez par WhatsApp
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0">
                Médecine de famille, conseils experts et télémédecine. 
                Sans attente, où que vous soyez à <span className="font-semibold text-emerald-600">Douala</span>.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <div className="badge-trust">
                <Shield className="w-3.5 h-3.5" />
                Consultation sécurisée
              </div>
              <div className="badge-trust">
                <Clock className="w-3.5 h-3.5" />
                Réponse sous 2h
              </div>
              <div className="badge-trust">
                <MapPin className="w-3.5 h-3.5" />
                Douala & partout
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={onOpenWhatsApp}
                className="btn-whatsapp text-lg px-8 py-4 h-auto"
              >
                <MessageCircle className="w-5 h-5" />
                📅 Réserver mon appel WhatsApp
              </Button>
              <a
                href="#services"
                className="btn-whatsapp-outline text-lg px-8 py-4"
              >
                Découvrir les services
              </a>
            </div>

            {/* Quick Benefits */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Ordonnances en ligne</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Conseil médical rapide</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Expertise à distance</span>
              </div>
            </div>
          </div>

          {/* Right Content - Doctor Image Card */}
          <div className="order-2 relative mt-2 w-full max-w-md mx-auto lg:mt-0 lg:max-w-none lg:mx-0">
            <div className="relative">
              {/* Main Card */}
              <div className="bg-white rounded-3xl shadow-2xl p-2 overflow-hidden">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-50 relative">
                  {/* Doctor Image */}
                  <img 
                    src="/images/doctor-portrait.png" 
                    alt="Dr. Franquer - Médecin de Famille à Douala"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  
                  {/* Overlay Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white/95 to-transparent p-6 pt-12">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">15+ ans d'expérience</p>
                          <p className="text-sm text-slate-500">En médecine de famille</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                          <Shield className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">Membre de l'Ordre</p>
                          <p className="text-sm text-slate-500">Des Médecins du Cameroun</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">5000+</p>
                    <p className="text-sm text-slate-500">Consultations WhatsApp</p>
                  </div>
                </div>
              </div>

              {/* Floating Rating Card */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <span className="font-bold text-slate-800">4.9/5</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Basé sur 200+ avis</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-slate-400">
        <span className="text-xs">Découvrir</span>
        <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-slate-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
