
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Check, FileText } from "lucide-react";
import { Progress } from "@/components/ui/progress";

// Quiz stages
type QuizStage = 'intro' | 'quiz' | 'result';

// Mock quiz data
const QUIZ_DATA = {
  title: "Gestion de l'eau durable",
  description: "Ce quiz évalue vos connaissances sur les techniques de gestion durable de l'eau et les pratiques de conservation au Maroc.",
  duration: "15 minutes",
  questions: [
    {
      id: 1,
      text: "Quelle technique est la plus efficace pour la conservation de l'eau en agriculture?",
      options: [
        { id: "a", text: "Irrigation par aspersion" },
        { id: "b", text: "Irrigation goutte à goutte" },
        { id: "c", text: "Irrigation par inondation" },
        { id: "d", text: "Irrigation par sillons" }
      ],
      correctAnswer: "b"
    },
    {
      id: 2,
      text: "Quel pourcentage approximatif de l'eau douce mondiale est utilisé pour l'agriculture?",
      options: [
        { id: "a", text: "30%" },
        { id: "b", text: "50%" },
        { id: "c", text: "70%" },
        { id: "d", text: "90%" }
      ],
      correctAnswer: "c"
    },
    {
      id: 3,
      text: "Laquelle de ces méthodes est considérée comme une approche durable de collecte d'eau?",
      options: [
        { id: "a", text: "Pompage des nappes phréatiques" },
        { id: "b", text: "Récupération des eaux de pluie" },
        { id: "c", text: "Détournement des rivières" },
        { id: "d", text: "Forage profond" }
      ],
      correctAnswer: "b"
    }
  ]
};

const QuizCertification = () => {
  const [stage, setStage] = useState<QuizStage>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState(0);
  
  const handleStartQuiz = () => {
    setStage('quiz');
    setCurrentQuestion(0);
    setAnswers({});
  };
  
  const handleAnswerSelect = (answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [QUIZ_DATA.questions[currentQuestion].id]: answer
    }));
  };
  
  const handleNextQuestion = () => {
    if (currentQuestion < QUIZ_DATA.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Calculate score
      let correct = 0;
      QUIZ_DATA.questions.forEach(question => {
        if (answers[question.id] === question.correctAnswer) {
          correct++;
        }
      });
      setScore((correct / QUIZ_DATA.questions.length) * 100);
      setStage('result');
    }
  };
  
  const renderIntroScreen = () => (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl text-brand-blue">Quiz: {QUIZ_DATA.title}</CardTitle>
        <CardDescription className="text-lg mt-2">{QUIZ_DATA.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-gray-100 p-4 rounded-md">
          <p className="font-medium">Informations:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Durée: {QUIZ_DATA.duration}</li>
            <li>Nombre de questions: {QUIZ_DATA.questions.length}</li>
            <li>Score minimum requis: 70%</li>
          </ul>
        </div>
        <div className="bg-brand-teal/10 p-4 rounded-md">
          <p className="font-medium text-brand-teal">Conseils:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-700">
            <li>Lisez attentivement chaque question</li>
            <li>Vous pouvez revenir en arrière pour vérifier vos réponses</li>
            <li>Un certificat vous sera délivré en cas de réussite</li>
          </ul>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center pb-6">
        <Button 
          onClick={handleStartQuiz} 
          className="bg-brand-blue hover:bg-brand-blue/90 text-white px-8 py-3"
        >
          Commencer le Quiz
        </Button>
      </CardFooter>
    </Card>
  );
  
  const renderQuizScreen = () => {
    const question = QUIZ_DATA.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / QUIZ_DATA.questions.length) * 100;
    
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-500">Question {currentQuestion + 1}/{QUIZ_DATA.questions.length}</span>
            <span className="text-sm text-gray-500">{Math.round(progress)}% complété</span>
          </div>
          <Progress value={progress} className="h-2 mb-4" />
          <CardTitle className="text-xl text-brand-blue">{question.text}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup 
            value={answers[question.id] || ""}
            onValueChange={handleAnswerSelect}
            className="space-y-3"
          >
            {question.options.map(option => (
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
        </CardContent>
        <CardFooter className="flex justify-between pt-4">
          <Button 
            variant="outline" 
            onClick={() => currentQuestion > 0 && setCurrentQuestion(prev => prev - 1)}
            disabled={currentQuestion === 0}
          >
            Question précédente
          </Button>
          <Button 
            onClick={handleNextQuestion}
            disabled={!answers[question.id]}
            className="bg-brand-blue hover:bg-brand-blue/90 text-white"
          >
            {currentQuestion === QUIZ_DATA.questions.length - 1 ? "Terminer" : "Question suivante"}
          </Button>
        </CardFooter>
      </Card>
    );
  };
  
  const renderResultScreen = () => (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl mb-2">
          {score >= 70 ? 
            "Félicitations! 🎉" : 
            "Vous avez presque réussi"}
        </CardTitle>
        <CardDescription className="text-lg">
          {score >= 70 ? 
            "Vous avez réussi le quiz avec succès!" : 
            "Continuez à améliorer vos connaissances et réessayez!"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-4 bg-gray-100 rounded-full mb-2">
            <span className="text-3xl font-bold text-brand-blue">{Math.round(score)}%</span>
          </div>
          <p className="text-gray-600">Votre score</p>
        </div>
        
        <div className="p-4 rounded-md bg-gray-100">
          <h3 className="font-medium mb-2">Récapitulatif:</h3>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Questions correctes: {Math.round(score * QUIZ_DATA.questions.length / 100)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>Questions incorrectes: {QUIZ_DATA.questions.length - Math.round(score * QUIZ_DATA.questions.length / 100)}</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col md:flex-row items-center justify-center space-y-3 md:space-y-0 md:space-x-4 pt-4">
        {score >= 70 && (
          <Button className="flex items-center space-x-2 bg-brand-blue hover:bg-brand-blue/90 text-white">
            <FileText size={18} />
            <span>Télécharger certificat (PDF)</span>
          </Button>
        )}
        <Button 
          variant="outline" 
          onClick={handleStartQuiz}
          className="border-brand-teal text-brand-teal hover:bg-brand-teal/10"
        >
          Réessayer le quiz
        </Button>
      </CardFooter>
    </Card>
  );
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-brand-blue">Quiz & Certification</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Testez vos connaissances et obtenez des certifications dans divers domaines du développement durable.
          </p>
        </div>
        
        {stage === 'intro' && renderIntroScreen()}
        {stage === 'quiz' && renderQuizScreen()}
        {stage === 'result' && renderResultScreen()}
      </main>
      <Footer />
    </div>
  );
};

export default QuizCertification;
