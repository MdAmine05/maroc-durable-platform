
import React from 'react';
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-brand-fieldDark to-brand-fieldLight py-20 md:py-32 overflow-hidden">
      <div className="wave-bg h-full w-full absolute inset-0 z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Construisons un avenir durable au Maroc
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl">
            Ensemble, mobilisons-nous pour un développement économique, social et environnemental harmonieux et pérenne.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-brand-blue hover:bg-opacity-90 text-white px-8 py-6 text-lg">
              Voir les projets
            </Button>
            <Button variant="outline" className="bg-white hover:bg-gray-100 text-brand-teal border-brand-teal px-8 py-6 text-lg">
              Devenir membre
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2 transform -translate-x-0 md:-translate-x-12 z-10 hidden lg:block">
        <div className="relative w-80 h-80 animate-float">
          <div className="absolute w-full h-full rounded-full bg-brand-sun/20 backdrop-blur-sm"></div>
          <div className="absolute w-3/4 h-3/4 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-sun/40"></div>
          <div className="absolute w-1/2 h-1/2 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-sun"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
