
import React, { useState } from 'react';
import { Plus, Edit, Trash2, MessageSquare } from 'lucide-react';
import FormateurLayout from '../components/formateur/FormateurLayout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import UploadArea from '@/components/formateur/UploadArea';

// Données factices pour les cours
const coursesMockData = [
  { 
    id: 101, 
    title: "Introduction au Machine Learning avec Python", 
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D", 
    students: 532, 
    rating: 4.8,
    published: true,
    comments: [
      { id: 1, student: "Sophia Martinez", text: "Excellent cours, très bien structuré !", date: "2025-04-20", rating: 5 },
      { id: 2, student: "Karim El Ouazzani", text: "Contenu très détaillé et bien expliqué.", date: "2025-04-15", rating: 4 }
    ]
  },
  { 
    id: 102, 
    title: "Deep Learning Avancé pour l'Analyse d'Images", 
    image: "https://images.unsplash.com/photo-1579403124614-197f69d8187b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNvZGV8ZW58MHx8MHx8fDA%3D", 
    students: 347, 
    rating: 4.6,
    published: true,
    comments: [
      { id: 3, student: "Meryem Alaoui", text: "J'ai beaucoup appris grâce à ce cours, merci !", date: "2025-04-18", rating: 5 },
      { id: 4, student: "Thomas Dupont", text: "Très bon cours, mais certains concepts sont un peu difficiles à comprendre.", date: "2025-04-10", rating: 4 }
    ]
  },
  { 
    id: 103, 
    title: "Big Data et Spark pour l'Analyse en Temps Réel", 
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGJpZyUyMGRhdGF8ZW58MHx8MHx8fDA%3D", 
    students: 215, 
    rating: 4.5,
    published: true,
    comments: [
      { id: 5, student: "Sarah Connor", text: "Contenu très pratique et applicable immédiatement.", date: "2025-04-17", rating: 5 }
    ]
  },
  { 
    id: 104, 
    title: "Python pour la Data Science (Brouillon)", 
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvZGV8ZW58MHx8MHx8fDA%3D", 
    students: 0, 
    rating: 0,
    published: false,
    comments: []
  }
];

