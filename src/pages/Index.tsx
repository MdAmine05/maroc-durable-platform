
import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeatureGrid from '@/components/FeatureGrid';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <FeatureGrid />
        
        <section className="py-16 container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-brand-blue">Découvrez notre plateforme</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Notre plateforme est en cours de développement. Visitez notre guide de style pour découvrir les composants visuels qui seront utilisés.
          </p>
          <Link 
            to="/style-guide" 
            className="inline-block px-6 py-3 bg-brand-blue text-white font-medium rounded-md hover:bg-opacity-90 transition-colors"
          >
            Voir le guide de style
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
