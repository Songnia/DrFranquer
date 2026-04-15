import { Button } from '@/components/ui/button';
import { MessageCircle, Users, Lightbulb, Video, Award, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onOpenWhatsApp: () => void;
}

const services = [
  {
    icon: Users,
    title: 'Médecine de famille',
    description: 'Suivi global de votre santé, prescriptions médicales, arrêts de travail. Le même médecin qui vous connaît, disponible en physique ou à distance.',
    features: [
      'Suivi chronique (diabète, hypertension)',
      'Prescriptions et renouvellements',
      'Arrêts de travail et certificats',
      'Vaccinations et prévention',
    ],
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    icon: Lightbulb,
    title: 'Conseil médical',
    description: 'Pour les petits maux du quotidien. Pas besoin de vous déplacer, obtenez un avis rapide et fiable d\'un médecin qualifié.',
    features: [
      'Symptômes bénins (rhume, grippe)',
      'Conseils nutritionnels',
      'Questions médicamenteuses',
      'Orientation vers spécialiste',
    ],
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Video,
    title: 'Télémédecine',
    description: 'Consultation vidéo sécurisée via WhatsApp ou lien dédié. Idéal pour les suivis réguliers ou les patients isolés à Douala et au-delà.',
    features: [
      'Consultation vidéo HD sécurisée',
      'Partage de documents médicaux',
      'Suivi à distance',
      'Accessibilité 24/7',
    ],
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  {
    icon: Award,
    title: 'Expertise médicale',
    description: 'Seconde opinion, interprétation de bilans sanguins et d\'imagerie, orientation spécialisée. Un regard expert sur votre dossier médical.',
    features: [
      'Analyse de résultats d\'examens',
      'Seconde opinion éclairée',
      'Compte-rendu écrit détaillé',
      'Orientation vers les bons spécialistes',
    ],
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
];

export function Services({ onOpenWhatsApp }: ServicesProps) {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100 mb-6">
            <Award className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">Mes services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Médecine sans friction
          </h2>
          <p className="text-lg text-slate-600">
            Quatre piliers pour répondre à tous vos besoins de santé, 
            avec la simplicité de WhatsApp.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-6 lg:p-8 border border-slate-100 
                         shadow-sm hover:shadow-xl hover:border-emerald-100 
                         transition-all duration-300 overflow-hidden"
            >
              {/* Gradient Accent on Hover */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} 
                             transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl ${service.bgColor} flex items-center justify-center mb-6`}>
                <service.icon className={`w-8 h-8 ${service.iconColor}`} />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 pt-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-sm text-slate-600">
                      <div className={`w-1.5 h-1.5 rounded-full ${service.iconColor.replace('text', 'bg')}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="mt-6 pt-6 border-t border-slate-100">
                <Button
                  onClick={onOpenWhatsApp}
                  variant="ghost"
                  className={`${service.iconColor} hover:bg-opacity-10 p-0 h-auto font-medium
                           flex items-center gap-2 group/btn`}
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuter sur WhatsApp
                  <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center p-8 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl">
          <p className="text-slate-700 mb-4">
            Besoin de plusieurs services ? Discutons-en ensemble.
          </p>
          <Button
            onClick={onOpenWhatsApp}
            className="btn-whatsapp"
          >
            <MessageCircle className="w-5 h-5" />
            Prendre contact sur WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
