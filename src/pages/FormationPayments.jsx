
import React, { useState } from 'react';
import FormateurLayout from '../components/formateur/FormateurLayout';
import { Button } from '@/components/ui/button';
import { CreditCard, Download } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

// Données fictives pour les paiements
const paymentsMockData = {
  bankInfo: {
    name: 'Ahmed Bennani',
    bank: 'Banque Populaire',
    iban: 'MA12 3456 7890 1234 5678 9012 345',
    bic: 'BPMAMAXX'
  },
  paymentHistory: [
    { id: 1, date: '2025-04-15', amount: 750.00, course: 'Introduction au Machine Learning avec Python', status: 'Payé' },
    { id: 2, date: '2025-04-01', amount: 520.50, course: 'Deep Learning Avancé pour l'Analyse d'Images', status: 'Payé' },
    { id: 3, date: '2025-03-15', amount: 350.75, course: 'Big Data et Spark pour l'Analyse en Temps Réel', status: 'Payé' },
    { id: 4, date: '2025-03-01', amount: 620.00, course: 'Introduction au Machine Learning avec Python', status: 'Payé' },
    { id: 5, date: '2025-02-15', amount: 480.25, course: 'Deep Learning Avancé pour l'Analyse d'Images', status: 'Payé' },
  ],
  summary: {
    currentMonth: 1270.50,
    lastMonth: 970.75,
    total: 2721.50,
    pendingPayment: 0
  }
};

const FormationPayments = () => {
  const [isAddBankModalOpen, setIsAddBankModalOpen] = useState(false);
  const [newBankInfo, setNewBankInfo] = useState({
    iban: '',
    bic: '',
    name: '',
    bank: ''
  });

  const [selectedMonth, setSelectedMonth] = useState('all');

  const filteredPayments = selectedMonth === 'all' 
    ? paymentsMockData.paymentHistory 
    : paymentsMockData.paymentHistory.filter(payment => {
        const month = new Date(payment.date).getMonth(); // 0-11
        return month === parseInt(selectedMonth);
      });

  const handleAddBankInfo = () => {
    console.log("Nouvelles informations bancaires:", newBankInfo);
    setIsAddBankModalOpen(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  return (
    <FormateurLayout>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-brand-blue mb-6">Paiements</h1>
        
        {/* Informations bancaires */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold text-brand-blue mb-2">Informations bancaires</h2>
              <p className="text-gray-600 mb-4 md:mb-0">
                Vos données de paiement actuelles
              </p>
            </div>
            
            <Button 
              className="bg-brand-blue hover:bg-brand-blue/90"
              onClick={() => setIsAddBankModalOpen(true)}
            >
              <CreditCard className="mr-2 h-4 w-4" />
              Modifier les informations bancaires
            </Button>
          </div>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Titulaire du compte</p>
                <p className="font-medium">{paymentsMockData.bankInfo.name}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Banque</p>
                <p className="font-medium">{paymentsMockData.bankInfo.bank}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">IBAN</p>
                <p className="font-medium">
                  {paymentsMockData.bankInfo.iban.replace(/(\w{4})/g, '$1 ').replace(/(\w{4}) (\w{4}) (\w{4}) (\w{4}) (\w{4}) (\w{4}) (\w{3})/, '•••• •••• •••• •••• $5 $6 $7')}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">BIC/SWIFT</p>
                <p className="font-medium">{paymentsMockData.bankInfo.bic}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Résumé des revenus */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-500">Mois en cours</p>
            <p className="text-xl font-bold mt-1 text-brand-blue">
              {formatCurrency(paymentsMockData.summary.currentMonth)}
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-500">Mois précédent</p>
            <p className="text-xl font-bold mt-1 text-brand-blue">
              {formatCurrency(paymentsMockData.summary.lastMonth)}
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-500">Total des revenus</p>
            <p className="text-xl font-bold mt-1 text-brand-blue">
              {formatCurrency(paymentsMockData.summary.total)}
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-500">En attente de paiement</p>
            <p className="text-xl font-bold mt-1 text-amber-600">
              {formatCurrency(paymentsMockData.summary.pendingPayment)}
            </p>
          </div>
        </div>
        
        {/* Historique des paiements */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-xl font-bold text-brand-blue mb-2 md:mb-0">Historique des paiements</h2>
            
            <div className="flex items-center space-x-4">
              <select 
                className="border rounded-md px-3 py-1.5"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
              >
                <option value="all">Tous les mois</option>
                <option value="0">Janvier</option>
                <option value="1">Février</option>
                <option value="2">Mars</option>
                <option value="3">Avril</option>
                <option value="4">Mai</option>
                <option value="5">Juin</option>
                <option value="6">Juillet</option>
                <option value="7">Août</option>
                <option value="8">Septembre</option>
                <option value="9">Octobre</option>
                <option value="10">Novembre</option>
                <option value="11">Décembre</option>
              </select>
              
              <Button variant="outline" className="flex items-center">
                <Download className="h-4 w-4 mr-2" />
                Exporter
              </Button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Cours</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Montant</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Statut</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      {new Date(payment.date).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="py-4 px-4">
                      {payment.course}
                    </td>
                    <td className="py-4 px-4 text-right font-medium">
                      {formatCurrency(payment.amount)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="py-1 px-2 rounded-full text-xs bg-green-100 text-green-800">
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredPayments.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              Aucun paiement à afficher pour cette période
            </div>
          )}
        </div>
      </div>

      {/* Modal pour ajouter/modifier des informations bancaires */}
      <Dialog open={isAddBankModalOpen} onOpenChange={setIsAddBankModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Informations bancaires</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Titulaire du compte
              </label>
              <input
                id="name"
                className="w-full border border-gray-300 rounded-md p-2"
                value={newBankInfo.name}
                onChange={(e) => setNewBankInfo({...newBankInfo, name: e.target.value})}
                placeholder="Nom complet"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="bank" className="block text-sm font-medium text-gray-700">
                Banque
              </label>
              <input
                id="bank"
                className="w-full border border-gray-300 rounded-md p-2"
                value={newBankInfo.bank}
                onChange={(e) => setNewBankInfo({...newBankInfo, bank: e.target.value})}
                placeholder="Nom de votre banque"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="iban" className="block text-sm font-medium text-gray-700">
                IBAN
              </label>
              <input
                id="iban"
                className="w-full border border-gray-300 rounded-md p-2"
                value={newBankInfo.iban}
                onChange={(e) => setNewBankInfo({...newBankInfo, iban: e.target.value})}
                placeholder="MAXX XXXX XXXX XXXX XXXX XXXX XXX"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="bic" className="block text-sm font-medium text-gray-700">
                BIC/SWIFT
              </label>
              <input
                id="bic"
                className="w-full border border-gray-300 rounded-md p-2"
                value={newBankInfo.bic}
                onChange={(e) => setNewBankInfo({...newBankInfo, bic: e.target.value})}
                placeholder="XXXXXXXXXXX"
              />
            </div>
          </div>
          
          <DialogFooter className="mt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsAddBankModalOpen(false)}
            >
              Annuler
            </Button>
            <Button 
              type="button" 
              className="bg-brand-blue hover:bg-brand-blue/90" 
              onClick={handleAddBankInfo}
            >
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </FormateurLayout>
  );
};

export default FormationPayments;
