
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, BookOpen, BarChart2, Calendar, Settings, CreditCard } from 'lucide-react';
import Navbar from '../Navbar';
import { Button } from '@/components/ui/button';

const FormateurLayout = ({ children }) => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { 
      name: 'Profil', 
      path: '/formateur2', 
      icon: User 
    },
    { 
      name: 'Gestion des cours', 
      path: '/formateur2/gestion', 
      icon: BookOpen 
    },
    { 
      name: 'Statistiques', 
      path: '/formateur2/stats', 
      icon: BarChart2 
    },
    { 
      name: 'Calendrier', 
      path: '/formateur2', 
      hash: '#calendar', 
      icon: Calendar 
    },
    { 
      name: 'Paramètres', 
      path: '/formateur2/parametres', 
      icon: Settings 
    },
    { 
      name: 'Paiements', 
      path: '/formateur2/paiements', 
      icon: CreditCard 
    },
  ];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside 
          className={`bg-brand-blue text-white transition-all duration-300 ${
            isSidebarOpen ? 'w-64' : 'w-20'
          } shrink-0 fixed h-full top-16 left-0 z-30 md:relative md:top-0`}
        >
          <div className="p-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleSidebar} 
              className="text-white mb-6 w-full flex justify-center items-center"
            >
              {isSidebarOpen ? '« Réduire' : '»'}
            </Button>
            
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={`${item.path}${item.hash || ''}`}
                  className={`flex items-center py-2 px-4 rounded-lg transition-colors ${
                    location.pathname === item.path 
                      ? 'bg-white/20 text-white' 
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <item.icon size={20} className="shrink-0" />
                  {isSidebarOpen && <span className="ml-3">{item.name}</span>}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main className={`flex-1 p-4 md:p-6 ${isSidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default FormateurLayout;
