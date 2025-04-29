
import React, { useState } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

const CalendarSection = ({ sessions, availableSlots }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  
  // Filtrer les créneaux disponibles pour la date sélectionnée
  const availableSlotsForSelectedDate = availableSlots.filter(
    slot => format(new Date(slot.date), 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
  );
  
  // Fonction pour vérifier si une date a des sessions programmées
  const hasSessions = (date) => {
    return sessions.some(session => 
      format(new Date(session.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );
  };

  const handleSlotSelection = (slot) => {
    setSelectedTimeSlot(slot);
    setIsReservationModalOpen(true);
  };

  const handleReservation = () => {
    console.log("Réservation confirmée pour:", selectedTimeSlot);
    setIsReservationModalOpen(false);
  };

  return (
    <section id="calendar" className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold mb-4 text-brand-blue">Planning & Disponibilités</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Calendrier */}
        <div>
          <h3 className="font-medium text-gray-700 mb-3">Calendrier de sessions</h3>
          <div className="border rounded-md p-3">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              locale={fr}
              modifiers={{
                booked: (date) => hasSessions(date),
              }}
              modifiersClassNames={{
                booked: "bg-brand-teal/20 font-bold text-brand-teal",
              }}
              className="p-3 pointer-events-auto"
            />
          </div>
          <div className="mt-3 text-sm text-gray-600">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-brand-teal/20 mr-2"></div>
              <span>Dates avec des sessions programmées</span>
            </div>
          </div>
        </div>
        
        {/* Créneaux disponibles */}
        <div>
          <h3 className="font-medium text-gray-700 mb-3">
            Créneaux disponibles pour le {format(selectedDate, 'dd MMMM yyyy', { locale: fr })}
          </h3>
          
          {availableSlotsForSelectedDate.length > 0 ? (
            <div className="space-y-3">
              {availableSlotsForSelectedDate.map((slot) => (
                <div 
                  key={slot.id}
                  className="border rounded-md p-3 hover:bg-gray-50 cursor-pointer flex justify-between items-center"
                  onClick={() => handleSlotSelection(slot)}
                >
                  <div>
                    <p className="font-medium">{slot.timeRange}</p>
                    <p className="text-sm text-gray-600">{slot.type}</p>
                  </div>
                  <Button size="sm" className="bg-brand-blue hover:bg-brand-blue/90">
                    Réserver
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="border rounded-md p-4 text-center text-gray-500">
              Aucun créneau disponible pour cette date
            </div>
          )}
        </div>
      </div>

      {/* Modal de réservation */}
      <Dialog open={isReservationModalOpen} onOpenChange={setIsReservationModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirmer votre réservation</DialogTitle>
          </DialogHeader>
          
          {selectedTimeSlot && (
            <div className="space-y-4 mt-4">
              <div className="p-4 bg-gray-50 rounded-md">
                <p className="font-medium">
                  {format(selectedDate, 'dd MMMM yyyy', { locale: fr })}
                </p>
                <p>{selectedTimeSlot.timeRange}</p>
                <p className="text-sm text-gray-600 mt-1">{selectedTimeSlot.type}</p>
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Objectif de la séance
                </label>
                <textarea 
                  className="w-full border border-gray-300 rounded-md p-3 focus:ring-brand-blue focus:border-brand-blue" 
                  rows={3}
                  placeholder="Décrivez brièvement l'objectif de cette séance..."
                />
              </div>
            </div>
          )}
          
          <DialogFooter className="mt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsReservationModalOpen(false)}
            >
              Annuler
            </Button>
            <Button 
              type="button" 
              className="bg-brand-blue hover:bg-brand-blue/90" 
              onClick={handleReservation}
            >
              Confirmer la réservation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CalendarSection;
