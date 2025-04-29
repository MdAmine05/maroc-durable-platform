
import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CoursesList = ({ courses }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold mb-4 text-brand-blue">Mes cours</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-600">Titre du cours</th>
              <th className="text-center py-3 px-4 font-medium text-gray-600">Apprenants</th>
              <th className="text-center py-3 px-4 font-medium text-gray-600">Note</th>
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
                  <span className="bg-brand-fieldLight/50 text-gray-800 py-1 px-3 rounded-full">
                    {course.students}
                  </span>
                </td>
                <td className="py-4 px-4 text-center">
                  <div className="flex items-center justify-center">
                    <Star className="h-4 w-4 text-brand-sun fill-brand-sun" />
                    <span className="ml-1">{course.rating.toFixed(1)}/5</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <Link to={`/formation/${course.id}`}>
                    <Button size="sm" variant="outline" className="text-brand-blue border-brand-blue">
                      <Eye className="h-4 w-4 mr-1" />
                      Voir
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CoursesList;
