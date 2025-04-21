
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

// Define form schemas with Zod
const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères"),
  confirmPassword: z.string().min(6, "Les mots de passe ne correspondent pas"),
  role: z.enum(["Apprenant", "Formateur"]),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

const Auth = () => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  // Login form
  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  
  // Register form
  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "Apprenant",
    },
  });
  
  const onLoginSubmit = (data: LoginFormValues) => {
    console.log("Login data:", data);
    // Handle login logic here
  };
  
  const onRegisterSubmit = (data: RegisterFormValues) => {
    console.log("Register data:", data);
    // Handle registration logic here
  };
  
  const renderLoginForm = () => (
    <Form {...loginForm}>
      <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
        <FormField
          control={loginForm.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Adresse email</FormLabel>
              <FormControl>
                <Input placeholder="nom@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={loginForm.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mot de passe</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full bg-brand-blue hover:bg-brand-blue/90">
          Se connecter
        </Button>
      </form>
    </Form>
  );
  
  const renderRegisterForm = () => (
    <Form {...registerForm}>
      <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-6">
        <FormField
          control={registerForm.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nom complet</FormLabel>
              <FormControl>
                <Input placeholder="Mohammed El Amrani" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={registerForm.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Adresse email</FormLabel>
              <FormControl>
                <Input placeholder="nom@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={registerForm.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mot de passe</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={registerForm.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirmer le mot de passe</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={registerForm.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rôle</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez votre rôle" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Apprenant">Apprenant</SelectItem>
                  <SelectItem value="Formateur">Formateur</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full bg-brand-blue hover:bg-brand-blue/90">
          S'inscrire
        </Button>
      </form>
    </Form>
  );
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 max-w-6xl mx-auto">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold text-brand-blue">
              {authMode === 'login' ? 'Connectez-vous à votre compte' : 'Rejoignez notre communauté'}
            </h1>
            <p className="text-lg text-gray-600">
              {authMode === 'login' 
                ? 'Accédez à votre espace personnel pour suivre vos formations et obtenir vos certifications.'
                : 'Créez un compte pour accéder à nos formations et contribuer au développement durable au Maroc.'
              }
            </p>
            <div className="hidden md:block p-6 bg-brand-fieldLight/30 rounded-lg">
              <h3 className="text-xl font-semibold text-brand-blue mb-3">Pourquoi nous rejoindre?</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="mr-2 mt-1 h-5 w-5 bg-brand-teal rounded-full flex items-center justify-center text-white text-xs">✓</div>
                  <span>Accès à des formations exclusives</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-1 h-5 w-5 bg-brand-teal rounded-full flex items-center justify-center text-white text-xs">✓</div>
                  <span>Certification reconnue dans le domaine</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-1 h-5 w-5 bg-brand-teal rounded-full flex items-center justify-center text-white text-xs">✓</div>
                  <span>Rejoignez un réseau de professionnels</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">
                  {authMode === 'login' ? 'Connexion' : 'Inscription'}
                </CardTitle>
                <CardDescription>
                  {authMode === 'login' 
                    ? 'Entrez vos identifiants pour vous connecter.' 
                    : 'Remplissez le formulaire pour créer votre compte.'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {authMode === 'login' ? renderLoginForm() : renderRegisterForm()}
              </CardContent>
              <CardFooter>
                <p className="text-sm text-gray-600 w-full text-center">
                  {authMode === 'login' 
                    ? 'Vous n\'avez pas de compte? ' 
                    : 'Vous avez déjà un compte? '}
                  <button 
                    onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                    className="text-brand-blue hover:underline"
                  >
                    {authMode === 'login' ? 'S\'inscrire' : 'Se connecter'}
                  </button>
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Auth;
