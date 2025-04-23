
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Progress } from "./Progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, GraduationCap, Layout } from "lucide-react";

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

const DOMAINS = ["Tous", "Soft Skills", "Développement", "Gestion", "Environnement"];

const FormationCard = ({ formation }: { formation: typeof FORMATIONS[0] }) => {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02] bg-white/80 backdrop-blur-sm border-none">
      <div className="relative aspect-video overflow-hidden rounded-t-lg">
        <img 
          src={formation.image} 
          alt={formation.title} 
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6 gap-3">
          <Link to={`/formation/${formation.id}`}>
            <button className="flex items-center justify-center gap-2 bg-brand-teal/90 text-white py-2.5 px-5 rounded-lg hover:bg-brand-teal transition-colors backdrop-blur-sm w-full">
              <ArrowRight size={18} />
              <span>{formation.progress > 0 ? "Reprendre" : "Commencer"}</span>
            </button>
          </Link>
          {formation.progress === 100 ? (
            <Link to={`/quiz`}>
              <button className="flex items-center justify-center gap-2 bg-brand-blue/90 text-white py-2.5 px-5 rounded-lg hover:bg-brand-blue transition-colors backdrop-blur-sm w-full">
                <GraduationCap size={18} />
                <span>Passer quiz</span>
              </button>
            </Link>
          ) : null}
          <button className="flex items-center justify-center gap-2 bg-white/90 text-brand-blue py-2.5 px-5 rounded-lg hover:bg-white transition-colors backdrop-blur-sm">
            <BookOpen size={18} />
            <span>Télécharger PDF</span>
          </button>
        </div>
        <Badge className="absolute top-4 right-4 bg-brand-fieldDark/90 backdrop-blur-sm text-white">
          {formation.domain}
        </Badge>
      </div>
      <CardContent className="p-6 bg-gradient-to-b from-white to-gray-50">
        <h3 className="text-xl font-semibold mb-3 text-gray-800">{formation.title}</h3>
        <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
          <span className="flex items-center gap-2">
            <Layout size={16} />
            {formation.duration}
          </span>
          <span>Progrès: {formation.progress}%</span>
        </div>
        <Progress value={formation.progress} className="h-2.5 bg-gray-100 rounded-full overflow-hidden" 
                 indicatorClassName="bg-gradient-to-r from-brand-teal to-brand-blue transition-all duration-300" />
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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-white">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="mb-16 text-center relative">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-fieldLight/20 via-brand-teal/20 to-brand-blue/20 backdrop-blur-3xl" />
          </div>
          
          <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-white/20">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-brand-blue via-brand-teal to-brand-fieldDark bg-clip-text text-transparent">
              Plateforme de formations FMDD
            </h1>
            <p className="text-xl text-gray-700 font-medium mb-4">
              Le projet de la plateforme en ligne du <span className="font-semibold text-brand-teal">FMDD</span> vise à faciliter l'accès à la formation pour les jeunes du Maroc.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              Découvrez des modules variés, notamment en soft skills, pour renforcer vos compétences professionnelles et personnelles. 
              Apprenez à votre rythme, obtenez des certificats et bénéficiez d'un accompagnement personnalisé dans votre parcours.
            </p>
            <p className="text-lg text-gray-600">
              Notre objectif principal : lutter contre le chômage en favorisant l'autonomie et l'employabilité de nos bénéficiaires.
            </p>
          </div>
        </div>
        
        <div className="mb-12 flex flex-wrap gap-3 justify-center">
          {DOMAINS.map(domain => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={`px-6 py-3 rounded-full text-base font-medium transition-all duration-300 ${
                selectedDomain === domain
                  ? 'bg-gradient-to-r from-brand-teal to-brand-blue text-white shadow-lg shadow-brand-blue/20 scale-105'
                  : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md backdrop-blur-sm border border-gray-100'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
