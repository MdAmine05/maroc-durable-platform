
import React, { useState } from 'react';
import FormateurLayout from '../components/formateur/FormateurLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';

const FormationSettings = () => {
  const [profileInfo, setProfileInfo] = useState({
    nom: 'Ahmed Bennani',
    email: 'ahmed.bennani@example.com',
    bio: 'Ingénieur en IA avec plus de 10 ans d'expérience, j'ai travaillé sur des projets innovants en analyse de données et machine learning.',
    specialite: 'Expert en Data Science et Intelligence Artificielle',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  });

  const [notifications, setNotifications] = useState({
    email: true,
    inApp: true,
    courseComments: true,
    coursePurchases: true,
    promotions: false,
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    console.log("Profil mis à jour:", profileInfo);
    // Logique pour mettre à jour le profil
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }
    
    console.log("Mot de passe mis à jour");
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const handleNotificationChange = (key, value) => {
    setNotifications({
      ...notifications,
      [key]: value,
    });
  };

  return (
    <FormateurLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-brand-blue mb-6">Paramètres du compte</h1>
        
        {/* Informations du profil */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-brand-blue">Informations personnelles</h2>
          
          <form onSubmit={handleProfileUpdate} className="space-y-6">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="w-full md:w-auto flex flex-col items-center space-y-2">
                <Avatar className="h-32 w-32 border-4 border-brand-teal">
                  <AvatarImage src={profileInfo.photo} alt={profileInfo.nom} />
                  <AvatarFallback className="text-3xl font-bold bg-brand-teal text-white">
                    {profileInfo.nom.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                >
                  Changer la photo
                </Button>
              </div>
              
              <div className="flex-1 space-y-4 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet</Label>
                    <Input 
                      id="name" 
                      value={profileInfo.nom}
                      onChange={(e) => setProfileInfo({...profileInfo, nom: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={profileInfo.email}
                      onChange={(e) => setProfileInfo({...profileInfo, email: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="specialite">Spécialité</Label>
                  <Input 
                    id="specialite" 
                    value={profileInfo.specialite}
                    onChange={(e) => setProfileInfo({...profileInfo, specialite: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="bio">Biographie</Label>
                  <textarea 
                    id="bio"
                    className="w-full h-24 rounded-md border border-input bg-background px-3 py-2"
                    value={profileInfo.bio}
                    onChange={(e) => setProfileInfo({...profileInfo, bio: e.target.value})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button className="bg-brand-blue hover:bg-brand-blue/90">
                Enregistrer les modifications
              </Button>
            </div>
          </form>
        </div>
        
        {/* Changer le mot de passe */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-brand-blue">Changer le mot de passe</h2>
          
          <form onSubmit={handlePasswordChange} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Mot de passe actuel</Label>
                <Input 
                  id="current-password" 
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="new-password">Nouveau mot de passe</Label>
                  <Input 
                    id="new-password" 
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirmer le mot de passe</Label>
                  <Input 
                    id="confirm-password" 
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button 
                type="submit" 
                className="bg-brand-blue hover:bg-brand-blue/90"
                disabled={!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword}
              >
                Modifier le mot de passe
              </Button>
            </div>
          </form>
        </div>
        
        {/* Notifications */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-brand-blue">Paramètres de notification</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium">Notifications par email</h3>
                <p className="text-sm text-gray-500">Recevoir des notifications par email</p>
              </div>
              <Switch 
                checked={notifications.email} 
                onCheckedChange={(checked) => handleNotificationChange('email', checked)} 
              />
            </div>
            
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium">Notifications dans l'application</h3>
                <p className="text-sm text-gray-500">Recevoir des notifications dans l'application</p>
              </div>
              <Switch 
                checked={notifications.inApp} 
                onCheckedChange={(checked) => handleNotificationChange('inApp', checked)} 
              />
            </div>
            
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium">Commentaires sur les cours</h3>
                <p className="text-sm text-gray-500">Notifications lors de nouveaux commentaires</p>
              </div>
              <Switch 
                checked={notifications.courseComments} 
                onCheckedChange={(checked) => handleNotificationChange('courseComments', checked)} 
              />
            </div>
            
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium">Achats de cours</h3>
                <p className="text-sm text-gray-500">Notifications lors de nouvelles inscriptions</p>
              </div>
              <Switch 
                checked={notifications.coursePurchases} 
                onCheckedChange={(checked) => handleNotificationChange('coursePurchases', checked)} 
              />
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-medium">Promotions et mises à jour</h3>
                <p className="text-sm text-gray-500">Recevoir des informations sur les nouvelles fonctionnalités</p>
              </div>
              <Switch 
                checked={notifications.promotions} 
                onCheckedChange={(checked) => handleNotificationChange('promotions', checked)} 
              />
            </div>
          </div>
        </div>
      </div>
    </FormateurLayout>
  );
};

export default FormationSettings;
