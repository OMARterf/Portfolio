import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Projects() {
  const projects = [
    {
      name: 'A2SA — Autonomous Algorithmic Strategy Architecture',
      role: 'Architecte & Développeur Principal',
      description: 'Système de trading algorithmique local intégrant machine learning, analyse technique et gestion du risque pour générer des rendements constants.',
      features: [
        'Pipeline ML complet pour prédiction de mouvements de prix',
        'Extraction et engineering de features financières avancées',
        'Système de backtesting robuste avec simulation de slippage',
        'Gestion dynamique du risque et dimensionnement des positions',
        'Objectif : 2–4% de rendement mensuel avec drawdown contrôlé'
      ],
      stack: 'Python, PyTorch, MetaTrader 5, PostgreSQL, Docker',
      image: 'https://images.unsplash.com/photo-1761587941453-bd1790225d52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaW5nJTIwY2hhcnRzJTIwZmluYW5jZXxlbnwxfHx8fDE3NjQ5MjU4MTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'EchoTrade — Telegram Signal Analysis & Evaluation',
      role: 'Développeur Full-Stack',
      description: "Plateforme d'extraction et d'évaluation des signaux de trading Telegram, permettant d'analyser la performance réelle des fournisseurs de signaux.",
      features: [
        'Extraction automatisée de messages depuis canaux Telegram',
        'Détection et parsing intelligent de trades (entry, SL, TP)',
        'Calcul précis de PnL et pips pour chaque signal',
        'Simulation de scénarios de sortie multiples',
        'Visualisations graphiques des performances historiques'
      ],
      stack: 'Python, Telethon API, Pandas, FastAPI, PostgreSQL',
      image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGNvZGV8ZW58MXx8fHwxNzY0OTI1ODE3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Pope — Real-time Execution Engine',
      role: 'Développeur Backend',
      description: "Moteur d'exécution temps réel connecté à MetaTrader 5, permettant l'automatisation complète des signaux de trading avec gestion d'erreurs robuste.",
      features: [
        'Connexion temps réel avec MetaTrader 5 via API Python',
        'Exécution automatique de trades selon signaux entrants',
        'Gestion complète des erreurs et retry logic',
        'Logging détaillé et monitoring des performances',
        'Validation des conditions de marché avant exécution'
      ],
      stack: 'Python, MetaTrader5 API, FastAPI, Redis, Docker',
      image: 'https://images.unsplash.com/photo-1640552421163-5a8e34827550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWl0JTIwYm9hcmQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NDkxMTg4Nnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'BTC ML Mini-Project',
      role: 'Data Scientist',
      description: 'Projet de prédiction du prix Bitcoin utilisant des features techniques et fondamentales avec split rigoureux train/validation/test.',
      features: [
        'Dataset multi-features : prix, volumes, indicateurs techniques',
        'Target : prédiction du return sur période future',
        'Split temporel strict (train/val/test) pour éviter data leakage',
        'Comparaison de modèles ML (Random Forest, XGBoost, LSTM)',
        'Évaluation avec métriques financières (Sharpe, max drawdown)'
      ],
      stack: 'Python, PyTorch, Scikit-learn, Pandas, Matplotlib',
      image: 'https://images.unsplash.com/photo-1659010878130-ae8b703bd3ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXRjb2luJTIwY3J5cHRvY3VycmVuY3l8ZW58MXx8fHwxNzY0OTI1ODE4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 bg-[#0a0f1e]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-center mb-16 text-gray-100">
          Projets <span className="text-[#4F46E5]">Phares</span>
        </h2>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#020617] border border-gray-800 rounded-xl overflow-hidden hover:border-[#4F46E5] transition-all hover:shadow-xl hover:shadow-[#4F46E5]/10"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-8 space-y-4">
                  <div>
                    <h3 className="text-gray-100 mb-2">{project.name}</h3>
                    <p className="text-[#4F46E5] text-sm mb-3">{project.role}</p>
                    <p className="text-gray-400">{project.description}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-2">Points clés :</p>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-sm text-gray-400 flex items-start gap-2">
                          <span className="text-[#4F46E5] mt-0.5">▹</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Stack :</p>
                    <p className="text-sm text-gray-300">{project.stack}</p>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-sm text-[#4F46E5] hover:text-[#6366F1] transition-colors"
                    >
                      <Github size={18} />
                      GitHub
                    </a>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-sm text-[#4F46E5] hover:text-[#6366F1] transition-colors"
                    >
                      <ExternalLink size={18} />
                      Plus d{"'"}infos
                    </a>
                  </div>
                </div>

                <div className="p-8 flex items-center justify-center bg-[#0a0f1e]">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.name}
                    className="w-full h-64 object-cover rounded-lg border-4 border-[#4F46E5]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}