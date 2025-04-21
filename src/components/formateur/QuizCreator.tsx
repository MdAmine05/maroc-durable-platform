
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Check } from "lucide-react";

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
    newQuestions[questionIndex].options.forEach(opt => opt.isCorrect = false);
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

export default QuizCreator;
