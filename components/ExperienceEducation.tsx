import React from 'react';
import { GraduationCap, Briefcase, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ExperienceEducation() {
  const education = [
    {
      title: 'Cycle Ingénieur Informatique',
      institution: 'ENSA Tanger',
      period: '2023 - Présent',
      description: 'Spécialisation en Intelligence Artificielle et FinTech. Formation approfondie en machine learning, systèmes distribués, et développement logiciel.',
      details: [
        'Cours avancés : ML, Deep Learning, Analyse de données',
        'TP réseaux informatiques (Cisco, protocoles TCP/IP)',
        'Bases de données relationnelles et NoSQL',
        'Programmation assembleur et architecture des ordinateurs',
        'Électronique numérique et systèmes embarqués'
      ]
    },
    {
      title: 'Classes Préparatoires aux Grandes Écoles',
      institution: 'CPGE - Filière Scientifique',
      period: '2021 - 2023',
      description: 'Formation intensive en mathématiques, physique et informatique, développant rigueur analytique et capacités de résolution de problèmes complexes.',
      details: [
        'Mathématiques avancées : algèbre linéaire, analyse, probabilités',
        'Physique théorique et expérimentale',
        'Algorithmique et structures de données',
        'Méthodes de travail intensives et exigeantes',
        "Préparation aux concours d'écoles d'ingénieurs"
      ]
    }
  ];

  const experience = [
    {
      title: 'Projets Personnels IA & Trading',
      organization: 'Développement Autonome',
      period: '2025 - Présent',
      description: 'Conception et développement de systèmes de trading algorithmique complets intégrant machine learning et exécution automatisée.',
      details: [
        'A2SA : architecture de trading algorithmique avec ML',
        'EchoTrade : analyse et évaluation de signaux Telegram',
        "PommePomme : moteur d'exécution temps réel MT5",
        'Construction de datasets de trading multi-sources',
        'Pipelines expérimentaux ML avec PyTorch'
      ]
    },
    {
      title: "Stage en Développement ERP avec IA",
      organization: 'EXPERTRESOURCES',
      period: 'Juillet - Août 2024',
      description: "Stage au sein d'une entreprise spécialisée dans l'implémentation de solutions ERP au Maroc, en France et en Angleterre.",
      details: [
        "Création d'un système ERP intégrant l'intelligence artificielle",
        'Développement de modules de prédiction basés sur ML',
        "Analyse de données avancée pour l'aide à la décision",
        'Gestion prédictive des problèmes futurs',
        "Optimisation des processus d'entreprise avec l'IA"
      ]
    },
    {
      title: 'Projets Académiques',
      organization: 'ENSA Tanger',
      period: '2023 - Présent',
      description: "Réalisation de projets techniques dans divers domaines de l'informatique et de l'ingénierie.",
      details: [
        'Conception de réseaux informatiques avec Cisco Packet Tracer',
        "Développement d'applications de gestion de bases de données",
        'Programmation assembleur : manipulation registres, mémoire',
        "Projets d'électronique numérique et circuits",
        'Analyse statistique avec R/RStudio'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-center mb-16 text-gray-100">
          <span className="text-[#4F46E5]">Parcours</span> & Formation
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-[#4F46E5]/10 rounded-lg">
                <GraduationCap className="text-[#4F46E5]" size={28} />
              </div>
              <h3 className="text-gray-100">Formation</h3>
            </div>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-[#4F46E5]/30">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-[#4F46E5] rounded-full"></div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-sm text-gray-500">
                      <Calendar size={16} className="mt-0.5" />
                      <span>{edu.period}</span>
                    </div>
                    <h4 className="text-gray-100">{edu.title}</h4>
                    <p className="text-[#4F46E5]">{edu.institution}</p>
                    <p className="text-gray-400 text-sm">{edu.description}</p>
                    <ul className="space-y-1 mt-3">
                      {edu.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="text-sm text-gray-500 flex items-start gap-2">
                          <span className="text-[#4F46E5] mt-0.5">▹</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1553678324-f84674bd7b24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NDgzNTY0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="ENSA Tanger"
                className="w-32 h-32 object-cover rounded-lg border-4 border-[#4F46E5]"
              />
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-[#4F46E5]/10 rounded-lg">
                <Briefcase className="text-[#4F46E5]" size={28} />
              </div>
              <h3 className="text-gray-100">Expérience</h3>
            </div>

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-[#4F46E5]/30">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-[#4F46E5] rounded-full"></div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-sm text-gray-500">
                      <Calendar size={16} className="mt-0.5" />
                      <span>{exp.period}</span>
                    </div>
                    <h4 className="text-gray-100">{exp.title}</h4>
                    <p className="text-[#4F46E5]">{exp.organization}</p>
                    <p className="text-gray-400 text-sm">{exp.description}</p>
                    <ul className="space-y-1 mt-3">
                      {exp.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="text-sm text-gray-500 flex items-start gap-2">
                          <span className="text-[#4F46E5] mt-0.5">▹</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}