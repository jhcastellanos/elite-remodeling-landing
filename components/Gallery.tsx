"use client";

import { useState } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Remodelación de Cocina Moderna",
    category: "Cocina",
    image: "https://images.unsplash.com/photo-1556912167-f556f1f39faa?w=800&q=80",
  },
  {
    title: "Baño de Lujo",
    category: "Baño",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
  },
  {
    title: "Instalación de Pisos de Madera",
    category: "Pisos",
    image: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=800&q=80",
  },
  {
    title: "Sala de Estar Renovada",
    category: "Sala",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
  },
  {
    title: "Pintura Exterior Profesional",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
  },
  {
    title: "Gabinetes Personalizados",
    category: "Carpintería",
    image: "https://images.unsplash.com/photo-1565183928294-7d22f2a0d2a0?w=800&q=80",
  },
];

const categories = ["Todos", "Cocina", "Baño", "Pisos", "Sala", "Exterior", "Carpintería"];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const filteredProjects = selectedCategory === "Todos"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="galeria" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Galería de Proyectos
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Algunos de nuestros trabajos más recientes
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100 shadow"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-80 bg-gray-200">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block bg-primary-600 px-3 py-1 rounded-full text-sm font-medium mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
