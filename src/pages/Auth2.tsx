
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Facebook, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

const Auth2 = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl shadow-xl">
          <div className="relative flex flex-col md:flex-row h-[600px]">
            {/* Sliding content container */}
            <div 
              className={cn(
                "absolute inset-0 flex transition-transform duration-500 ease-in-out",
                isLoginMode ? "translate-x-0" : "-translate-x-1/2"
              )}
            >
              {/* Login Section */}
              <div className="min-w-full md:w-1/2 bg-brand-teal p-8 flex flex-col justify-center items-center text-white">
                <h2 className="text-3xl font-bold mb-6">Vous avez déjà un compte?</h2>
                <p className="text-center mb-8 text-white/90">
                  Connectez-vous pour accéder à votre espace personnel et suivre vos formations
                </p>
                <form className="w-full max-w-sm space-y-4">
                  <div>
                    <Label htmlFor="login-email" className="text-white">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="nom@example.com"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="login-password" className="text-white">Mot de passe</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  <Button className="w-full bg-white text-brand-teal hover:bg-white/90">
                    Se connecter
                  </Button>
                </form>
                <div className="mt-6">
                  <p className="text-sm text-white/80">
                    Pas encore de compte?{" "}
                    <button onClick={toggleMode} className="underline hover:text-white">
                      S'inscrire
                    </button>
                  </p>
                </div>
              </div>

              {/* Register Section */}
              <div className="min-w-full md:w-1/2 bg-white p-8 flex flex-col justify-center items-center">
                <h2 className="text-3xl font-bold mb-6 text-brand-blue">Créer un compte</h2>
                <p className="text-center mb-8 text-gray-600">
                  Rejoignez notre communauté et accédez à des formations exclusives
                </p>
                <div className="flex gap-4 mb-8">
                  <Button variant="outline" className="flex gap-2">
                    <Facebook size={20} />
                    Facebook
                  </Button>
                  <Button variant="outline" className="flex gap-2">
                    <Linkedin size={20} />
                    LinkedIn
                  </Button>
                </div>
                <div className="relative w-full max-w-sm mb-8">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t"></span>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">ou</span>
                  </div>
                </div>
                <form className="w-full max-w-sm space-y-4">
                  <div>
                    <Label>Nom complet</Label>
                    <Input placeholder="Mohammed El Amrani" />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input type="email" placeholder="nom@example.com" />
                  </div>
                  <div>
                    <Label>Mot de passe</Label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                  <div>
                    <Label>Confirmer le mot de passe</Label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                  <Button className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white">
                    Rejoindre Gratuitement
                  </Button>
                </form>
                <div className="mt-6">
                  <p className="text-sm text-gray-600">
                    Déjà inscrit?{" "}
                    <button onClick={toggleMode} className="text-brand-teal hover:underline">
                      Se connecter
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Auth2;
