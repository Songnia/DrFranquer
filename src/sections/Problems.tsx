import { Button } from '@/components/ui/button';
import { MessageCircle, PhoneOff, CalendarX, Plane, AlertCircle } from 'lucide-react';

interface ProblemsProps {
  onOpenWhatsApp: () => void;
}

const problems = [
  {
    icon: PhoneOff,
    title: 'Vous perdez 30 min au téléphone',
    description: 'Pour un simple renouvellement d\'ordonnance ou une question rapide, l\'attente au téléphone devient un calvaire.',
    highlight: '30 min d\'attente',
    cta: 'Résoudre ce problème',
  },
  {
    icon: AlertCircle,
    title: 'Une question médicale anodine',
    description: 'Vous avez un symptôme léger mais ne voulez pas encombrer les urgences ni attendre des heures.',
    highlight: 'Pas besoin des urgences',
    cta: 'Obtenir un conseil rapide',
  },
  {
    icon: CalendarX,
    title: 'Votre médecin n\'a pas de créneau',
    description: 'Les rendez-vous sont complets pour les 3 prochaines semaines. Vous avez besoin d\'une réponse plus vite.',
    highlight: '3 semaines d\'attente',
    cta: 'Trouver un créneau rapide',
  },
  {
    icon: Plane,
    title: 'Vous êtes en déplacement ou à l\'étranger',
    description: 'Besoin d\'un avis médical rapide alors que vous n\'êtes pas chez vous, sans pouvoir vous déplacer.',
    highlight: 'À distance',
    cta: 'Consulter à distance',
  },
];

export function Problems({ onOpenWhatsApp }: ProblemsProps) {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-100 mb-6">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium text-red-700">Les frustrations du quotidien</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Ces 4 situations vous parlent ?
          </h2>
          <p className="text-lg text-slate-600">
            La médecine traditionnelle crée des obstacles. Mon service WhatsApp les élimine.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative bg-slate-50 rounded-2xl p-6 lg:p-8 border border-slate-100 
                         hover:bg-white hover:shadow-xl hover:border-emerald-100 
                         transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-red-100 flex items-center justify-center mb-5 
                            group-hover:bg-emerald-100 transition-colors duration-300">
                <problem.icon className="w-7 h-7 text-red-500 group-hover:text-emerald-600 transition-colors" />
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div className="inline-flex items-center px-3 py-1 bg-red-50 rounded-full text-xs font-medium text-red-600">
                  {problem.highlight}
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {problem.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {problem.description}
                </p>
              </div>

              {/* CTA */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <Button
                  onClick={onOpenWhatsApp}
                  variant="ghost"
                  className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 p-0 h-auto font-medium
                           flex items-center gap-2 group/btn"
                >
                  <MessageCircle className="w-4 h-4" />
                  {problem.cta}
                  <svg 
                    className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </div>

              {/* Hover Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full blur-2xl 
                            opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 mb-4">Vous reconnaissez l'une de ces situations ?</p>
          <Button
            onClick={onOpenWhatsApp}
            className="btn-whatsapp"
          >
            <MessageCircle className="w-5 h-5" />
            Discutons de votre situation sur WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
