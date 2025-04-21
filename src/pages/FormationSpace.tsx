
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Video, FileText, Plus, Trash2, Check } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

// Mock learner data
const LEARNERS = [
  { id: 1, name: "Ahmed Tazi", progress: 85, completed: 3, quizScore: 92 },
  { id: 2, name: "Fatima Benali", progress: 60, completed: 2, quizScore: 78 },
  { id: 3, name: "Youness El Mekki", progress: 45, completed: 1, quizScore: 65 },
  { id: 4, name: "Amal Ziani", progress: 90, completed: 4, quizScore: 88 },
  { id: 5, name: "Karim Lahbabi", progress: 30, completed: 1, quizScore: 70 },
];

// Mock uploaded materials
const MATERIALS = [
  { id: 1, name: "Introduction aux énergies renouvelables.mp4", type: "video", size: "45MB", date: "2023-05-15" },
  { id: 2, name: "Gestion de l'eau - Module 1.pdf", type: "pdf", size: "3.2MB", date: "2023-06-02" },
  { id: 3, name: "Techniques d'agriculture durable.mp4", type: "video", size: "78MB", date: "2023-06-10" },
  { id: 4, name: "Guide pratique - Compostage.pdf", type: "pdf", size: "5.5MB", date: "2023-07-22" },
];

