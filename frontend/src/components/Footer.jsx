import React from 'react';
import { Radio, Heart, Globe, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-yellow-400 p-2 rounded-lg">
                <Radio className="h-6 w-6 text-blue-900" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Radio Tele Potencia</h3>
                <p className="text-yellow-400 text-sm">International</p>
              </div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Llevando luz y esperanza al mundo a través de la música, 
              la palabra y la comunicación cristiana.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold flex items-center space-x-2">
              <Globe className="h-5 w-5 text-yellow-400" />
              <span>Enlaces Rápidos</span>
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/radio" className="text-blue-100 hover:text-yellow-400 transition-colors duration-200">
                  Radio en Vivo
                </a>
              </li>
              <li>
                <a href="/tv" className="text-blue-100 hover:text-yellow-400 transition-colors duration-200">
                  Televisión en Vivo
                </a>
              </li>
              <li>
                <a href="/mision" className="text-blue-100 hover:text-yellow-400 transition-colors duration-200">
                  Misión & Visión
                </a>
              </li>
              <li>
                <a href="/noticias" className="text-blue-100 hover:text-yellow-400 transition-colors duration-200">
                  Noticias Cristianas
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold flex items-center space-x-2">
              <Heart className="h-5 w-5 text-yellow-400" />
              <span>Contacto</span>
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-yellow-400" />
                <span className="text-blue-100">info@radiotelePotencia.org</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-yellow-400" />
                <span className="text-blue-100">+1 (555) 123-4567</span>
              </div>
            </div>
            <div className="pt-4">
              <p className="text-xs text-blue-200 italic">
                "Llevando el mensaje de Cristo a todas las naciones"
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-800 mt-8 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            <p className="text-sm text-blue-200">
              © 2024 Radio Tele Potencia International. Todos los derechos reservados.
            </p>
            <p className="text-sm text-yellow-400 font-medium">
              Impactando vidas con fe y esperanza
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;