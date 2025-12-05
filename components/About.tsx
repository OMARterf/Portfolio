import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-24 px-4 bg-[#0a0f1e]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-center mb-16 text-gray-100">
          À propos d{"'"}
          <span className="text-[#4F46E5]">Omar</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-gray-300">
            <p>
              Je suis ingénieur en cybersecurite specialiser en IA et FinTech, passionné par la construction de modèles de machine learning 
              robustes et de systèmes distribués performants. Mon parcours académique et mes projets personnels m{"'"}ont permis 
              de développer une expertise approfondie dans l{"'"}application de l{"'"}intelligence artificielle aux marchés financiers.
            </p>

            <p>
              Mon objectif est de poursuivre un Master ou un PhD dans une institution internationale de premier plan, 
              où je pourrais approfondir mes recherches en ML appliqué à la finance. Je développe actuellement plusieurs 
              architectures automatisé (A2SA, Echo ) qui combinent analyse quantitative, 
              traitement de données en temps réel et gestion du risque.
            </p>

            <p>
              Ma philosophie de travail repose sur une approche rigoureuse, analytique et orientée résultats. 
              Je privilégie les solutions testables, reproductibles et scalables. Mon scepticisme méthodologique 
              me pousse à toujours valider mes hypothèses par l{"'"}expérimentation et l{"'"}analyse critique des données.
            </p>
          </div>

          <div className="flex justify-center">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzY0ODQ1ODg2fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Intelligence Artificielle et Technologies"
              className="w-full max-w-md rounded-xl border-4 border-[#4F46E5] shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