const UploadArea = () => {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center ${
          dragging ? "border-brand-blue bg-brand-blue/5" : "border-gray-300"
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="p-3 bg-gray-100 rounded-full">
            <Upload className="h-8 w-8 text-brand-blue" />
          </div>
          <h3 className="text-lg font-medium">Déposez vos fichiers ici</h3>
          <p className="text-sm text-gray-500">ou</p>
          <Label 
            htmlFor="file-upload" 
            className="bg-brand-blue text-white py-2 px-4 rounded-md hover:bg-brand-blue/90 transition-colors cursor-pointer"
          >
            Parcourir les fichiers
          </Label>
          <Input 
            id="file-upload" 
            type="file" 
            className="hidden" 
            multiple 
            onChange={handleFileInput}
          />
          <p className="text-xs text-gray-500 mt-2">
            Formats supportés: PDF, MP4, DOCX (Max: 100MB)
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="border rounded-lg p-4">
          <h3 className="font-medium mb-3">Fichiers sélectionnés ({files.length})</h3>
          <div className="space-y-2">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                <div className="flex items-center space-x-2">
                  {file.type.includes('video') ? (
                    <Video className="h-5 w-5 text-brand-blue" />
                  ) : (
                    <FileText className="h-5 w-5 text-brand-blue" />
                  )}
                  <span className="text-sm truncate max-w-xs">{file.name}</span>
                  <span className="text-xs text-gray-500">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => removeFile(index)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <Button className="bg-brand-teal hover:bg-brand-teal/90">
              Télécharger tous les fichiers
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

const QuizCreator = () => {
  const [questions, setQuestions] = useState([
    { 
      text: '', 
      options: [
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
        { text: '', isCorrect: false }
      ] 
    }
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { 
        text: '', 
        options: [
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
          { text: '', isCorrect: false }
        ] 
      }
    ]);
  };

  const updateQuestionText = (index: number, text: string) => {
    const newQuestions = [...questions];
    newQuestions[index].text = text;
    setQuestions(newQuestions);
  };

  const updateOptionText = (questionIndex: number, optionIndex: number, text: string) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].options[optionIndex].text = text;
    setQuestions(newQuestions);
  };

  const toggleCorrectOption = (questionIndex: number, optionIndex: number) => {
    const newQuestions = [...questions];
    // Reset all options for this question
    newQuestions[questionIndex].options.forEach(opt => opt.isCorrect = false);
    // Set the selected option as correct
    newQuestions[questionIndex].options[optionIndex].isCorrect = true;
    setQuestions(newQuestions);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 bg-gray-50 rounded-lg space-y-4">
        <div className="space-y-2">
          <Label htmlFor="quiz-title">Titre du Quiz</Label>
          <Input id="quiz-title" placeholder="Ex: Quiz sur les énergies renouvelables" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="quiz-description">Description</Label>
          <Textarea 
            id="quiz-description" 
            placeholder="Décrivez brièvement le contenu et les objectifs de ce quiz."
            className="min-h-20"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="quiz-duration">Durée (minutes)</Label>
            <Input id="quiz-duration" type="number" placeholder="15" min="1" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="passing-score">Score minimal requis (%)</Label>
            <Input id="passing-score" type="number" placeholder="70" min="1" max="100" />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {questions.map((question, qIndex) => (
          <Card key={qIndex} className="overflow-hidden">
            <CardHeader className="bg-gray-50 pb-3">
              <CardTitle className="text-base flex justify-between items-center">
                <span>Question {qIndex + 1}</span>
                {questions.length > 1 && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => setQuestions(questions.filter((_, i) => i !== qIndex))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor={`question-${qIndex}`}>Énoncé de la question</Label>
                <Textarea 
                  id={`question-${qIndex}`}
                  value={question.text}
                  onChange={(e) => updateQuestionText(qIndex, e.target.value)}
                  placeholder="Ex: Quelle est la principale source d'énergie renouvelable au Maroc?"
                  className="min-h-20"
                />
              </div>
              
              <div className="space-y-3">
                <Label>Options (cochez la réponse correcte)</Label>
                {question.options.map((option, oIndex) => (
                  <div key={oIndex} className="flex items-center space-x-3">
                    <div 
                      className={`w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer ${
                        option.isCorrect 
                          ? "bg-green-500 border-green-500 text-white" 
                          : "border-gray-300"
                      }`}
                      onClick={() => toggleCorrectOption(qIndex, oIndex)}
                    >
                      {option.isCorrect && <Check className="h-4 w-4" />}
                    </div>
                    <Input 
                      value={option.text}
                      onChange={(e) => updateOptionText(qIndex, oIndex, e.target.value)}
                      placeholder={`Option ${oIndex + 1}`}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
        
        <Button 
          variant="outline" 
          onClick={addQuestion}
          className="w-full py-6 border-dashed flex items-center justify-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Ajouter une question</span>
        </Button>
      </div>
      
      <div className="flex justify-end space-x-3">
        <Button variant="outline">Enregistrer comme brouillon</Button>
        <Button className="bg-brand-blue hover:bg-brand-blue/90">Publier le quiz</Button>
      </div>
    </div>
  );
};

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center space-y-2">
              <span className="text-3xl font-bold text-brand-blue">{LEARNERS.length}</span>
              <span className="text-sm text-gray-500">Apprenants actifs</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center space-y-2">
              <span className="text-3xl font-bold text-brand-teal">62%</span>
              <span className="text-sm text-gray-500">Taux de complétion moyen</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center space-y-2">
              <span className="text-3xl font-bold text-brand-sun">78.6</span>
              <span className="text-sm text-gray-500">Score moyen aux quiz</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Progression des apprenants</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Progression</TableHead>
                <TableHead>Modules complétés</TableHead>
                <TableHead>Score Quiz</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {LEARNERS.map(learner => (
                <TableRow key={learner.id}>
                  <TableCell className="font-medium">{learner.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Progress value={learner.progress} className="h-2 w-24" />
                      <span className="text-sm">{learner.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell>{learner.completed} / 5</TableCell>
                  <TableCell>
                    <span className={`font-medium ${
                      learner.quizScore >= 70 ? "text-green-600" : "text-amber-600"
                    }`}>
                      {learner.quizScore}%
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Matériel de formation</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom du fichier</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Taille</TableHead>
                <TableHead>Date d'ajout</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MATERIALS.map(material => (
                <TableRow key={material.id}>
                  <TableCell className="font-medium flex items-center space-x-2">
                    {material.type === 'video' ? (
                      <Video className="h-4 w-4 text-brand-blue" />
                    ) : (
                      <FileText className="h-4 w-4 text-brand-blue" />
                    )}
                    <span>{material.name}</span>
                  </TableCell>
                  <TableCell>{material.type.toUpperCase()}</TableCell>
                  <TableCell>{material.size}</TableCell>
                  <TableCell>{material.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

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
