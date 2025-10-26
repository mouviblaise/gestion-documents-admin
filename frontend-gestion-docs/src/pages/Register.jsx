import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';

function Register() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [lieuNaissance, setLieuNaissance] = useState('');
  const [dateNaissance, setDateNaissance] = useState('');
  const [telephone, setTelephone] = useState('');
  const [adresse, setAdresse] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        nom,
        prenom,
        email,
        mot_de_passe: motDePasse,
        lieu_naissance: lieuNaissance,
        date_naissance: dateNaissance,
        telephone,
        adresse,
      });
      toast.success('Inscription réussie, connectez-vous');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || "Erreur lors de l'inscription");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="card shadow-lg p-4 w-100" style={{ maxWidth: '600px' }}>
        <h3 className="text-center mb-4 text-primary">Créer un compte</h3>
        <form onSubmit={handleRegister}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nom</label>
              <input type="text" className="form-control" value={nom} onChange={e => setNom(e.target.value)} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Prénom</label>
              <input type="text" className="form-control" value={prenom} onChange={e => setPrenom(e.target.value)} required />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Mot de passe</label>
            <input type="password" className="form-control" value={motDePasse} onChange={e => setMotDePasse(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Lieu de naissance</label>
            <input type="text" className="form-control" value={lieuNaissance} onChange={e => setLieuNaissance(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Date de naissance</label>
            <input type="date" className="form-control" value={dateNaissance} onChange={e => setDateNaissance(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Numéro de téléphone</label>
            <input type="tel" className="form-control" value={telephone} onChange={e => setTelephone(e.target.value)} required />
          </div>

          <div className="mb-4">
            <label className="form-label">Adresse</label>
            <input type="text" className="form-control" value={adresse} onChange={e => setAdresse(e.target.value)} required />
          </div>

          <button className="btn btn-primary w-100" type="submit">S'inscrire</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
