
import React from 'react';
import FormateurLayout from '../components/formateur/FormateurLayout';
import ProfileHeader from '../components/formateur/ProfileHeader';
import Skills from '../components/formateur/Skills';
import CoursesList from '../components/formateur/CoursesList';
import CalendarSection from '../components/formateur/CalendarSection';
import StatsCards from '../components/formateur/StatsCards';

// Données factices pour le formateur
const formateurData = {
  id: 1,
  nom: "Ahmed Bennani",
  specialite: "Expert en Data Science et Intelligence Artificielle",
  photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  biographie: "Ingénieur en IA avec plus de 10 ans d'expérience, j'ai travaillé sur des projets innovants en analyse de données et machine learning. Passionné par l'enseignement, je partage mes connaissances avec des étudiants du monde entier.",
  skills: ["Machine Learning", "Python", "Data Science", "Deep Learning", "TensorFlow", "NLP", "Computer Vision"],
  languages: ["Français", "Anglais", "Arabe"],
  certifications: [
    { title: "PhD en Intelligence Artificielle", issuer: "École Polytechnique", year: "2015" },
    { title: "Certification TensorFlow Developer", issuer: "Google", year: "2018" },
    { title: "AWS Machine Learning Specialty", issuer: "Amazon", year: "2020" }
  ],
  courses: [
    { 
      id: 101, 
      title: "Introduction au Machine Learning avec Python", 
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D", 
      students: 532, 
      rating: 4.8
    },
    { 
      id: 102, 
      title: "Deep Learning Avancé pour l'Analyse d'Images", 
      image: "https://images.unsplash.com/photo-1579403124614-197f69d8187b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNvZGV8ZW58MHx8MHx8fDA%3D", 
      students: 347, 
      rating: 4.6
    },
    { 
      id: 103, 
      title: "Big Data et Spark pour l'Analyse en Temps Réel", 
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGJpZyUyMGRhdGF8ZW58MHx8MHx8fDA%3D", 
      students: 215, 
      rating: 4.5
    }
  ],
  sessions: [
    { id: 1, date: "2025-04-30T10:00:00", title: "Webinar: Introduction à TensorFlow" },
    { id: 2, date: "2025-05-05T14:00:00", title: "Session de questions-réponses" },
    { id: 3, date: "2025-05-10T11:00:00", title: "Atelier pratique: Réseaux de neurones" }
  ],
  availableSlots: [
    { id: 1, date: "2025-04-29T09:00:00", timeRange: "09:00 - 10:00", type: "Coaching individuel" },
    { id: 2, date: "2025-04-29T14:00:00", timeRange: "14:00 - 15:00", type: "Consultation projet" },
    { id: 3, date: "2025-04-30T16:00:00", timeRange: "16:00 - 17:00", type: "Session de mentorat" }
  ],
  stats: {
    totalCourses: 12,
    coursesTrend: 25,
    totalStudents: 2850,
    studentsTrend: 15,
    averageRating: 4.7,
    ratingTrend: 5
  }
};

const Formateur2 = () => {
  return (
    <FormateurLayout>
      <div className="max-w-7xl mx-auto">
        <ProfileHeader formateur={formateurData} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Skills 
              skills={formateurData.skills} 
              languages={formateurData.languages} 
              certifications={formateurData.certifications} 
            />
          </div>
          
          <div className="lg:col-span-2">
            <StatsCards stats={formateurData.stats} />
            <CoursesList courses={formateurData.courses} />
            <CalendarSection 
              sessions={formateurData.sessions} 
              availableSlots={formateurData.availableSlots} 
            />
          </div>
        </div>
      </div>
    </FormateurLayout>
  );
};

export default Formateur2;
