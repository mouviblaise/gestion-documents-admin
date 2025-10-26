import React, { useEffect, useState } from 'react';
import { getUserSettings } from '../services/userService';
import { Card } from 'react-bootstrap';
import toast from 'react-hot-toast';

const Profile = () => {
  const [user, setUser] = useState({
    nom: '',
    prenom: '',
    email: '',
    lieu_naissance: '',
    date_naissance: '',
    telephone: '',
    adresse: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUserSettings();
        setUser(data);
      } catch (error) {
        toast.error('Erreur lors du chargement du profil');
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-4">👤 Mon Profil</h2>
      <Card className="shadow-sm">
        <Card.Body>
          <p><strong>Nom :</strong> {user.nom}</p>
          <p><strong>Prénom :</strong> {user.prenom}</p>
          <p><strong>Email :</strong> {user.email}</p>
          <p><strong>Lieu de naissance :</strong> {user.lieu_naissance}</p>
          <p><strong>Date de naissance :</strong> {user.date_naissance ? user.date_naissance.split('T')[0] : ''}</p>
          <p><strong>Téléphone :</strong> {user.telephone}</p>
          <p><strong>Adresse :</strong> {user.adresse}</p>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Profile;
