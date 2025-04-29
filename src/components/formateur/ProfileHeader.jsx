
import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const ProfileHeader = ({ formateur }) => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [messageContent, setMessageContent] = useState('');

  const handleSendMessage = () => {
    // Logique pour envoyer le message
    console.log("Message envoyé:", messageContent);
    setMessageContent('');
    setIsContactModalOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex flex-col md:flex-row md:items-center">
        <div className="md:mr-6 flex justify-center mb-4 md:mb-0">
          <Avatar className="h-32 w-32 border-4 border-brand-teal">
            <AvatarImage src={formateur.photo} alt={formateur.nom} />
            <AvatarFallback className="text-3xl font-bold bg-brand-teal text-white">
              {formateur.nom.charAt(0)}
            </AvatarFallback>
          </Avatar>
        </div>
        
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-brand-blue">
              {formateur.nom}
            </h1>
            
            <Button 
              className="mt-3 md:mt-0 bg-brand-teal hover:bg-brand-teal/90"
              onClick={() => setIsContactModalOpen(true)}
            >
              <Mail className="mr-2 h-4 w-4" />
              Contacter
            </Button>
          </div>
          
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            {formateur.specialite}
          </p>
          
          <p className="mt-3 text-gray-700">
            {formateur.biographie}
          </p>
        </div>
      </div>

      {/* Modal de contact */}
      <Dialog open={isContactModalOpen} onOpenChange={setIsContactModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Contacter {formateur.nom}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Votre message
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-brand-blue focus:border-brand-blue"
                placeholder="Écrivez votre message ici..."
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
              />
            </div>
          </div>
          
          <DialogFooter className="mt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsContactModalOpen(false)}
            >
              Annuler
            </Button>
            <Button 
              type="button" 
              className="bg-brand-blue hover:bg-brand-blue/90" 
              onClick={handleSendMessage}
            >
              Envoyer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProfileHeader;
