
import React, { useState } from 'react';
import FormateurLayout from '../components/formateur/FormateurLayout';
import StatsCards from '../components/formateur/StatsCards';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Données factices pour les statistiques
const statsMockData = {
  totalCourses: 12,
  coursesTrend: 25,
  totalStudents: 2850,
  studentsTrend: 15,
  averageRating: 4.7,
  ratingTrend: 5,
  monthlyEnrollments: [
    { name: 'Jan', count: 150 },
    { name: 'Fév', count: 180 },
    { name: 'Mar', count: 200 },
    { name: 'Avr', count: 250 },
    { name: 'Mai', count: 220 },
    { name: 'Juin', count: 280 },
    { name: 'Juil', count: 260 },
    { name: 'Août', count: 240 },
    { name: 'Sept', count: 300 },
    { name: 'Oct', count: 350 },
    { name: 'Nov', count: 380 },
    { name: 'Déc', count: 420 },
  ],
  coursePopularity: [
    { name: 'Machine Learning', students: 532, fill: '#009688' },
    { name: 'Deep Learning', students: 347, fill: '#0D47A1' },
    { name: 'Big Data', students: 215, fill: '#8BC34A' },
    { name: 'Python', students: 175, fill: '#FFC107' },
    { name: 'Data Science', students: 310, fill: '#CDDC39' },
  ],
  studentDemographics: [
    { name: '18-24 ans', value: 25 },
    { name: '25-34 ans', value: 40 },
    { name: '35-44 ans', value: 20 },
    { name: '45+ ans', value: 15 },
  ],
  studentsByCountry: [
    { name: 'France', value: 35 },
    { name: 'Maroc', value: 30 },
    { name: 'Canada', value: 15 },
    { name: 'Belgique', value: 10 },
    { name: 'Autres', value: 10 },
  ]
};

// Couleurs pour les graphiques en camembert
const COLORS = ['#009688', '#0D47A1', '#8BC34A', '#FFC107', '#CDDC39'];

const FormationStats = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('year');

  return (
    <FormateurLayout>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-brand-blue mb-6">Statistiques d'activité</h1>
        
        <StatsCards stats={statsMockData} />
        
        {/* Filtres de période */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-brand-blue">Évolution des inscriptions</h2>
            
            <div className="flex space-x-2">
              <button 
                className={`px-3 py-1.5 text-sm rounded-md ${
                  selectedPeriod === 'month' 
                    ? 'bg-brand-blue text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setSelectedPeriod('month')}
              >
                Mois
              </button>
              <button 
                className={`px-3 py-1.5 text-sm rounded-md ${
                  selectedPeriod === 'quarter' 
                    ? 'bg-brand-blue text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setSelectedPeriod('quarter')}
              >
                Trimestre
              </button>
              <button 
                className={`px-3 py-1.5 text-sm rounded-md ${
                  selectedPeriod === 'year' 
                    ? 'bg-brand-blue text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setSelectedPeriod('year')}
              >
                Année
              </button>
            </div>
          </div>
          
          {/* Graphique à barres des inscriptions mensuelles */}
          <div className="h-[300px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={statsMockData.monthlyEnrollments}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" name="Inscriptions" fill="#009688" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Graphiques en camembert */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Popularité des cours */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-brand-blue mb-4">Popularité des cours</h2>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statsMockData.coursePopularity}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="students"
                  >
                    {statsMockData.coursePopularity.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill || COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Démographie des étudiants */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-brand-blue mb-4">Âge des apprenants</h2>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statsMockData.studentDemographics}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statsMockData.studentDemographics.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Étudiants par pays */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-brand-blue mb-4">Apprenants par pays</h2>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statsMockData.studentsByCountry}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statsMockData.studentsByCountry.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Tendances récentes */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-brand-blue mb-4">Tendances & prévisions</h2>
            <div className="h-[300px] flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-teal mb-2">+18%</div>
                <p className="text-gray-600">d'augmentation prévue pour le prochain trimestre</p>
                <p className="mt-4 text-sm text-gray-500">
                  Basé sur l'analyse des 12 derniers mois de données et les tendances actuelles du marché.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FormateurLayout>
  );
};

export default FormationStats;
