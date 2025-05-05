
import { useState, useEffect } from 'react';
import { ArrowLeft, Menu, X, Book, CheckCircle, PlayCircle, Clock, Download, ChevronRight, ChevronLeft, FileText, FileImage, ExternalLink, GraduationCap } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Link } from 'react-router-dom';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";

// Mock data to simulate a Laravel API response
const mockCourseData = {
  id: 1,
  title: "Introduction au développement web moderne",
  examLink: "/quiz", // Added exam link
  modules: [
    {
      id: 1,
      title: "Introduction à HTML5",
      description: "Découvrez les bases du HTML5 et comment structurer votre contenu web efficacement.",
      duration: "45 min",
      contentType: "video", // Added content type
      contentUrl: "https://example.com/video1.mp4",
      thumbnailUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      completed: true,
      resources: [
        { id: 1, title: "Guide HTML5", type: "PDF", url: "#" },
        { id: 2, title: "Cheatsheet des balises", type: "PDF", url: "#" }
      ]
    },
    {
      id: 2,
      title: "CSS Fondamentaux",
      description: "Maîtrisez les concepts essentiels du CSS pour styliser vos pages web avec élégance.",
      duration: "52 min",
      contentType: "pdf", // Added content type
      contentUrl: "https://example.com/css-fundamentals.pdf",
      thumbnailUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      completed: true,
      resources: [
        { id: 3, title: "Guide des sélecteurs CSS", type: "PDF", url: "#" },
        { id: 4, title: "Flexbox expliqué", type: "PDF", url: "#" }
      ]
    },
    {
      id: 3,
      title: "JavaScript Bases - Quiz",
      description: "Testez vos connaissances sur les fondamentaux de JavaScript.",
      duration: "15 min",
      contentType: "quiz", // Quiz content type
      quiz: {
        questions: [
          {
            id: 1,
            text: "Quelle est la syntaxe correcte pour déclarer une variable constante en JavaScript?",
            options: [
              { id: "a", text: "var x = 5;" },
              { id: "b", text: "let x = 5;" },
              { id: "c", text: "const x = 5;" },
              { id: "d", text: "int x = 5;" }
            ],
            correctAnswer: "c"
          },
          {
            id: 2,
            text: "Comment accéder au premier élément d'un tableau nommé 'array' en JavaScript?",
            options: [
              { id: "a", text: "array[0]" },
              { id: "b", text: "array[1]" },
              { id: "c", text: "array.first()" },
              { id: "d", text: "array.get(1)" }
            ],
            correctAnswer: "a"
          },
          {
            id: 3,
            text: "Quelle méthode est utilisée pour ajouter un élément à la fin d'un tableau?",
            options: [
              { id: "a", text: "push()" },
              { id: "b", text: "append()" },
              { id: "c", text: "add()" },
              { id: "d", text: "insert()" }
            ],
            correctAnswer: "a"
          }
        ]
      },
      thumbnailUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
      completed: false,
      active: true,
      resources: [
        { id: 5, title: "Introduction à JavaScript", type: "PDF", url: "#" },
        { id: 6, title: "Exercices pratiques", type: "ZIP", url: "#" }
      ]
    },
    {
      id: 4,
      title: "Responsive Design",
      description: "Techniques pour rendre vos sites adaptables à tous les appareils.",
      duration: "48 min",
      contentType: "image", // Added content type
      contentUrl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
      thumbnailUrl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
      completed: false,
      resources: [
        { id: 7, title: "Guide Media Queries", type: "PDF", url: "#" }
      ]
    },
    {
      id: 5,
      title: "Introduction à React",
      description: "Découvrez React, la bibliothèque JavaScript pour construire des interfaces utilisateur.",
      duration: "75 min",
      contentType: "video", // Added content type
      contentUrl: "https://example.com/video5.mp4",
      thumbnailUrl: "https://images.unsplash.com/photo-1531297484001-80022131f5a1",
      completed: false,
      resources: [
        { id: 8, title: "React Essentials", type: "PDF", url: "#" },
        { id: 9, title: "Code source des exemples", type: "ZIP", url: "#" }
      ]
    },
    {
      id: 6,
      title: "Bonnes pratiques",
      description: "Apprenez les bonnes pratiques du développement web moderne pour des applications performantes et maintenables.",
      duration: "40 min",
      contentType: "text", // New text content type
      contentText: "Le développement web moderne exige l'adoption de bonnes pratiques pour garantir des applications performantes, sécurisées et maintenables. Voici quelques principes essentiels :\n\n1. **Écrire un code propre et lisible** - Utilisez une indentation cohérente, des noms de variables descriptifs et des commentaires pertinents.\n\n2. **Optimiser les performances** - Minimisez les requêtes HTTP, compressez les ressources et utilisez la mise en cache.\n\n3. **Sécuriser vos applications** - Protégez-vous contre les injections SQL, le XSS et autres vulnérabilités.\n\n4. **Concevoir des interfaces responsives** - Assurez-vous que votre site s'affiche correctement sur tous les appareils.\n\n5. **Tester régulièrement** - Implémentez des tests unitaires, d'intégration et end-to-end.\n\n6. **Utiliser le versioning** - Adoptez Git pour suivre les modifications et collaborer efficacement.\n\n7. **Documenter votre code** - Facilitez la maintenance et l'évolution de votre projet.\n\nEn suivant ces bonnes pratiques, vous améliorerez significativement la qualité de vos applications web.",
      thumbnailUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
      completed: false,
      resources: [
        { id: 10, title: "Guide des bonnes pratiques", type: "PDF", url: "#" }
      ]
    }
  ]
};

