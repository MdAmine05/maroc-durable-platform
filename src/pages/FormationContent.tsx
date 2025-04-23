
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Progress } from "./Progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { 
  BookOpen, 
  Video, 
  FileText, 
  Check, 
  GraduationCap, 
  ArrowRight, 
  Timer,
  Award
} from "lucide-react";

// Mock formation data
const FORMATION_DATA = {
  id: 1,
  title: "Compétences en communication",
  description: "Formation sur les compétences essentielles en communication pour améliorer vos interactions professionnelles.",
  domain: "Soft Skills",
  duration: "3h",
  progress: 75,
  instructor: "Dr. Ahmed Berrada",
  modules: [
    {
      id: 1,
      title: "Introduction à la communication efficace",
      duration: "45min",
      status: "completed", // completed, in-progress, not-started
      type: "video",
      content: "https://www.youtube.com/embed/dQw4w9WgXcQ", // example video URL
      description: "Ce module présente les principes fondamentaux d'une communication efficace."
    },
    {
      id: 2,
      title: "Techniques d'écoute active",
      duration: "30min",
      status: "completed",
      type: "video",
      content: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Apprenez à écouter activement pour mieux comprendre vos interlocuteurs."
    },
    {
      id: 3,
      title: "Communication non verbale",
      duration: "1h",
      status: "in-progress",
      type: "document",
      content: "/path/to/document.pdf",
      description: "Découvrez l'importance de la communication non verbale dans vos interactions."
    },
    {
      id: 4,
      title: "Exercices pratiques",
      duration: "45min",
      status: "not-started",
      type: "interactive",
      description: "Mettez en pratique vos compétences avec ces exercices interactifs."
    },
    {
      id: 5,
      title: "Quiz final",
      duration: "15min",
      status: "not-started",
      type: "quiz",
      description: "Testez vos connaissances avec ce quiz final sur les compétences en communication."
    }
  ]
};

// Mock quiz questions
const QUIZ_DATA = [
  {
    id: 1,
    question: "Quel est l'élément le plus important de l'écoute active ?",
    options: [
      { id: "a", text: "Interrompre pour montrer son intérêt" },
      { id: "b", text: "Maintenir un contact visuel" },
      { id: "c", text: "Reformuler pour confirmer la compréhension" },
      { id: "d", text: "Prendre des notes constamment" }
    ],
    correctAnswer: "c"
  },
  {
    id: 2,
    question: "Quel pourcentage de notre communication est non verbale selon les études ?",
    options: [
      { id: "a", text: "30%" },
      { id: "b", text: "55%" },
      { id: "c", text: "70%" },
      { id: "d", text: "93%" }
    ],
    correctAnswer: "c"
  },
  {
    id: 3,
    question: "Quelle technique permet de gérer efficacement un conflit ?",
    options: [
      { id: "a", text: "L'évitement" },
      { id: "b", text: "L'affrontement direct" },
      { id: "c", text: "La communication assertive" },
      { id: "d", text: "Le jugement rapide" }
    ],
    correctAnswer: "c"
  }
];

const VideoPlayer = ({ url }: { url: string }) => {
  return (
    <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
      <iframe 
        src={url} 
        className="w-full h-full" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowFullScreen
      ></iframe>
    </div>
  );
};

const DocumentViewer = ({ url }: { url: string }) => {
  return (
    <div className="aspect-[3/4] max-h-[600px] bg-gray-100 rounded-lg overflow-hidden flex flex-col items-center justify-center p-6">
      <FileText size={48} className="text-gray-400 mb-4" />
      <p className="text-gray-500 mb-2">Document PDF</p>
      <Button className="bg-brand-blue hover:bg-brand-blue/90 text-white">
        <BookOpen className="mr-2 h-4 w-4" /> Voir le document
      </Button>
    </div>
  );
};

