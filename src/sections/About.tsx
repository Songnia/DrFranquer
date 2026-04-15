import { Button } from '@/components/ui/button';
import { MessageCircle, GraduationCap, Heart, Shield, Award, MapPin, Mail, Phone } from 'lucide-react';

interface AboutProps {
  onOpenWhatsApp: () => void;
}

const credentials = [
  { icon: Award, label: 'Membre de l\'Ordre des Médecins' },
  { icon: Shield, label: 'Conventionné secteur 1' },
  { icon: GraduationCap, label: 'Diplôme d\'État de Docteur en Médecine' },
  { icon: Heart, label: 'Formation continue régulière' },
];

export function About({ onOpenWhatsApp }: AboutProps) {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Section Header */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100 mb-6">
                <Heart className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-700">À propos de moi</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Le médecin à portée de message
              </h2>
            </div>

            {/* Story Paragraphs */}
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Après avoir obtenu mon diplôme d'État de Docteur en Médecine et effectué mon internat 
                dans les plus grands hôpitaux de Douala, j'ai exercé pendant plus de 15 ans en tant 
                que médecin de famille. Cette expérience m'a permis de comprendre les vrais besoins 
                des patients au quotidien.
              </p>
              <p>
                <strong className="text-slate-900">J'ai créé ce service car j'ai vu trop de patients attendre, stresser, 
                pour des problèmes simples qui pouvaient être résolus en quelques minutes.</strong> La technologie, 
                et WhatsApp en particulier, est un outil formidable pour remettre l'humain au centre 
                de la relation médecin-patient.
              </p>
              <p>
                Ma pratique est guidée par la déontologie médicale : je ne remplace pas une urgence 
                vitale (appelez le 15), mais je suis là pour tous les autres besoins de santé. 
                Chaque consultation est tracée et confidentielle.
              </p>
            </div>

            {/* Credentials */}
            <div className="grid sm:grid-cols-2 gap-3">
              {credentials.map((cred, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <cred.icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{cred.label}</span>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-emerald-500" />
                Douala, Cameroun
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-emerald-500" />
                +237 6 93 79 92 51
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-emerald-500" />
                gfnp13franquer@gmail.com
              </div>
            </div>

            {/* CTA */}
            <Button
              onClick={onOpenWhatsApp}
              className="btn-whatsapp"
            >
              <MessageCircle className="w-5 h-5" />
              Échanger avec moi sur WhatsApp
            </Button>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 lg:p-12">
              {/* Main Stats Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">Dr. Franquer</p>
                    <p className="text-slate-500">Médecin de Famille</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-emerald-600">15+</p>
                    <p className="text-xs text-slate-500">Années d'exp.</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-emerald-600">5000+</p>
                    <p className="text-xs text-slate-500">Patients</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-emerald-600">4.9</p>
                    <p className="text-xs text-slate-500">Note moyenne</p>
                  </div>
                </div>
              </div>

              {/* Philosophy Quote */}
              <div className="bg-emerald-500 rounded-2xl p-6 text-white">
                <Heart className="w-8 h-8 mb-4 opacity-80" />
                <p className="text-lg font-medium leading-relaxed">
                  "La médecine doit s'adapter aux patients, pas l'inverse. 
                  WhatsApp me permet d'être là quand vous en avez besoin."
                </p>
                <p className="text-emerald-100 text-sm mt-4">— Dr. Franquer</p>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-200 rounded-full blur-2xl opacity-50" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal-200 rounded-full blur-2xl opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
