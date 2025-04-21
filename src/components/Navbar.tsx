
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src="/lovable-uploads/250f78b7-15c1-48c5-8d8d-17e0584cc52f.png" 
              alt="Forum Marocain pour le Développement Durable" 
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-brand-blue font-medium hover:text-primary transition-colors">
              Accueil
            </Link>
            <Link to="/about" className="text-brand-blue font-medium hover:text-primary transition-colors">
              À propos
            </Link>
            <Link to="/events" className="text-brand-blue font-medium hover:text-primary transition-colors">
              Événements
            </Link>
            <Link to="/resources" className="text-brand-blue font-medium hover:text-primary transition-colors">
              Ressources
            </Link>
            <Link to="/membership" className="text-brand-blue font-medium hover:text-primary transition-colors">
              Adhésion
            </Link>
            <Link to="/contact" className="text-brand-blue font-medium hover:text-primary transition-colors">
              Contact
            </Link>
            <Button className="bg-brand-teal text-white hover:bg-opacity-90">
              Rejoindre
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link to="/" className="block text-brand-blue font-medium py-2">
              Accueil
            </Link>
            <Link to="/about" className="block text-brand-blue font-medium py-2">
              À propos
            </Link>
            <Link to="/events" className="block text-brand-blue font-medium py-2">
              Événements
            </Link>
            <Link to="/resources" className="block text-brand-blue font-medium py-2">
              Ressources
            </Link>
            <Link to="/membership" className="block text-brand-blue font-medium py-2">
              Adhésion
            </Link>
            <Link to="/contact" className="block text-brand-blue font-medium py-2">
              Contact
            </Link>
            <Button className="bg-brand-teal text-white hover:bg-opacity-90 w-full">
              Rejoindre
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