const QuizComponent = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  
  const handleAnswerSelect = (answerId: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [QUIZ_DATA[currentQuestion].id]: answerId
    }));
  };
  
  const handleNext = () => {
    if (currentQuestion < QUIZ_DATA.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Calculate score
      let correctAnswers = 0;
      QUIZ_DATA.forEach(question => {
        if (selectedAnswers[question.id] === question.correctAnswer) {
          correctAnswers++;
        }
      });
      
      const finalScore = Math.round((correctAnswers / QUIZ_DATA.length) * 100);
      setScore(finalScore);
      setQuizCompleted(true);
    }
  };
  
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setQuizCompleted(false);
  };
  
  if (quizCompleted) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm shadow-lg">
        <CardHeader className="text-center border-b pb-6">
          <CardTitle className="text-xl text-brand-blue">Quiz Terminé !</CardTitle>
          <CardDescription>Votre score: {score}%</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center">
            {score >= 70 ? (
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-4">
                  <Award className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-green-700">Félicitations !</h3>
                <p className="text-sm text-gray-600 mt-1">Vous avez réussi le quiz avec succès.</p>
              </div>
            ) : (
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-4">
                  <Timer className="h-12 w-12 text-amber-600" />
                </div>
                <h3 className="text-lg font-medium text-amber-700">Encore un peu d'effort !</h3>
                <p className="text-sm text-gray-600 mt-1">Vous devez obtenir au moins 70% pour réussir.</p>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-md mt-4">
              <Button 
                onClick={resetQuiz}
                variant="outline" 
                className="w-full"
              >
                Réessayer
              </Button>
              <Button 
                className="w-full bg-brand-blue hover:bg-brand-blue/90"
              >
                Continuer
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  const question = QUIZ_DATA[currentQuestion];
  
  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg">
      <CardHeader className="border-b pb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-500">Question {currentQuestion + 1}/{QUIZ_DATA.length}</span>
          <span className="text-sm font-medium text-brand-blue">
            {Math.round(((currentQuestion + 1) / QUIZ_DATA.length) * 100)}%
          </span>
        </div>
        <Progress 
          value={((currentQuestion + 1) / QUIZ_DATA.length) * 100} 
          className="h-1.5 mb-4"
          indicatorClassName="bg-brand-blue"
        />
        <CardTitle className="text-xl">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-3">
          {question.options.map(option => (
            <div 
              key={option.id}
              onClick={() => handleAnswerSelect(option.id)} 
              className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                selectedAnswers[question.id] === option.id 
                  ? 'border-brand-blue bg-brand-blue/5' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center mr-3 ${
                  selectedAnswers[question.id] === option.id 
                    ? 'bg-brand-blue text-white' 
                    : 'bg-gray-100'
                }`}>
                  {selectedAnswers[question.id] === option.id && <Check className="h-3 w-3" />}
                </div>
                <span>{option.text}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between pt-2">
        <Button 
          variant="outline" 
          onClick={() => currentQuestion > 0 && setCurrentQuestion(prev => prev - 1)}
          disabled={currentQuestion === 0}
        >
          Question précédente
        </Button>
        <Button 
          onClick={handleNext}
          disabled={!selectedAnswers[question.id]}
          className="bg-brand-blue hover:bg-brand-blue/90"
        >
          {currentQuestion === QUIZ_DATA.length - 1 ? "Terminer" : "Question suivante"}
        </Button>
      </CardFooter>
    </Card>
  );
};

const ModuleStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'completed':
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <Check className="w-3 h-3 mr-1" />
          Terminé
        </span>
      );
    case 'in-progress':
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          <Timer className="w-3 h-3 mr-1" />
          En cours
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          Non commencé
        </span>
      );
  }
};

const ModuleTypeIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'video':
      return <Video className="w-5 h-5 text-brand-blue" />;
    case 'document':
      return <FileText className="w-5 h-5 text-brand-teal" />;
    case 'quiz':
      return <GraduationCap className="w-5 h-5 text-brand-fieldDark" />;
    default:
      return <BookOpen className="w-5 h-5 text-brand-teal" />;
  }
};

const FormationContent = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedModuleId, setSelectedModuleId] = useState<number>(FORMATION_DATA.modules[0].id);
  
  const selectedModule = FORMATION_DATA.modules.find(module => module.id === selectedModuleId);
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        {/* Formation Header */}
        <div className="mb-8 bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{FORMATION_DATA.title}</h1>
              <p className="text-gray-600 mt-2">{FORMATION_DATA.description}</p>
              
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="inline-flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  <BookOpen className="w-4 h-4" />
                  {FORMATION_DATA.domain}
                </span>
                <span className="inline-flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  <Timer className="w-4 h-4" />
                  {FORMATION_DATA.duration}
                </span>
                <span className="inline-flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  <Award className="w-4 h-4" />
                  {FORMATION_DATA.instructor}
                </span>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 w-full md:w-72">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium">Votre progression</h3>
                <span className="text-brand-blue font-medium">{FORMATION_DATA.progress}%</span>
              </div>
              <Progress 
                value={FORMATION_DATA.progress} 
                className="h-2.5 mb-3"
                indicatorClassName="bg-gradient-to-r from-brand-teal to-brand-blue"
              />
              <div className="text-sm text-gray-600">
                {Math.round(FORMATION_DATA.modules.filter(m => m.status === 'completed').length / FORMATION_DATA.modules.length * 100)}% des modules terminés
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content Area with Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Module List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50">
                <h2 className="font-semibold text-gray-800">Modules</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {FORMATION_DATA.modules.map(module => (
                  <div 
                    key={module.id}
                    onClick={() => setSelectedModuleId(module.id)}
                    className={`p-4 cursor-pointer transition-colors ${
                      module.id === selectedModuleId ? 'bg-brand-blue/5 border-l-4 border-brand-blue' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        <ModuleTypeIcon type={module.type} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-medium ${module.id === selectedModuleId ? 'text-brand-blue' : 'text-gray-800'}`}>
                          {module.title}
                        </h3>
                        <div className="flex items-center justify-between mt-2">
                          <ModuleStatusBadge status={module.status} />
                          <span className="text-xs text-gray-500">{module.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <h2 className="font-semibold text-xl text-gray-800">{selectedModule?.title}</h2>
                <p className="text-gray-600 mt-1">{selectedModule?.description}</p>
              </div>
              
              <div className="p-5">
                {selectedModule?.type === 'video' && (
                  <VideoPlayer url={selectedModule.content as string} />
                )}
                
                {selectedModule?.type === 'document' && (
                  <DocumentViewer url={selectedModule.content as string} />
                )}
                
                {selectedModule?.type === 'quiz' && (
                  <QuizComponent />
                )}
                
                {selectedModule?.type === 'interactive' && (
                  <div className="p-8 bg-gray-50 rounded-lg text-center">
                    <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Exercices pratiques</h3>
                    <p className="text-gray-600 mb-4">Accédez aux exercices pratiques pour mettre en application vos connaissances.</p>
                    <Button className="bg-brand-blue hover:bg-brand-blue/90">
                      Démarrer les exercices
                    </Button>
                  </div>
                )}
              </div>
              
              <div className="p-5 border-t border-gray-100 flex justify-between">
                <Button 
                  variant="outline"
                  disabled={selectedModuleId === FORMATION_DATA.modules[0].id}
                  onClick={() => {
                    const currentIndex = FORMATION_DATA.modules.findIndex(m => m.id === selectedModuleId);
                    if (currentIndex > 0) {
                      setSelectedModuleId(FORMATION_DATA.modules[currentIndex - 1].id);
                    }
                  }}
                >
                  Module précédent
                </Button>
                
                <Button 
                  className="bg-brand-teal hover:bg-brand-teal/90"
                  disabled={selectedModuleId === FORMATION_DATA.modules[FORMATION_DATA.modules.length - 1].id}
                  onClick={() => {
                    const currentIndex = FORMATION_DATA.modules.findIndex(m => m.id === selectedModuleId);
                    if (currentIndex < FORMATION_DATA.modules.length - 1) {
                      setSelectedModuleId(FORMATION_DATA.modules[currentIndex + 1].id);
                    }
                  }}
                >
                  <span>Module suivant</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Notes and Additional Resources */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Mes notes</CardTitle>
                  <CardDescription>Prenez des notes pendant votre formation</CardDescription>
                </CardHeader>
                <CardContent>
                  <textarea 
                    className="w-full h-36 p-3 border border-gray-200 rounded-md text-sm"
                    placeholder="Écrivez vos notes ici..."
                  ></textarea>
                </CardContent>
                <CardFooter className="flex justify-end pt-0">
                  <Button variant="outline" size="sm">Enregistrer</Button>
                </CardFooter>
              </Card>
              
              <Card className="bg-white/80 backdrop-blur-sm shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Ressources additionnelles</CardTitle>
                  <CardDescription>Documents complémentaires à la formation</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center justify-between p-2 border border-gray-100 rounded-md hover:bg-gray-50">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-gray-500 mr-2" />
                        <span className="text-sm">Guide de référence</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <BookOpen className="h-4 w-4" />
                      </Button>
                    </li>
                    <li className="flex items-center justify-between p-2 border border-gray-100 rounded-md hover:bg-gray-50">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-gray-500 mr-2" />
                        <span className="text-sm">Exercices supplémentaires</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <BookOpen className="h-4 w-4" />
                      </Button>
                    </li>
                    <li className="flex items-center justify-between p-2 border border-gray-100 rounded-md hover:bg-gray-50">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-gray-500 mr-2" />
                        <span className="text-sm">Bibliographie</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <BookOpen className="h-4 w-4" />
                      </Button>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FormationContent;
