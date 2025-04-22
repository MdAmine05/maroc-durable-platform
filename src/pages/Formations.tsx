
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";

// Updated mock data for formations with appropriate formations related to soft skills, development, etc.
const FORMATIONS = [
  {
    id: 1,
    title: "Compétences en communication",
    domain: "Soft Skills",
    duration: "3h",
    progress: 75,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Développement personnel",
    domain: "Soft Skills",
    duration: "4h",
    progress: 40,
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Programmation en Java",
    domain: "Développement",
    duration: "6h",
    progress: 20,
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Gestion de projets agiles",
    domain: "Gestion",
    duration: "5h",
    progress: 0,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Sensibilisation au développement durable",
    domain: "Environnement",
    duration: "3h",
    progress: 90,
    image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?q=80&w=1740&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Leadership et management",
    domain: "Soft Skills",
    duration: "4h",
    progress: 60,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1740&auto=format&fit=crop"
  }
];

// Updated domains for filtering
const DOMAINS = ["Tous", "Soft Skills", "Développement", "Gestion", "Environnement"];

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
              <GraduationCap size={18} />
              <span>Passer quiz</span>
            </button>
          ) : null}
          <button className="flex items-center space-x-2 bg-white text-brand-blue py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors">
            <BookOpen size={18} />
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
        <div className="mb-12 text-center relative">
          <div className="absolute inset-0 -z-10">
            {/* Light abstract wave background for visual identity */}
            <svg
              viewBox="0 0 1440 320"
              fill="none"
              preserveAspectRatio="none"
              className="w-full h-[180px] md:h-[220px] opacity-80"
            >
              <path 
                fill="#CDDC39" 
                fillOpacity="0.36"
                d="M0,160L80,154.7C160,149,320,139,480,144C640,149,800,171,960,154.7C1120,139,1280,85,1360,58.7L1440,32L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
              />
              <path 
                fill="#009688" 
                fillOpacity="0.25"
                d="M0,256L80,218.7C160,181,320,107,480,112C640,117,800,203,960,234.7C1120,267,1280,245,1360,234.7L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
              />
              <path 
                fill="#0D47A1"
                fillOpacity="0.09"
                d="M0,320L80,293.3C160,267,320,213,480,202.7C640,192,800,224,960,208C1120,192,1280,128,1360,96L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
              />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-brand-blue drop-shadow-sm">
            Plateforme de formations FMDD
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto font-medium mb-2">
            Le projet de la plateforme en ligne du <span className="font-semibold text-brand-teal">FMDD</span> vise à faciliter l'accès à la formation pour les jeunes du Maroc.
          </p>
          <p className="text-base text-gray-600 max-w-2xl mx-auto mb-2">
            Découvrez des modules variés, notamment en soft skills, pour renforcer vos compétences professionnelles et personnelles. 
            Apprenez à votre rythme, obtenez des certificats et bénéficiez d'un accompagnement personnalisé dans votre parcours.
          </p>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Notre objectif principal : lutter contre le chômage en favorisant l'autonomie et l'employabilité de nos bénéficiaires.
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

