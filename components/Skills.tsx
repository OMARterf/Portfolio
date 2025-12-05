import React from 'react';
import { Brain, TrendingUp, Code, Wrench } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      skills: [
        'PyTorch pour la conception de modèles',
        'Vision Transformer (ViT) et transfer learning',
        'Pipelines ML complets (preprocessing, training, evaluation)',
        'Gestion de datasets et data augmentation',
        "Suivi d'expériences et optimisation d'hyperparamètres"
      ]
    },
    {
      icon: TrendingUp,
      title: 'Finance',
      skills: [
        'Architectures algorithmique automatisé',
        'MetaTrader 5 : API Python et exécution de trades',
        'Extraction et analyse de signaux',
        'Backtesting et simulation de stratégies',
        'Calcul de PnL, pips, scénarios de sortie multiples'
      ]
    },
    {
      icon: Code,
      title: 'Dev & Backend',
      skills: [
        'Python (expert) : data science, backend, automation',
        'FastAPI pour APIs RESTful performantes',
        'PostgreSQL : conception de schémas, requêtes optimisées',
        'Docker pour containerisation',
        'Git/GitHub : versioning, collaboration, CI/CD'
      ]
    },
    {
      icon: Wrench,
      title: 'Outils & Technologies',
      skills: [
        'VS Code : environnement de développement principal',
        'CUDA/GPU pour accélération des entraînements ML',
        'Obsidian pour gestion de connaissances',
        'R/RStudio pour analyse statistique',
        'Cisco Packet Tracer pour réseaux informatiques'
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-center mb-16 text-gray-100">
          <span className="text-[#4F46E5]">Compétences</span> Techniques
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-[#0a0f1e] border border-gray-800 rounded-xl p-6 hover:border-[#4F46E5] transition-all hover:shadow-lg hover:shadow-[#4F46E5]/10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-[#4F46E5]/10 rounded-lg">
                    <Icon className="text-[#4F46E5]" size={24} />
                  </div>
                  <h3 className="text-gray-100">{category.title}</h3>
                </div>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-gray-400 flex items-start gap-2">
                      <span className="text-[#4F46E5] mt-1">▹</span>
                      <span>{skill}</span>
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