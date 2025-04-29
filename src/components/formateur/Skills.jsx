
import React from 'react';
import { Award, Flag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Skills = ({ skills, languages, certifications }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold mb-4 text-brand-blue">Compétences & Certifications</h2>
      
      <div className="space-y-6">
        {/* Compétences */}
        <div>
          <h3 className="font-medium text-gray-700 mb-2">Domaines d'expertise</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <Badge key={index} variant="secondary" className="bg-brand-fieldLight text-gray-800">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        
        {/* Langues */}
        <div>
          <h3 className="font-medium text-gray-700 mb-2">Langues parlées</h3>
          <div className="flex flex-wrap gap-4">
            {languages.map((language, index) => (
              <div key={index} className="flex items-center">
                <Flag className="h-4 w-4 mr-1 text-brand-blue" />
                <span>{language}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Certifications */}
        <div>
          <h3 className="font-medium text-gray-700 mb-2">Certifications & Diplômes</h3>
          <div className="space-y-2">
            {certifications.map((certification, index) => (
              <div key={index} className="flex items-start">
                <Award className="h-5 w-5 mr-2 text-brand-sun shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">{certification.title}</p>
                  <p className="text-sm text-gray-600">{certification.issuer} • {certification.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
