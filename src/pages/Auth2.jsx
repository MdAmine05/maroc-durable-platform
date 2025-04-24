import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SocialIcon from '@/components/SocialIcon';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const Auth2 = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: '',
    userType: 'apprenant'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUserTypeChange = (value) => {
    setFormData(prev => ({
      ...prev,
      userType: value
    }));
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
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
            
            <form onSubmit={handleSubmit} className="space-y-6">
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
                <Label htmlFor="login-email">Email</Label>
                <Input 
                  id="login-email"
                  name="email"
                  type="email" 
                  placeholder="nom@example.com" 
                  className="border-gray-300"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="relative">
                <Label htmlFor="login-password">Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="border-gray-300 pr-10"
                    value={formData.password}
                    onChange={handleInputChange}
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

              <Button type="submit" className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white">
                Se connecter
              </Button>

              <p className="text-sm text-center text-gray-600">
                Pas encore inscrit? {" "}
                <button type="button" onClick={toggleMode} className="text-brand-teal hover:underline">
                  S'inscrire
                </button>
              </p>
            </form>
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

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex gap-2">
                <Button type="button" variant="outline" className="flex-1 flex gap-2 border-gray-300">
                  <SocialIcon name="facebook" /> Facebook
                </Button>
                <Button type="button" variant="outline" className="flex-1 flex gap-2 border-gray-300">
                  <SocialIcon name="google" /> Google
                </Button>
                <Button type="button" variant="outline" className="flex-1 flex gap-2 border-gray-300">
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
                  <Label htmlFor="register-name">Nom complet</Label>
                  <Input 
                    id="register-name"
                    name="name"
                    placeholder="Mohammed El Amrani" 
                    className="border-gray-300"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <Label htmlFor="register-email">Email</Label>
                  <Input 
                    id="register-email"
                    name="email"
                    type="email" 
                    placeholder="nom@example.com" 
                    className="border-gray-300"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <Label htmlFor="register-password">Mot de passe</Label>
                  <Input 
                    id="register-password"
                    name="password"
                    type="password" 
                    placeholder="••••••••" 
                    className="border-gray-300"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <Label htmlFor="register-confirm-password">Confirmer le mot de passe</Label>
                  <Input 
                    id="register-confirm-password"
                    name="confirmPassword"
                    type="password" 
                    placeholder="••••••••" 
                    className="border-gray-300"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Type d'utilisateur</Label>
                  <RadioGroup
                    defaultValue="apprenant"
                    value={formData.userType}
                    onValueChange={handleUserTypeChange}
                    className="flex flex-col space-y-1"
                  >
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

                <div className="flex items-center gap-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms" className="text-sm">J'accepte les conditions générales d'utilisation</Label>
                </div>
              </div>

              <Button type="submit" className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white">
                Rejoindre Gratuitement
              </Button>

              <p className="text-sm text-center text-gray-600">
                Déjà inscrit? {" "}
                <button type="button" onClick={toggleMode} className="text-brand-teal hover:underline">
                  Se connecter
                </button>
              </p>
            </form>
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
