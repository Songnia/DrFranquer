import { Stethoscope, MessageSquare, Award, Calendar, Camera } from 'lucide-react';

const galleryItems = [
  {
    icon: Stethoscope,
    title: 'Le Cabinet',
    description: 'Un environnement médical moderne et accueillant à Douala',
    color: 'from-emerald-400 to-teal-500',
    bgPattern: 'radial-gradient(circle at 30% 30%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)',
  },
  {
    icon: MessageSquare,
    title: 'Échanges WhatsApp',
    description: 'Des conversations bienveillantes et professionnelles',
    color: 'from-blue-400 to-cyan-500',
    bgPattern: 'radial-gradient(circle at 70% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
  },
  {
    icon: Award,
    title: 'Diplômes & Certifications',
    description: 'Membre de l\'Ordre des Médecins du Cameroun',
    color: 'from-amber-400 to-orange-500',
    bgPattern: 'radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)',
  },
  {
    icon: Calendar,
    title: 'Disponibilités',
    description: 'Lun-Ven : 9h-18h | Réponse rapide garantie',
    color: 'from-violet-400 to-purple-500',
    bgPattern: 'radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
  },
];

export function Gallery() {
  return (
    <section className="section-padding gradient-medical">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 mb-6">
            <Camera className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-slate-700">Galerie</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Un aperçu de mon univers
          </h2>
          <p className="text-lg text-slate-600">
            Découvrez l'environnement dans lequel je vous accueille, 
            physiquement ou virtuellement.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm 
                         hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              {/* Image Placeholder with Gradient */}
              <div 
                className="aspect-[4/3] relative overflow-hidden"
                style={{ background: item.bgPattern }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10`} />
                
                {/* Center Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${item.color} 
                                  flex items-center justify-center shadow-lg 
                                  transform group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className="w-12 h-12 text-white" />
                  </div>
                </div>

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Ordre des Médecins', value: 'Membre actif' },
            { label: 'Expérience', value: '15+ années' },
            { label: 'Localisation', value: 'Douala, Cameroun' },
            { label: 'Horaires', value: 'Lun-Ven 9h-18h' },
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-4 text-center shadow-sm">
              <p className="text-xs text-slate-500 uppercase tracking-wide">{item.label}</p>
              <p className="font-semibold text-slate-900 mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
