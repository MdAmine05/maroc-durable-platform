
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Video, FileText } from "lucide-react";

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

export default Analytics;
