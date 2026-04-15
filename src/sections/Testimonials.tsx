import { Star, Quote, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TestimonialsProps {
  onOpenWhatsApp: () => void;
}

const testimonials = [
  {
    name: 'Sophie M.',
    role: 'Patient depuis 2023',
    avatar: 'SM',
    rating: 5,
    text: "J'ai envoyé un message à 9h du matin, et à 9h15 j'avais mon ordonnance sur mon téléphone. Incroyable ! Le Dr. Franquer est réactif et professionnel. Cela m'a évité une demi-journée d'attente au cabinet.",
    highlight: 'Ordonnance en 15 min',
  },
  {
    name: 'Thomas L.',
    role: 'Patient depuis 2024',
    avatar: 'TL',
    rating: 5,
    text: "Le Dr. m'a rassuré sur des symptômes qui m'inquiétaient. Grâce à son conseil rapide, j'ai évité une nuit aux urgences pour quelque chose de bénin. Un vrai soulagement !",
    highlight: 'Conseil rassurant',
  },
  {
    name: 'Dr. R.',
    role: 'Confrère médecin',
    avatar: 'DR',
    rating: 5,
    text: "Expertise claire et rapide sur une analyse sanguine complexe d'un patient que je suivais. Le Dr. Franquer a apporté un regard pertinent qui a permis d'orienter au mieux le traitement.",
    highlight: 'Expertise reconnue',
  },
  {
    name: 'Marie K.',
    role: 'Patient depuis 2023',
    avatar: 'MK',
    rating: 5,
    text: "En déplacement à Yaoundé, j'ai pu consulter le Dr. Franquer à distance pour un problème de santé urgent. La télémédecine par WhatsApp est une révolution !",
    highlight: 'Télémédecine efficace',
  },
  {
    name: 'Jean-Pierre N.',
    role: 'Patient depuis 2024',
    avatar: 'JN',
    rating: 5,
    text: "Suivi régulier de mon diabète par WhatsApp. Le Dr. est toujours disponible pour répondre à mes questions et ajuster mon traitement. Un accompagnement de qualité.",
    highlight: 'Suivi chronique',
  },
  {
    name: 'Aïcha B.',
    role: 'Patient depuis 2023',
    avatar: 'AB',
    rating: 5,
    text: "J'apprécie la transparence des tarifs et la simplicité du processus. Plus besoin de chercher du petit change, le paiement mobile est fluide et sécurisé.",
    highlight: 'Paiement facile',
  },
];

export function Testimonials({ onOpenWhatsApp }: TestimonialsProps) {
  return (
    <section className="section-padding gradient-medical">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 mb-6">
            <Quote className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-slate-700">Témoignages</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Ils m'ont écrit sur WhatsApp
          </h2>
          <p className="text-lg text-slate-600">
            Voici ce que mes patients pensent de cette nouvelle façon de consulter.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 
                         hover:shadow-lg hover:border-emerald-100 transition-all duration-300"
            >
              {/* Highlight Badge */}
              <div className="inline-flex items-center px-3 py-1 bg-emerald-50 rounded-full text-xs font-medium text-emerald-600 mb-4">
                {testimonial.highlight}
              </div>

              {/* Quote */}
              <div className="relative mb-6">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-emerald-100" />
                <p className="text-slate-700 leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 
                              flex items-center justify-center text-white font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
                {/* Rating */}
                <div className="flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '5000+', label: 'Consultations' },
            { value: '4.9/5', label: 'Note moyenne' },
            { value: '2h', label: 'Temps de réponse' },
            { value: '98%', label: 'Satisfaction' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-sm">
              <p className="text-3xl font-bold text-emerald-600">{stat.value}</p>
              <p className="text-sm text-slate-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button
            onClick={onOpenWhatsApp}
            className="btn-whatsapp"
          >
            <MessageCircle className="w-5 h-5" />
            Rejoignez les patients satisfaits
          </Button>
        </div>
      </div>
    </section>
  );
}
