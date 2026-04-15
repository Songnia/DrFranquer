import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle, ArrowRight, FileText, Stethoscope, Video, ClipboardCheck } from 'lucide-react';

interface SolutionsProps {
  onOpenWhatsApp: () => void;
}

const solutions = [
  {
    need: 'Renouvellement ordonnance',
    solution: 'Appel de 5 min, ordonnance envoyée par WhatsApp',
    duration: '5 min',
    price: '4 599 F',
    icon: FileText,
  },
  {
    need: 'Symptôme banal (rhume, allergie)',
    solution: 'Conseil médical personnalisé et recommandations',
    duration: '10 min',
    price: '4 599 F',
    icon: Stethoscope,
  },
  {
    need: 'Suivi ou consultation vidéo',
    solution: 'Télémédecine sécurisée par WhatsApp ou lien dédié',
    duration: '15 min',
    price: '10 000 F',
    icon: Video,
  },
  {
    need: 'Avis sur résultats d\'analyse',
    solution: 'Expertise médicale avec compte-rendu écrit',
    duration: '20 min',
    price: '30 000 F',
    icon: ClipboardCheck,
  },
];

const steps = [
  {
    number: '1',
    title: 'Cliquez',
    description: 'Sur le bouton WhatsApp, remplissez le formulaire rapide',
  },
  {
    number: '2',
    title: 'Écrivez',
    description: 'Votre message est pré-rempli, envoyez-le sur WhatsApp',
  },
  {
    number: '3',
    title: 'Consultez',
    description: 'Recevez une réponse sous 2h et planifiez votre appel',
  },
];

export function Solutions({ onOpenWhatsApp }: SolutionsProps) {
  return (
    <section className="section-padding gradient-medical">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full mb-6">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">Comment ça marche ?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Votre besoin → Ma solution
          </h2>
          <p className="text-lg text-slate-600">
            Un tableau simple pour trouver immédiatement la réponse à votre problème.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100 h-full">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center 
                              text-xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden sm:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-emerald-400" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Solutions Table */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-6 lg:p-8 bg-gradient-to-r from-emerald-500 to-teal-500">
            <h3 className="text-xl font-bold text-white text-center">
              Choisissez votre service
            </h3>
          </div>
          
          <div className="divide-y divide-slate-100">
            {solutions.map((item, index) => (
              <div
                key={index}
                className="p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 
                         hover:bg-slate-50 transition-colors"
              >
                {/* Icon & Need */}
                <div className="flex items-start gap-4 lg:w-1/3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{item.need}</p>
                    <p className="text-sm text-slate-500">{item.duration}</p>
                  </div>
                </div>

                {/* Solution */}
                <div className="lg:w-1/3">
                  <p className="text-slate-700">{item.solution}</p>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between lg:justify-end gap-4 lg:w-1/3">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-emerald-600">{item.price}</p>
                  </div>
                  <Button
                    onClick={onOpenWhatsApp}
                    className="btn-whatsapp text-sm px-4 py-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Réserver
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Note */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            Tous les tarifs sont transparents. Paiement sécurisé via OM et MOMO.
          </p>
        </div>
      </div>
    </section>
  );
}
