"use client";

import { Hammer, PaintBucket, Wrench, Ruler, Droplets, Sparkles } from "lucide-react";

const services = [
  {
    icon: PaintBucket,
    title: "Pintura & Paredes",
    description: "Instalación y reparación de drywall, texturizado, y pintura interior/exterior profesional.",
    features: ["Drywall", "Texturizado", "Pintura Interior", "Pintura Exterior"],
  },
  {
    icon: Ruler,
    title: "Pisos",
    description: "Instalación de todo tipo de pisos: madera, laminado, vinilo, cerámica y más.",
    features: ["Pisos de Madera", "Laminado", "Vinilo", "Cerámica"],
  },
  {
    icon: Droplets,
    title: "Plomería",
    description: "Servicios completos de plomería para remodelaciones de cocinas y baños.",
    features: ["Instalación", "Reparación", "Reemplazo", "Mantenimiento"],
  },
  {
    icon: Hammer,
    title: "Remodelación General",
    description: "Renovaciones completas de cocinas, baños, y espacios interiores.",
    features: ["Cocinas", "Baños", "Salas", "Habitaciones"],
  },
  {
    icon: Wrench,
    title: "Carpintería",
    description: "Instalación de gabinetes, molduras, puertas y trabajos personalizados en madera.",
    features: ["Gabinetes", "Molduras", "Puertas", "Closets"],
  },
  {
    icon: Sparkles,
    title: "Acabados Personalizados",
    description: "Detalles finales que hacen la diferencia en tu proyecto de remodelación.",
    features: ["Iluminación", "Accesorios", "Detalles", "Decoración"],
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios de remodelación y construcción
            para transformar tu hogar
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-primary-500 to-accent-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <svg
                        className="w-5 h-5 text-primary-600 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