const FormationGestion = () => {
  const [courses, setCourses] = useState(coursesMockData);
  const [isAddCourseModalOpen, setIsAddCourseModalOpen] = useState(false);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedComment, setSelectedComment] = useState(null);
  const [commentReply, setCommentReply] = useState('');
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
  });

  const handleAddCourse = () => {
    console.log("Nouveau cours ajouté:", newCourse);
    setIsAddCourseModalOpen(false);
    setNewCourse({ title: '', description: '', price: '', category: '' });
  };

  const handleViewComments = (course) => {
    setSelectedCourse(course);
    setIsCommentModalOpen(true);
  };

  const handleReplyComment = (comment) => {
    setSelectedComment(comment);
  };

  const handleSendReply = () => {
    console.log("Réponse envoyée:", commentReply, "au commentaire:", selectedComment);
    setCommentReply('');
    setSelectedComment(null);
  };

  const handleDeleteCourse = (courseId) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce cours ?")) {
      setCourses(courses.filter(course => course.id !== courseId));
    }
  };

  return (
    <FormateurLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-brand-blue">Gestion de Contenu</h1>
          <Button 
            className="bg-brand-teal hover:bg-brand-teal/90" 
            onClick={() => setIsAddCourseModalOpen(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un cours
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-brand-blue">Mes cours</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Titre du cours</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">Apprenants</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">Note</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">Statut</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <img 
                          src={course.image} 
                          alt={course.title} 
                          className="h-10 w-16 object-cover rounded mr-3"
                        />
                        <span className="font-medium">{course.title}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      {course.students > 0 ? (
                        <span className="bg-brand-fieldLight/50 text-gray-800 py-1 px-3 rounded-full">
                          {course.students}
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {course.rating > 0 ? (
                        <div className="flex items-center justify-center">
                          <svg className="w-4 h-4 text-yellow-300 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                          </svg>
                          <span>{course.rating.toFixed(1)}/5</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`py-1 px-3 rounded-full text-xs ${
                        course.published 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {course.published ? 'Publié' : 'Brouillon'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex justify-end space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-brand-blue border-brand-blue"
                          onClick={() => console.log("Modifier le cours", course.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-amber-600 border-amber-600"
                          onClick={() => handleViewComments(course)}
                          disabled={course.comments.length === 0}
                        >
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-red-600 border-red-600"
                          onClick={() => handleDeleteCourse(course.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal d'ajout de cours */}
      <Dialog open={isAddCourseModalOpen} onOpenChange={setIsAddCourseModalOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Ajouter un nouveau cours</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                  Titre du cours *
                </label>
                <Input
                  id="title"
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                  placeholder="Titre du cours"
                />
              </div>
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                  Catégorie *
                </label>
                <select
                  id="category"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                  value={newCourse.category}
                  onChange={(e) => setNewCourse({...newCourse, category: e.target.value})}
                >
                  <option value="">Sélectionner une catégorie</option>
                  <option value="data-science">Data Science</option>
                  <option value="machine-learning">Machine Learning</option>
                  <option value="programming">Programmation</option>
                  <option value="web-development">Développement Web</option>
                </select>
              </div>
            </div>
            
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                id="description"
                className="w-full h-24 rounded-md border border-input bg-background px-3 py-2"
                value={newCourse.description}
                onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                placeholder="Description détaillée du cours"
              />
            </div>
            
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                Prix (en €) *
              </label>
              <Input
                id="price"
                type="number"
                value={newCourse.price}
                onChange={(e) => setNewCourse({...newCourse, price: e.target.value})}
                placeholder="Prix du cours"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contenu du cours
              </label>
              <UploadArea />
            </div>
          </div>
          
          <DialogFooter className="mt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsAddCourseModalOpen(false)}
            >
              Annuler
            </Button>
            <Button 
              type="button" 
              className="bg-brand-blue hover:bg-brand-blue/90" 
              onClick={handleAddCourse}
            >
              Enregistrer le cours
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal des commentaires */}
      <Dialog open={isCommentModalOpen} onOpenChange={setIsCommentModalOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Commentaires des étudiants</DialogTitle>
          </DialogHeader>
          
          {selectedCourse && (
            <div className="space-y-4 mt-4">
              <h3 className="font-medium text-brand-blue">{selectedCourse.title}</h3>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {selectedCourse.comments.map((comment) => (
                  <div key={comment.id} className="border rounded-lg p-4">
                    <div className="flex justify-between">
                      <div className="font-medium">{comment.student}</div>
                      <div className="flex items-center">
                        <svg className="w-4 h-4 text-yellow-300 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                          <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                        </svg>
                        <span>{comment.rating}/5</span>
                      </div>
                    </div>
                    <div className="text-gray-600 text-sm mt-1">{comment.date}</div>
                    <p className="mt-2">{comment.text}</p>
                    
                    {selectedComment && selectedComment.id === comment.id ? (
                      <div className="mt-3 space-y-2">
                        <textarea
                          className="w-full border border-gray-300 rounded-md p-2 text-sm"
                          rows={3}
                          placeholder="Répondre à ce commentaire..."
                          value={commentReply}
                          onChange={(e) => setCommentReply(e.target.value)}
                        />
                        <div className="flex justify-end space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => setSelectedComment(null)}
                          >
                            Annuler
                          </Button>
                          <Button 
                            size="sm" 
                            className="bg-brand-blue hover:bg-brand-blue/90" 
                            onClick={handleSendReply}
                          >
                            Répondre
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="mt-2 text-brand-blue"
                        onClick={() => handleReplyComment(comment)}
                      >
                        Répondre
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </FormateurLayout>
  );
};

export default FormationGestion;
