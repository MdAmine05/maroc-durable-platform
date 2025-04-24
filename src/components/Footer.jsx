
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <img 
              src="/lovable-uploads/250f78b7-15c1-48c5-8d8d-17e0584cc52f.png" 
              alt="Forum Marocain pour le Développement Durable" 
              className="h-24 w-auto bg-white rounded-full p-1 mb-4"
            />
            <p className="text-gray-300 mt-4">
              Ensemble pour un Maroc durable, innovant et responsable.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Accueil</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">À propos</Link></li>
              <li><Link to="/events" className="text-gray-300 hover:text-white transition-colors">Événements</Link></li>
              <li><Link to="/resources" className="text-gray-300 hover:text-white transition-colors">Ressources</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <address className="not-italic text-gray-300">
              <p>123 Avenue Mohammed V</p>
              <p>Rabat, Maroc</p>
              <p className="mt-2">info@fmdurable.org</p>
              <p>+212 5XX-XXXXXX</p>
            </address>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4">Restez informé de nos activités et actualités.</p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Votre email" 
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
              <Button className="bg-brand-teal hover:bg-opacity-90">
                <Mail size={18} />
              </Button>
            </div>
            
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-white hover:text-brand-teal transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white hover:text-brand-teal transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white hover:text-brand-teal transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white hover:text-brand-teal transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 mt-8 text-center text-gray-300 text-sm">
          <p>&copy; {new Date().getFullYear()} Forum Marocain pour le Développement Durable. Tous droits réservés.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <Link to="/privacy" className="hover:text-white transition-colors">Politique de confidentialité</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Conditions d'utilisation</Link>
            <Link to="/legal" className="hover:text-white transition-colors">Mentions légales</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
