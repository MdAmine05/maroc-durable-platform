
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const links = [
    { name: 'Accueil', path: '/' },
    { name: 'Formations', path: '/formations' },
    { name: 'Quiz', path: '/quiz' },
    { name: 'Formateur', path: '/formateur' },
    { name: 'Espace Formateur', path: '/formateur2' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="sr-only">Forum Marocain pour le Développement Durable</span>
            <img 
              src="/lovable-uploads/880c57f9-7ab0-4214-80fd-419aa603d8a6.png" 
              alt="Forum Marocain pour le Développement Durable" 
              className="h-10 w-10 object-contain" 
              draggable={false}
            />
            <span className="text-brand-blue font-semibold text-lg hidden md:block">FMDD</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-6">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-gray-600 hover:text-brand-blue transition-colors ${location.pathname === link.path ? "font-bold text-brand-blue" : ""}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/auth">
              <Button variant="outline" className="hidden md:block">
                Connexion
              </Button>
            </Link>
            <Link to="/auth">
              <Button className="hidden md:block bg-brand-blue hover:bg-brand-blue/90">
                Rejoindre
              </Button>
            </Link>
            
            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="md:hidden text-gray-600 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-gray-600 hover:text-brand-blue transition-colors px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/auth" 
                className="bg-gray-100 text-gray-800 px-3 py-2 rounded-md text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Connexion
              </Link>
              <Link 
                to="/auth" 
                className="bg-brand-blue text-white px-3 py-2 rounded-md text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Rejoindre
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
