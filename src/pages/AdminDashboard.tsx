
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Mock data for recent users
const RECENT_USERS = [
  { id: 1, name: "Hamid Ouzzani", email: "hamid.ouzzani@gmail.com", role: "Apprenant", date: "2023-11-18", lastActive: "2023-11-20" },
  { id: 2, name: "Nadia Bennani", email: "nadia.bennani@gmail.com", role: "Formateur", date: "2023-11-15", lastActive: "2023-11-20" },
  { id: 3, name: "Rachid Chakir", email: "rachid.chakir@gmail.com", role: "Apprenant", date: "2023-11-12", lastActive: "2023-11-19" },
  { id: 4, name: "Leila Zaoui", email: "leila.zaoui@gmail.com", role: "Apprenant", date: "2023-11-10", lastActive: "2023-11-18" },
  { id: 5, name: "Omar Tazi", email: "omar.tazi@gmail.com", role: "Formateur", date: "2023-11-08", lastActive: "2023-11-20" },
];

// Mock data for formations
const FORMATIONS = [
  { id: 1, title: "Gestion de l'eau durable", learners: 45, completion: 72, quiz: 84 },
  { id: 2, title: "Énergie renouvelable au Maroc", learners: 78, completion: 66, quiz: 79 },
  { id: 3, title: "Agriculture biologique", learners: 36, completion: 85, quiz: 92 },
  { id: 4, title: "Économie sociale et solidaire", learners: 28, completion: 58, quiz: 76 },
  { id: 5, title: "Gestion des déchets", learners: 62, completion: 74, quiz: 88 },
];

// Mock data for charts
const monthlySignups = [
  { name: 'Jan', apprenants: 45, formateurs: 8 },
  { name: 'Fév', apprenants: 52, formateurs: 10 },
  { name: 'Mar', apprenants: 68, formateurs: 12 },
  { name: 'Avr', apprenants: 75, formateurs: 14 },
  { name: 'Mai', apprenants: 90, formateurs: 15 },
  { name: 'Juin', apprenants: 120, formateurs: 18 },
];

const domainDistribution = [
  { name: 'Énergie', value: 35 },
  { name: 'Eau', value: 25 },
  { name: 'Agriculture', value: 20 },
  { name: 'Éco. Sociale', value: 10 },
  { name: 'Environnement', value: 15 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

// KPI data
const KPI_DATA = {
  totalUsers: 365,
  newUsersThisMonth: 42,
  activeFormations: 8,
  averageCompletion: 72,
  quizPassRate: 84,
  totalCertificates: 198
};

const AdminDashboard = () => {
  const [timeframeUsers, setTimeframeUsers] = useState("month");
  const [timeframeActivities, setTimeframeActivities] = useState("week");
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-brand-blue">Tableau de Bord Admin</h1>
          <p className="text-lg text-gray-600">
            Surveillez les performances de la plateforme et analysez les statistiques clés.
          </p>
        </div>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Utilisateurs</p>
                  <p className="text-3xl font-bold">{KPI_DATA.totalUsers}</p>
                </div>
                <div className="h-12 w-12 bg-brand-blue/10 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-green-600 mt-2">+{KPI_DATA.newUsersThisMonth} ce mois</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Formations actives</p>
                  <p className="text-3xl font-bold">{KPI_DATA.activeFormations}</p>
                </div>
                <div className="h-12 w-12 bg-brand-teal/10 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-2">Dernière ajoutée il y a 5 jours</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Taux de complétion</p>
                  <p className="text-3xl font-bold">{KPI_DATA.averageCompletion}%</p>
                </div>
                <div className="h-12 w-12 bg-brand-sun/10 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-sun" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-amber-600 mt-2">+5% vs mois dernier</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Taux de réussite quiz</p>
                  <p className="text-3xl font-bold">{KPI_DATA.quizPassRate}%</p>
                </div>
                <div className="h-12 w-12 bg-brand-fieldDark/10 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-fieldDark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-green-600 mt-2">+2% vs mois dernier</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Certificats délivrés</p>
                  <p className="text-3xl font-bold">{KPI_DATA.totalCertificates}</p>
                </div>
                <div className="h-12 w-12 bg-brand-blue/10 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-green-600 mt-2">+28 ce mois</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Taux d'engagement</p>
                  <p className="text-3xl font-bold">68%</p>
                </div>
                <div className="h-12 w-12 bg-brand-fieldLight/10 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-fieldLight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-amber-600 mt-2">-3% vs mois dernier</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Inscriptions</CardTitle>
                <Select value={timeframeUsers} onValueChange={setTimeframeUsers}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Période" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">Semaine</SelectItem>
                    <SelectItem value="month">Mois</SelectItem>
                    <SelectItem value="year">Année</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <CardDescription>Nouveaux utilisateurs par mois</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlySignups}
                  margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="apprenants" name="Apprenants" fill="#009688" />
                  <Bar dataKey="formateurs" name="Formateurs" fill="#0D47A1" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Répartition des formations</CardTitle>
                <Select value={timeframeActivities} onValueChange={setTimeframeActivities}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Période" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">Semaine</SelectItem>
                    <SelectItem value="month">Mois</SelectItem>
                    <SelectItem value="year">Année</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <CardDescription>Distribution par domaine</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={domainDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {domainDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        
        {/* Tables */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Utilisateurs récents</CardTitle>
              <CardDescription>Les 5 derniers utilisateurs inscrits sur la plateforme</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Rôle</TableHead>
                    <TableHead>Date d'inscription</TableHead>
                    <TableHead>Dernière activité</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {RECENT_USERS.map(user => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          user.role === 'Formateur' 
                            ? 'bg-brand-blue/10 text-brand-blue' 
                            : 'bg-brand-teal/10 text-brand-teal'
                        }`}>
                          {user.role}
                        </span>
                      </TableCell>
                      <TableCell>{user.date}</TableCell>
                      <TableCell>{user.lastActive}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Performance des formations</CardTitle>
              <CardDescription>Métriques clés pour chaque formation</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Titre</TableHead>
                    <TableHead>Apprenants</TableHead>
                    <TableHead>Taux de complétion</TableHead>
                    <TableHead>Score moyen quiz</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {FORMATIONS.map(formation => (
                    <TableRow key={formation.id}>
                      <TableCell className="font-medium">{formation.title}</TableCell>
                      <TableCell>{formation.learners}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-brand-teal rounded-full"
                              style={{ width: `${formation.completion}%` }}  
                            ></div>
                          </div>
                          <span className="text-sm">{formation.completion}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`font-medium ${
                          formation.quiz >= 80 ? "text-green-600" : 
                          formation.quiz >= 70 ? "text-amber-600" : "text-red-600"
                        }`}>
                          {formation.quiz}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
