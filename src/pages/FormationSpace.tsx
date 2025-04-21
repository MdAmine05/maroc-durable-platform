
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UploadArea from "@/components/formateur/UploadArea";
import QuizCreator from "@/components/formateur/QuizCreator";
import Analytics from "@/components/formateur/Analytics";

const FormationSpace = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-brand-blue">Espace Formateur</h1>
          <p className="text-lg text-gray-600">
            Gérez vos formations, créez des quiz et suivez la progression de vos apprenants.
          </p>
        </div>
        <Tabs defaultValue="upload">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="upload">Ajouter du contenu</TabsTrigger>
            <TabsTrigger value="quiz">Créer un quiz</TabsTrigger>
            <TabsTrigger value="analytics">Analytiques</TabsTrigger>
          </TabsList>
          <TabsContent value="upload" className="mt-6">
            <UploadArea />
          </TabsContent>
          <TabsContent value="quiz" className="mt-6">
            <QuizCreator />
          </TabsContent>
          <TabsContent value="analytics" className="mt-6">
            <Analytics />
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};

export default FormationSpace;
