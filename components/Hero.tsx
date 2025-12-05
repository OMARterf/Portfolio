import React from 'react';
import { Download, ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-gray-100">
                Omar — Ingénieur Informatique &{' '}
                <span className="text-[#4F46E5]">AI/FinTech Developer</span>
              </h1>
              <p className="text-xl text-gray-300">
                Machine Learning • Trading Algorithmique • Systèmes Distribués • Optimisation Quantitative
              </p>
            </div>

            <p className="text-gray-400">
              Étudiant ingénieur à l{"'"}ENSA de Tanger, je me spécialise dans l{"'"}intelligence artificielle appliquée à la finance. 
              Je développe des modèles ML robustes, des systèmes de trading automatisé et des architectures data optimisées pour 
              l{"'"}exécution en temps réel. Mon expertise couvre la conception de pipelines expérimentaux, l{"'"}analyse quantitative 
              et la construction de solutions backend performantes.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-[#4F46E5] text-white px-6 py-3 rounded-full hover:bg-[#6366F1] transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#4F46E5]/50"
              >
                <Download size={20} />
                Download CV
              </a>
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 border border-[#4F46E5] text-[#4F46E5] px-6 py-3 rounded-full hover:bg-[#4F46E5] hover:text-white transition-all hover:scale-105"
              >
                Voir mes projets
                <ChevronDown size={20} />
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1752859951149-7d3fc700a7ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHRlY2h8ZW58MXx8fHwxNzY0OTI1ODE2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Omar - Ingénieur IA et FinTech"
                className="w-full max-w-md aspect-square object-cover rounded-xl border-4 border-[#4F46E5] shadow-2xl shadow-[#4F46E5]/20"
              />
              <div className="absolute -inset-4 bg-gradient-to-r from-[#4F46E5]/20 to-[#6366F1]/20 rounded-xl -z-10 blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
