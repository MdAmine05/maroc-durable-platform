
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Eye, EyeOff, Facebook, Linkedin, Google } from "lucide-react";
import { cn } from "@/lib/utils";

const Auth2 = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [userRole, setUserRole] = useState("apprenant");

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
        <div className="w-full max-w-5xl overflow-hidden rounded-2xl shadow-xl">
          <div className="flex flex-col md:flex-row">
            {/* Left Side - Login/Register Form */}
            <div 
              className={cn(
                "w-full md:w-1/2 bg-brand-teal p-8 md:p-12 flex flex-col justify-center transition-all duration-500 ease-in-out",
                isLoginMode ? "order-1 md:order-1" : "order-2 md:order-1"
              )}
            >
              <div className="max-w-md mx-auto w-full">
                <h2 className="text-3xl font-bold mb-6 text-white">
                  {isLoginMode ? "Vous avez déjà un compte?" : "Bienvenue!"}
                </h2>
                <p className="mb-8 text-white/90">
                  {isLoginMode 
                    ? "Connectez-vous pour accéder à votre espace personnel et suivre vos formations"
                    : "Connectez-vous avec vos identifiants pour accéder à votre espace personnel"
                  }
                </p>
                
                {isLoginMode ? (
                  <form className="space-y-4">
                    <div className="flex gap-4 mb-6">
                      <Button variant="outline" className="flex-1 flex gap-2 bg-white text-brand-teal hover:bg-white/90">
                        <Facebook size={18} />
                        Facebook
                      </Button>
                      <Button variant="outline" className="flex-1 flex gap-2 bg-white text-brand-teal hover:bg-white/90">
                        <Google size={18} />
                        Google
                      </Button>
                      <Button variant="outline" className="flex-1 flex gap-2 bg-white text-brand-teal hover:bg-white/90">
                        <Linkedin size={18} />
                        LinkedIn
                      </Button>
                    </div>
                    
                    <div className="relative flex items-center justify-center text-sm my-6">
                      <span className="bg-brand-teal px-2 text-white z-10">ou</span>
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-white/20"></span>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="login-email" className="text-white">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="nom@example.com"
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                      />
                    </div>
                    <div className="relative">
                      <Label htmlFor="login-password" className="text-white">Mot de passe</Label>
                      <div className="relative">
                        <Input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 pr-10"
                        />
                        <button 
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
                          onClick={toggleShowPassword}
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="remember" className="border-white/50 data-[state=checked]:bg-white data-[state=checked]:text-brand-teal" />
                      <label
                        htmlFor="remember"
                        className="text-sm font-medium leading-none text-white peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Se souvenir de moi
                      </label>
                    </div>
                    <Button className="w-full bg-white text-brand-teal hover:bg-white/90">
                      Se connecter
                    </Button>
                  </form>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full space-y-6">
                    <p className="text-white text-center">
                      Pas encore inscrit? Créez un compte pour accéder à nos formations et suivre votre progression.
                    </p>
                    <Button 
                      onClick={toggleMode} 
                      className="bg-white text-brand-teal hover:bg-white/90 px-8"
                    >
                      S'inscrire
                    </Button>
                  </div>
                )}
                
                {isLoginMode && (
                  <div className="mt-6">
                    <p className="text-sm text-white/80">
                      Pas encore de compte?{" "}
                      <button onClick={toggleMode} className="underline hover:text-white">
                        S'inscrire
                      </button>
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Register/Login Info */}
            <div 
              className={cn(
                "w-full md:w-1/2 bg-white p-8 md:p-12 flex flex-col justify-center transition-all duration-500 ease-in-out",
                isLoginMode ? "order-2 md:order-2" : "order-1 md:order-2"
              )}
            >
              <div className="max-w-md mx-auto w-full">
                <h2 className="text-3xl font-bold mb-6 text-brand-blue">
                  {isLoginMode ? "Rejoignez-nous!" : "Créer un compte"}
                </h2>
                <p className="text-center mb-6 text-gray-600">
                  {isLoginMode 
                    ? "Créez un compte pour accéder à nos formations et obtenir vos certifications"
                    : "Rejoignez notre communauté et accédez à des formations exclusives"
                  }
                </p>
                
                {!isLoginMode ? (
                  <form className="space-y-4">
                    <div className="flex gap-4 mb-6">
                      <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                        <Facebook size={18} />
                        Facebook
                      </Button>
                      <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                        <Google size={18} />
                        Google
                      </Button>
                      <Button variant="outline" className="flex-1 flex gap-2 border-gray-300">
                        <Linkedin size={18} />
                        LinkedIn
                      </Button>
                    </div>
                    
                    <div className="relative flex items-center justify-center text-sm my-6">
                      <span className="bg-white px-2 text-gray-500 z-10">ou</span>
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-300"></span>
                      </div>
                    </div>
                    
                    <div>
                      <Label>Nom complet</Label>
                      <Input placeholder="Mohammed El Amrani" className="border-gray-300" />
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
                    <div>
                      <Label>Confirmer le mot de passe</Label>
                      <Input type="password" placeholder="••••••••" className="border-gray-300" />
                    </div>
                    
                    <div className="space-y-3">
                      <Label>Je suis un:</Label>
                      <RadioGroup defaultValue={userRole} onValueChange={setUserRole} className="flex gap-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="apprenant" id="apprenant" />
                          <Label htmlFor="apprenant">Apprenant</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="formateur" id="formateur" />
                          <Label htmlFor="formateur">Formateur</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="flex items-center space-x-2 my-1">
                      <Checkbox id="terms" />
                      <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none text-gray-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        J'accepte les conditions générales d'utilisation
                      </label>
                    </div>
                    <Button className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white">
                      Rejoindre Gratuitement
                    </Button>
                  </form>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full space-y-6">
                    <p className="text-gray-600 text-center">
                      Créez un compte pour accéder à nos formations et suivre votre progression.
                    </p>
                    <Button 
                      onClick={toggleMode} 
                      className="bg-brand-teal hover:bg-brand-teal/90 text-white px-8"
                    >
                      Créer un compte
                    </Button>
                  </div>
                )}
                
                {!isLoginMode && (
                  <div className="mt-6">
                    <p className="text-sm text-gray-600">
                      Déjà inscrit?{" "}
                      <button onClick={toggleMode} className="text-brand-teal hover:underline">
                        Se connecter
                      </button>
                    </p>
                  </div>
                )}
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

