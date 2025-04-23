
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SocialIcon from '@/components/SocialIcon';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

const Auth2 = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center px-4 py-12 bg-gray-50">
        <div className={cn(
          "w-full max-w-6xl overflow-hidden rounded-2xl shadow-xl relative min-h-[800px]",
          "transition-all duration-700 ease-in-out"
        )}>
          {/* Sign In Container */}
          <div className={cn(
            "absolute top-0 left-0 h-full w-1/2 transition-all duration-700 ease-in-out",
            "flex flex-col justify-center p-12 bg-white",
            !isLoginMode && "transform translate-x-full opacity-0"
          )}>
            <h2 className="text-3xl font-bold mb-2 text-brand-teal">Vous avez déjà un compte?</h2>
            <p className="mb-8 text-gray-600">
              Connectez-vous pour accéder à votre espace personnel et suivre vos formations
            </p>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                    <SocialIcon name="facebook" /> Facebook
                  </Button>
                  <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                    <SocialIcon name="google" /> Google
                  </Button>
                  <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                    <SocialIcon name="linkedin" /> LinkedIn
                  </Button>
                </div>

                <div className="relative flex items-center justify-center text-sm">
                  <span className="bg-white px-2 text-gray-500">ou</span>
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-300"></span>
                  </div>
                </div>
              </div>

              <div>
                <Label>Email</Label>
                <Input type="email" placeholder="nom@example.com" className="border-gray-300" />
              </div>
              <div className="relative">
                <Label>Mot de passe</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="border-gray-300 pr-10"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                    onClick={toggleShowPassword}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="text-sm">Se souvenir de moi</Label>
              </div>

              <Button className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white">
                Se connecter
              </Button>

              <p className="text-sm text-center text-gray-600">
                Pas encore inscrit? {" "}
                <button onClick={toggleMode} className="text-brand-teal hover:underline">
                  S'inscrire
                </button>
              </p>
            </div>
          </div>

          {/* Sign Up Container */}
          <div className={cn(
            "absolute top-0 left-1/2 h-full w-1/2 transition-all duration-700 ease-in-out",
            "flex flex-col justify-center p-12 bg-white",
            isLoginMode && "transform -translate-x-full opacity-0"
          )}>
            <h2 className="text-3xl font-bold mb-2 text-[#0066CC]">Créer un compte</h2>
            <p className="mb-8 text-gray-600">
              Rejoignez notre communauté et accédez à des formations exclusives
            </p>

            <div className="space-y-6">
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                  <SocialIcon name="facebook" /> Facebook
                </Button>
                <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                  <SocialIcon name="google" /> Google
                </Button>
                <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                  <SocialIcon name="linkedin" /> LinkedIn
                </Button>
              </div>

              <div className="relative flex items-center justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">ou</span>
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-300"></span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Nom complet</Label>
                  <Input placeholder="Mohammed El Amrani" className="border-gray-300" />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input type="email" placeholder="nom@example.com" className="border-gray-300" />
                </div>
                <div>
                  <Label>Mot de passe</Label>
                  <Input type="password" placeholder="••••••••" className="border-gray-300" />
                </div>
                <div>
                  <Label>Confirmer le mot de passe</Label>
                  <Input type="password" placeholder="••••••••" className="border-gray-300" />
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms" className="text-sm">J'accepte les conditions générales d'utilisation</Label>
                </div>
              </div>

              <Button className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white">
                Rejoindre Gratuitement
              </Button>

              <p className="text-sm text-center text-gray-600">
                Déjà inscrit? {" "}
                <button onClick={toggleMode} className="text-brand-teal hover:underline">
                  Se connecter
                </button>
              </p>
            </div>
          </div>

          {/* Overlay Container */}
          <div className={cn(
            "absolute top-0 left-1/2 w-1/2 h-full overflow-hidden transition-transform duration-700 ease-in-out z-10",
            isLoginMode ? "transform translate-x-0" : "transform -translate-x-full"
          )}>
            {/* Overlay */}
            <div className={cn(
              "bg-brand-teal text-white relative -left-full h-full w-[200%] transform transition-transform duration-700 ease-in-out",
              isLoginMode ? "translate-x-0" : "translate-x-1/2"
            )}>
              {/* Overlay Left */}
              <div className={cn(
                "absolute top-0 left-0 w-1/2 h-full flex flex-col justify-center items-center p-12 text-center",
                "transform transition-transform duration-700 ease-in-out",
                isLoginMode ? "-translate-x-[20%]" : "translate-x-0"
              )}>
                <h2 className="text-3xl font-bold mb-4">Bienvenue!</h2>
                <p className="mb-6">Connectez-vous avec vos identifiants pour accéder à votre espace personnel</p>
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={toggleMode}
                >
                  S'inscrire
                </Button>
              </div>

              {/* Overlay Right */}
              <div className={cn(
                "absolute top-0 right-0 w-1/2 h-full flex flex-col justify-center items-center p-12 text-center",
                "transform transition-transform duration-700 ease-in-out",
                !isLoginMode ? "translate-x-[20%]" : "translate-x-0"
              )}>
                <h2 className="text-3xl font-bold mb-4">Rejoignez-nous!</h2>
                <p className="mb-6">Créez un compte pour accéder à nos formations et obtenir vos certifications</p>
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={toggleMode}
                >
                  Se connecter
                </Button>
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
