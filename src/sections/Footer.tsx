import { Stethoscope, MessageCircle, Phone, Mail, MapPin, ExternalLink, Heart } from 'lucide-react';

interface FooterProps {
  onOpenWhatsApp: () => void;
}

const services = [
  'Médecine de famille',
  'Conseil médical',
  'Télémédecine',
  'Expertise médicale',
];

const legalLinks = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Politique de confidentialité', href: '#' },
  { label: 'Charte déontologique', href: '#' },
];

export function Footer({ onOpenWhatsApp }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white">Dr. Franquer</p>
                <p className="text-xs text-slate-400">Médecin de Famille</p>
              </div>
            </div>
            <p className="text-slate-400 mb-6 max-w-md">
              Médecine de famille, conseils experts et télémédecine à Douala. 
              Prenez rendez-vous en 2 clics via WhatsApp.
            </p>
            <button
              onClick={onOpenWhatsApp}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 
                       text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Réserver sur WhatsApp
            </button>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services" 
                    className="text-slate-400 hover:text-emerald-400 transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-emerald-500" />
                +237 6 93 79 92 51
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-emerald-500" />
                gfnp13franquer@gmail.com
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-emerald-500" />
                Douala, Cameroun
              </li>
            </ul>

            {/* Hours */}
            <div className="mt-4 p-3 bg-slate-800 rounded-lg">
              <p className="text-xs text-slate-500 mb-1">Horaires de réponse</p>
              <p className="text-sm text-slate-300">Lun-Ven : 9h-18h</p>
              <p className="text-xs text-slate-500 mt-1">Réponse sous 2h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-slate-500 hover:text-emerald-400 transition-colors flex items-center gap-1"
                >
                  {link.label}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-sm text-slate-500">
                © {new Date().getFullYear()} Dr. Franquer. Tous droits réservés.
              </p>
              <p className="text-xs text-slate-600 mt-1 flex items-center justify-center md:justify-end gap-1">
                Fait avec <Heart className="w-3 h-3 text-red-500" /> à Douala
              </p>
            </div>
          </div>

          {/* Emergency Notice */}
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-center">
            <p className="text-sm text-red-400">
              <strong>Urgence vitale ?</strong> Ce service ne remplace pas les urgences. 
              En cas d'urgence, appelez le <strong>15</strong> ou rendez-vous aux urgences.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
