"use client";

import { Award, Users, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Calidad Garantizada",
    description: "Más de 15 años de experiencia en remodelación y construcción con los más altos estándares de calidad.",
  },
  {
    icon: Users,
    title: "Equipo Profesional",
    description: "Contratistas licenciados y asegurados con amplia experiencia en todo tipo de proyectos.",
  },
  {
    icon: Clock,
    title: "Puntualidad",
    description: "Respetamos tu tiempo. Completamos proyectos en el plazo acordado sin comprometer la calidad.",
  },
  {
    icon: Shield,
    title: "100% Asegurado",
    description: "Protegemos tu inversión con seguro completo de responsabilidad civil y compensación laboral.",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              ¿Por Qué Elegirnos?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Somos una empresa familiar con más de 15 años transformando hogares en
              el sur de Florida. Nuestra pasión es convertir tu visión en realidad,
              ofreciendo servicios de remodelación de la más alta calidad.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Nos especializamos en proyectos residenciales, desde pequeñas
              reparaciones hasta remodelaciones completas. Cada proyecto es único
              y lo tratamos con el cuidado y atención que merece.
            </p>
            
            {/* Features List */}
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-primary-500 to-accent-500 p-3 rounded-lg flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Image/Stats */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8 text-white">
              <h3 className="text-3xl font-bold mb-8">Nuestro Compromiso</h3>
              
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl font-bold mb-2">500+</div>
                  <div className="text-lg">Proyectos Completados</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl font-bold mb-2">15+</div>
                  <div className="text-lg">Años de Experiencia</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl font-bold mb-2">100%</div>
                  <div className="text-lg">Clientes Satisfechos</div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                <p className="text-lg italic">
                  "La satisfacción de nuestros clientes es nuestra mayor recompensa.
                  Cada proyecto es una oportunidad para demostrar nuestro compromiso
                  con la excelencia."
                </p>
                <p className="mt-4 font-semibold">- Elite Remodeling Team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
