import { Button } from '@/components/ui/button';
import { MessageCircle, Check, Clock, Video, FileText, Shield, Sparkles } from 'lucide-react';

interface PricingProps {
  onOpenWhatsApp: () => void;
}

const plans = [
  {
    name: 'Conseil Express',
    icon: Clock,
    duration: '5-10 min',
    price: '4 599',
    currency: 'F',
    description: 'Idéal pour les questions rapides et renouvellements',
    features: [
      'Conseil médical personnalisé',
      'Renouvellement d\'ordonnance',
      'Réponse sous 2h',
      'Message WhatsApp illimité',
    ],
    popular: false,
    color: 'emerald',
  },
  {
    name: 'Télémédecine',
    icon: Video,
    duration: '15 min',
    price: '10 000',
    currency: 'F',
    description: 'Consultation vidéo complète pour un diagnostic à distance',
    features: [
      'Appel vidéo HD sécurisé',
      'Diagnostic complet',
      'Ordonnance si nécessaire',
      'Compte-rendu écrit',
      'Suivi post-consultation',
    ],
    popular: true,
    color: 'emerald',
  },
  {
    name: 'Expertise Médicale',
    icon: FileText,
    duration: '20 min',
    price: '30 000',
    currency: 'F',
    description: 'Analyse approfondie de votre dossier médical',
    features: [
      'Analyse de bilans complets',
      'Seconde opinion expert',
      'Compte-rendu détaillé',
      'Orientation spécialisée',
      'Recommandations personnalisées',
    ],
    popular: false,
    color: 'amber',
  },
];

export function Pricing({ onOpenWhatsApp }: PricingProps) {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100 mb-6">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">Tarifs transparents</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Des prix clairs, sans surprise
          </h2>
          <p className="text-lg text-slate-600">
            La transparence fait partie de ma déontologie. Choisissez le service 
            qui correspond à votre besoin.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-6 lg:p-8 transition-all duration-300
                ${plan.popular 
                  ? 'bg-gradient-to-b from-emerald-500 to-teal-600 text-white shadow-xl scale-105' 
                  : 'bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-emerald-100'
                }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-amber-400 text-amber-900 px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Le plus choisi
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4
                  ${plan.popular ? 'bg-white/20' : `bg-${plan.color}-100`}`}>
                  <plan.icon className={`w-7 h-7 ${plan.popular ? 'text-white' : `text-${plan.color}-600`}`} />
                </div>
                <h3 className={`text-xl font-bold mb-1 ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.popular ? 'text-emerald-100' : 'text-slate-500'}`}>
                  {plan.duration}
                </p>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-lg ${plan.popular ? 'text-emerald-100' : 'text-slate-500'}`}>
                    {plan.currency}
                  </span>
                </div>
                <p className={`text-sm mt-2 ${plan.popular ? 'text-emerald-100' : 'text-slate-500'}`}>
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5
                      ${plan.popular ? 'bg-white/20' : 'bg-emerald-100'}`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-emerald-600'}`} />
                    </div>
                    <span className={`text-sm ${plan.popular ? 'text-emerald-50' : 'text-slate-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                onClick={onOpenWhatsApp}
                className={`w-full ${
                  plan.popular
                    ? 'bg-white text-emerald-600 hover:bg-emerald-50'
                    : 'btn-whatsapp'
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                Réserver sur WhatsApp
              </Button>
            </div>
          ))}
        </div>

        {/* Payment Info */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span className="text-sm text-slate-600">Paiement sécurisé</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full">
            <span className="text-sm font-medium text-orange-600">OM</span>
            <span className="text-sm text-slate-400">|</span>
            <span className="text-sm font-medium text-yellow-600">MOMO</span>
            <span className="text-sm text-slate-600">Mobile Money accepté</span>
          </div>
        </div>

        {/* Note */}
        <div className="mt-8 text-center max-w-2xl mx-auto">
          <p className="text-sm text-slate-500">
            Les tarifs sont conformes à la convention médicale camerounaise. 
            Une facture vous sera envoyée après chaque consultation pour remboursement éventuel.
          </p>
        </div>
      </div>
    </section>
  );
}