// Main component orchestrating the entire display
const CoursePlayer = () => {
  // State to manage the currently active module
  const [activeModuleId, setActiveModuleId] = useState(3); // Default active module is the 3rd (JavaScript)
  
  // State to control sidebar visibility on mobile
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // State to store user notes
  const [notes, setNotes] = useState('');
  
  // Toast notifications
  const { toast } = useToast();
  
  // Get active module from mocked data
  const activeModule = mockCourseData.modules.find(module => module.id === activeModuleId);
  
  // Calculate course progress percentage
  const completedModules = mockCourseData.modules.filter(module => module.completed).length;
  const progressPercentage = Math.round((completedModules / mockCourseData.modules.length) * 100);
  
  // Navigate to previous module
  const goToPreviousModule = () => {
    const currentIndex = mockCourseData.modules.findIndex(module => module.id === activeModuleId);
    if (currentIndex > 0) {
      setActiveModuleId(mockCourseData.modules[currentIndex - 1].id);
    }
  };
  
  // Navigate to next module
  const goToNextModule = () => {
    const currentIndex = mockCourseData.modules.findIndex(module => module.id === activeModuleId);
    if (currentIndex < mockCourseData.modules.length - 1) {
      setActiveModuleId(mockCourseData.modules[currentIndex + 1].id);
    }
  };
  
  // Auto-close sidebar on mobile after selecting a module
  const handleModuleSelect = (moduleId: number) => {
    setActiveModuleId(moduleId);
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };
  
  // Save notes (simulated)
  const saveNotes = () => {
    // Here we could send notes to Laravel API
    console.log("Notes saved:", notes);
    toast({
      title: "Notes sauvegardées",
      description: "Vos notes ont été enregistrées avec succès.",
    });
  };
  
  // Handle sidebar closing on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    
    // Initial setup
    handleResize();
    
    // Event listener for resizing
    window.addEventListener('resize', handleResize);
    
    // Cleanup listener when component unmounts
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header (fixed top navigation bar) */}
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1 pt-16"> {/* pt-16 to compensate for fixed header height */}
        {/* Sidebar (side bar with module list) */}
        <Sidebar 
          modules={mockCourseData.modules}
          activeModuleId={activeModuleId}
          isOpen={sidebarOpen}
          closeSidebar={() => setSidebarOpen(false)}
          onModuleSelect={handleModuleSelect}
          progress={progressPercentage}
        />
        
        {/* Main content */}
        <main className={`flex-1 transition-all duration-300 flex justify-center ${sidebarOpen ? 'md:ml-60' : ''}`}>
          <div className="w-full max-w-4xl px-4 py-4">
            {activeModule && (
              <>
                {/* Module title and description */}
                <div className="mb-4">
                  <h1 className="text-2xl font-bold mb-1">{activeModule.title}</h1>
                  <p className="text-gray-600">{activeModule.description}</p>
                </div>
                
                {/* Content player (handles different content types) */}
                <ContentPlayer 
                  contentType={activeModule.contentType}
                  contentUrl={activeModule.contentUrl}
                  contentText={activeModule.contentText}
                  thumbnailUrl={activeModule.thumbnailUrl} 
                  quiz={activeModule.quiz}
                />
                
                {/* Module navigation */}
                <ModuleNav 
                  currentIndex={mockCourseData.modules.findIndex(m => m.id === activeModuleId)}
                  totalModules={mockCourseData.modules.length}
                  onPrevious={goToPreviousModule}
                  onNext={goToNextModule}
                />
                
                {/* Final Exam Link - shown only when reaching the last module */}
                {activeModuleId === mockCourseData.modules[mockCourseData.modules.length - 1].id && (
                  <FinalExam examLink={mockCourseData.examLink} />
                )}
                
                {/* Exercises section */}
                <Exercises moduleId={activeModuleId} />
                
                {/* Resources and Notes section (side by side on desktop, stacked on mobile) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <Resources resources={activeModule.resources} />
                  <Notes 
                    value={notes} 
                    onChange={(e) => setNotes(e.target.value)} 
                    onSave={saveNotes} 
                  />
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

// Header component: Fixed top navigation bar
const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-20 h-16">
      <div className="h-full flex items-center justify-between px-4">
        {/* Button to show/hide sidebar on mobile */}
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-md hover:bg-gray-100"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-6 w-6" />
        </button>
        
        {/* Platform logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="/lovable-uploads/880c57f9-7ab0-4214-80fd-419aa603d8a6.png" 
            alt="FMDD" 
            className="h-8 w-8 object-contain mr-2" 
          />
          <span className="font-bold text-lg text-brand-blue">Formations FMDD</span>
        </Link>
        
        {/* "Back to dashboard" link */}
        <Link 
          to="/formations" 
          className="flex items-center text-sm font-medium hover:underline text-brand-blue"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Retour aux formations
        </Link>
      </div>
    </header>
  );
};

