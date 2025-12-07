"use client";

import { MapPin, Phone, Mail } from "lucide-react";

const cities = [
  "Miami",
  "Fort Lauderdale",
  "Boca Ratón",
  "Delray Beach",
  "West Palm Beach",
  "Lake Worth",
  "Boynton Beach",
  "Jupiter",
  "Stuart",
  "Port St. Lucie",
];

export default function Coverage() {
  return (
    <section id="cobertura" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Área de Cobertura
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ofrecemos nuestros servicios profesionales de remodelación en todo
            el sur y costa este de Florida
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map/Info Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex items-center space-x-3 mb-6">
              <MapPin className="w-8 h-8 text-accent-400" />
              <h3 className="text-2xl font-bold">Base de Operaciones</h3>
            </div>
            
            <div className="space-y-4 mb-8">
              <p className="text-lg text-gray-300">
                Ubicados estratégicamente en <span className="font-semibold text-white">West Palm Beach</span>,
                ofrecemos servicios de remodelación desde Miami hasta Port St. Lucie.
              </p>
              
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold mb-1">Teléfono</div>
                  <a href="tel:+15615550100" className="text-gray-300 hover:text-white transition-colors">
                    +1 (561) 555-0100
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold mb-1">Email</div>
                  <a href="mailto:info@eliteremodeling.com" className="text-gray-300 hover:text-white transition-colors">
                    info@eliteremodeling.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl p-6">
              <h4 className="text-xl font-bold mb-2">Radio de Servicio</h4>
              <p className="text-lg">
                Aproximadamente 100 millas desde West Palm Beach
              </p>
            </div>
          </div>

          {/* Cities List */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Ciudades que Servimos</h3>
            <div className="grid grid-cols-2 gap-4">
              {cities.map((city, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-accent-400 flex-shrink-0" />
                    <span className="font-medium">{city}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-accent-500/20 border border-accent-500/30 rounded-xl p-6">
              <p className="text-lg">
                <span className="font-semibold">¿Tu ciudad no está en la lista?</span>
                <br />
                ¡Contáctanos! Evaluamos solicitudes para áreas cercanas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
