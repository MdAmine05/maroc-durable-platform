
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, FileText, Check } from "lucide-react";

// Mock data for formations
const FORMATIONS = [
  {
    id: 1,
    title: "Gestion de l'eau durable",
    domain: "Eau",
    duration: "4h",
    progress: 65,
    image: "https://images.unsplash.com/photo-1580845412072-84c62b9d6fee?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Énergie renouvelable au Maroc",
    domain: "Énergie",
    duration: "6h",
    progress: 30,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1744&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Agriculture biologique",
    domain: "Agriculture",
    duration: "8h",
    progress: 100,
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Économie sociale et solidaire",
    domain: "Économie Sociale",
    duration: "5h",
    progress: 0,
    image: "https://images.unsplash.com/photo-1556012018-50c5c0da73bf?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Gestion des déchets",
    domain: "Environnement",
    duration: "3h",
    progress: 45,
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Développement durable urbain",
    domain: "Urbanisme",
    duration: "7h",
    progress: 10,
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1744&auto=format&fit=crop"
  }
];

// List of domains for filtering
const DOMAINS = ["Tous", "Énergie", "Eau", "Agriculture", "Économie Sociale", "Environnement", "Urbanisme"];

const FormationCard = ({ formation }: { formation: typeof FORMATIONS[0] }) => {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={formation.image} 
          alt={formation.title} 
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center space-y-3 p-4">
          <button className="flex items-center space-x-2 bg-brand-teal text-white py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors">
            <ArrowRight size={18} />
            <span>Reprendre</span>
          </button>
          {formation.progress === 100 ? (
            <button className="flex items-center space-x-2 bg-brand-blue text-white py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors">
              <Check size={18} />
              <span>Passer quiz</span>
            </button>
          ) : null}
          <button className="flex items-center space-x-2 bg-white text-brand-blue py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors">
            <FileText size={18} />
            <span>Télécharger PDF</span>
          </button>
        </div>
        <Badge className="absolute top-2 right-2 bg-brand-fieldDark text-white">
          {formation.domain}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold mb-2">{formation.title}</h3>
        <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
          <span>Durée: {formation.duration}</span>
          <span>Progrès: {formation.progress}%</span>
        </div>
        <Progress value={formation.progress} className="h-2 bg-gray-200" />
      </CardContent>
    </Card>
  );
};

const Formations = () => {
  const [selectedDomain, setSelectedDomain] = useState("Tous");

  const filteredFormations = selectedDomain === "Tous" 
    ? FORMATIONS 
    : FORMATIONS.filter(formation => formation.domain === selectedDomain);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-brand-blue">Nos Formations</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez nos formations dédiées au développement durable et à l'environnement.
            Améliorez vos compétences et contribuez à un Maroc plus durable.
          </p>
        </div>
        
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          {DOMAINS.map(domain => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedDomain === domain
                  ? 'bg-brand-blue text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFormations.map(formation => (
            <FormationCard key={formation.id} formation={formation} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Formations;
