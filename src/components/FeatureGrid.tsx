
import React from 'react';
import { GraduationCap, Users, Zap } from 'lucide-react';

const features = [
  {
    title: "Actions",
    description: "Initiatives concrètes pour la protection de l'environnement et le développement durable au Maroc.",
    icon: Zap,
  },
  {
    title: "Formations",
    description: "Programmes éducatifs pour sensibiliser et former aux enjeux et solutions du développement durable.",
    icon: GraduationCap,
  },
  {
    title: "Réseautage",
    description: "Mise en relation d'acteurs publics et privés engagés pour un Maroc plus durable.",
    icon: Users,
  },
];

const FeatureGrid = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-blue mb-16">Nos piliers d'action</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="circle-icon w-20 h-20 bg-white border-2 border-brand-teal mb-6">
                <feature.icon size={36} className="text-brand-teal" />
              </div>
              
              <h3 className="text-xl font-semibold mb-4 text-brand-blue">{feature.title}</h3>
              
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