// Sidebar component: Side bar with module list
const Sidebar = ({ 
  modules, 
  activeModuleId, 
  isOpen, 
  closeSidebar, 
  onModuleSelect, 
  progress 
}: { 
  modules: any[], 
  activeModuleId: number, 
  isOpen: boolean, 
  closeSidebar: () => void, 
  onModuleSelect: (id: number) => void, 
  progress: number 
}) => {
  return (
    <>
      {/* Overlay to close sidebar on mobile when clicking outside */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={closeSidebar}
        ></div>
      )}
      
      {/* Main sidebar */}
      <aside 
        className={`fixed md:sticky top-16 h-[calc(100vh-4rem)] bg-white shadow-md overflow-y-auto z-30 transition-all duration-300 ${
          isOpen ? 'left-0 w-60' : '-left-60 md:left-0 md:w-0'
        }`}
      >
        <div className="p-3">
          {/* Close button on mobile */}
          <div className="flex justify-between items-center mb-3 md:hidden">
            <h2 className="font-bold text-lg">Modules du cours</h2>
            <button 
              onClick={closeSidebar}
              className="p-1 rounded-full hover:bg-gray-100"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          {/* Global course progress bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progression du cours</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          
          {/* Module list */}
          <ul className="space-y-1.5">
            {modules.map((module) => (
              <li key={module.id}>
                <button
                  onClick={() => onModuleSelect(module.id)}
                  className={`w-full text-left p-2.5 rounded-lg flex items-start transition-colors ${
                    module.id === activeModuleId 
                      ? 'bg-blue-50 border-l-4 border-brand-blue' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  {/* Module status icon (completed, active, or upcoming) */}
                  <div className="mr-2.5 mt-0.5">
                    {module.completed ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : module.id === activeModuleId ? (
                      <PlayCircle className="h-5 w-5 text-brand-blue" />
                    ) : (
                      <Book className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-medium text-sm">{module.title}</h3>
                    
                    {/* Module duration */}
                    <div className="flex items-center mt-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      <span>{module.duration}</span>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};

// ContentPlayer component: Handles different content types including quizzes
const ContentPlayer = ({ 
  contentType, 
  contentUrl, 
  contentText,
  thumbnailUrl,
  quiz
}: { 
  contentType: string, 
  contentUrl?: string, 
  contentText?: string,
  thumbnailUrl: string,
  quiz?: any
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const { toast } = useToast();

  const handleActionClick = () => {
    console.log(`Opening ${contentType} content: ${contentUrl}`);
    if (contentType === "pdf") {
      window.open(contentUrl, "_blank");
    }
  };

  const handleAnswerSelect = (answer: string) => {
    if (!quiz) return;
    
    setSelectedAnswers(prev => ({
      ...prev,
      [quiz.questions[currentQuestionIndex].id]: answer
    }));
  };

  const handleNextQuestion = () => {
    if (!quiz) return;
    
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate score
      let correct = 0;
      quiz.questions.forEach((question: any) => {
        if (selectedAnswers[question.id] === question.correctAnswer) {
          correct++;
        }
      });
      
      const scorePercentage = Math.round((correct / quiz.questions.length) * 100);
      setQuizScore(scorePercentage);
      setQuizCompleted(true);
      
      toast({
        title: scorePercentage >= 70 ? "Quiz réussi!" : "Quiz terminé",
        description: scorePercentage >= 70 
          ? `Félicitations! Vous avez obtenu ${scorePercentage}%` 
          : `Vous avez obtenu ${scorePercentage}%. Vous pouvez réessayer.`,
        variant: scorePercentage >= 70 ? "default" : "destructive"
      });
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setQuizCompleted(false);
    setQuizScore(0);
  };

  // Render quiz content
  if (contentType === "quiz" && quiz) {
    if (quizCompleted) {
      return (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold mb-2">Quiz terminé</h2>
            <div className="inline-flex items-center justify-center p-4 bg-gray-100 rounded-full mb-4">
              <span className={`text-3xl font-bold ${quizScore >= 70 ? 'text-green-600' : 'text-red-500'}`}>
                {quizScore}%
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              {quizScore >= 70 
                ? "Félicitations! Vous avez réussi ce quiz." 
                : "Vous n'avez pas atteint le score minimum requis. Vous pouvez réessayer."}
            </p>
            <Button 
              onClick={resetQuiz} 
              className="bg-brand-blue hover:bg-brand-blue/90"
            >
              Réessayer le quiz
            </Button>
          </div>
        </div>
      );
    }

    const question = quiz.questions[currentQuestionIndex];
    return (
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-500 mb-1">
              <span>Question {currentQuestionIndex + 1}/{quiz.questions.length}</span>
              <span>{Math.round(((currentQuestionIndex + 1) / quiz.questions.length) * 100)}%</span>
            </div>
            <Progress 
              value={((currentQuestionIndex + 1) / quiz.questions.length) * 100} 
              className="h-2"
            />
          </div>
          
          <h3 className="text-lg font-semibold mb-4">{question.text}</h3>
          
          <RadioGroup 
            value={selectedAnswers[question.id] || ""}
            onValueChange={handleAnswerSelect}
            className="space-y-3 mb-6"
          >
            {question.options.map((option: any) => (
              <div key={option.id} className="flex items-center space-x-2 border p-3 rounded-md hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value={option.id} id={`option-${option.id}`} />
                <label 
                  htmlFor={`option-${option.id}`} 
                  className="flex-grow cursor-pointer"
                >
                  {option.text}
                </label>
              </div>
            ))}
          </RadioGroup>
          
          <div className="flex justify-end">
            <Button 
              onClick={handleNextQuestion}
              disabled={!selectedAnswers[question.id]}
              className="bg-brand-blue hover:bg-brand-blue/90"
            >
              {currentQuestionIndex === quiz.questions.length - 1 ? "Terminer" : "Question suivante"}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // If content is text type, render formatted text content
  if (contentType === "text" && contentText) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 prose max-w-none">
        {contentText.split('\n\n').map((paragraph, index) => {
          // Handle markdown-style bold text with **
          const formattedText = paragraph.replace(
            /\*\*(.*?)\*\*/g, 
            '<strong>$1</strong>'
          );
          
          return (
            <p 
              key={index} 
              className="mb-4 last:mb-0"
              dangerouslySetInnerHTML={{ __html: formattedText }}
            />
          );
        })}
      </div>
    );
  }

  // For other content types (video, pdf, image)
  return (
    <div className="aspect-video bg-black rounded-lg overflow-hidden mb-6 relative">
      {/* Display content based on type */}
      <img 
        src={thumbnailUrl} 
        alt="Contenu du cours" 
        className="w-full h-full object-cover"
      />
      
      {/* Content-specific action button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <button 
          className="bg-white bg-opacity-75 rounded-full p-4 hover:bg-opacity-100 transition-opacity"
          aria-label={`Accéder au contenu ${contentType}`}
          onClick={handleActionClick}
        >
          {contentType === "video" && (
            <PlayCircle className="h-12 w-12 text-brand-blue" />
          )}
          {contentType === "pdf" && (
            <FileText className="h-12 w-12 text-brand-blue" />
          )}
          {contentType === "quiz" && (
            <FileText className="h-12 w-12 text-brand-blue" />
          )}
          {contentType === "image" && (
            <FileImage className="h-12 w-12 text-brand-blue" />
          )}
        </button>
      </div>
      
      {/* Content type indicator */}
      <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-full text-xs uppercase">
        {contentType}
      </div>
    </div>
  );
};

// New component for Final Exam Link
const FinalExam = ({ examLink }: { examLink: string }) => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-indigo-100 rounded-lg p-4 mt-5 mb-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-3 md:mb-0">
          <div className="flex items-center">
            <GraduationCap className="h-6 w-6 text-brand-blue mr-2" />
            <h2 className="text-lg font-bold">Examen Final</h2>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            Félicitations pour avoir terminé tous les modules! Êtes-vous prêt à valider vos connaissances?
          </p>
        </div>
        <Link to={examLink}>
          <Button
            className="bg-brand-blue hover:bg-brand-blue/90 flex items-center"
          >
            <span>Commencer l'examen</span>
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

// ModuleNav component: Navigation between modules (previous/next)
const ModuleNav = ({ 
  currentIndex, 
  totalModules, 
  onPrevious, 
  onNext 
}: { 
  currentIndex: number, 
  totalModules: number, 
  onPrevious: () => void, 
  onNext: () => void 
}) => {
  return (
    <div className="flex justify-between items-center my-4">
      <Button
        onClick={onPrevious}
        disabled={currentIndex === 0}
        variant="outline"
        className="flex items-center"
        aria-label="Module précédent"
      >
        <ChevronLeft className="h-5 w-5 mr-1" />
        <span>Précédent</span>
      </Button>
      
      <span className="text-sm text-gray-500">
        Module {currentIndex + 1} sur {totalModules}
      </span>
      
      <Button
        onClick={onNext}
        disabled={currentIndex === totalModules - 1}
        variant="outline"
        className="flex items-center"
        aria-label="Module suivant"
      >
        <span>Suivant</span>
        <ChevronRight className="h-5 w-5 ml-1" />
      </Button>
    </div>
  );
};

// Exercises component: Panel to start exercises
const Exercises = ({ moduleId }: { moduleId: number }) => {
  // Could use moduleId to fetch specific exercises for this module
  const { toast } = useToast();
  
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-3 md:mb-0">
          <h2 className="text-lg font-bold mb-1">Exercices pratiques</h2>
          <p className="text-sm text-gray-600">Consolidez vos connaissances avec ces exercices interactifs</p>
        </div>
        <Button
          className="bg-brand-blue hover:bg-brand-blue/90"
          onClick={() => toast({
            title: "Exercices en cours de chargement",
            description: "Préparation des exercices pour le module " + moduleId,
          })}
        >
          Démarrer les exercices
        </Button>
      </div>
    </div>
  );
};

// Resources component: List of downloadable resources
const Resources = ({ resources }: { resources: any[] }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h2 className="text-lg font-bold mb-3">Ressources</h2>
      
      {resources.length === 0 ? (
        <p className="text-gray-500 text-sm">Aucune ressource disponible pour ce module.</p>
      ) : (
        <ul className="space-y-2">
          {resources.map(resource => (
            <li key={resource.id}>
              <a 
                href={resource.url} 
                className="flex items-start p-2.5 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <Download className="h-5 w-5 mr-2 text-brand-blue" />
                <div>
                  <h3 className="font-medium text-sm">{resource.title}</h3>
                  <span className="text-xs text-gray-500">{resource.type}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// Notes component: Note-taking area
const Notes = ({ 
  value, 
  onChange, 
  onSave 
}: { 
  value: string, 
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, 
  onSave: () => void 
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h2 className="text-lg font-bold mb-3">Mes notes</h2>
      
      <Textarea
        value={value}
        onChange={onChange}
        className="w-full h-40 text-sm resize-none"
        placeholder="Prenez des notes pendant que vous suivez le cours..."
      />
      
      <div className="mt-2 flex justify-end">
        <Button
          onClick={onSave}
          className="bg-brand-blue hover:bg-brand-blue/90"
        >
          Sauvegarder
        </Button>
      </div>
    </div>
  );
};

export default CoursePlayer;
