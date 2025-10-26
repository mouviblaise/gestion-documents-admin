import { useEffect, useState } from 'react';
import axios from '../services/api';
import toast from 'react-hot-toast';

function Settings() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [lieuNaissance, setLieuNaissance] = useState('');
  const [dateNaissance, setDateNaissance] = useState('');
  const [telephone, setTelephone] = useState('');
  const [adresse, setAdresse] = useState('');
  const [ancienPassword, setAncienPassword] = useState('');
  const [nouveauPassword, setNouveauPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [loadingPassword, setLoadingPassword] = useState(false);
  const [loadingInfo, setLoadingInfo] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('/settings');
        setNom(res.data.nom || '');
        setPrenom(res.data.prenom || '');
        setEmail(res.data.email || '');
        setLieuNaissance(res.data.lieu_naissance || '');
        setDateNaissance(res.data.date_naissance ? res.data.date_naissance.split('T')[0] : '');
        setTelephone(res.data.telephone || '');
        setAdresse(res.data.adresse || '');
      } catch {
        toast.error("Erreur lors du chargement des données");
      }
    };
    fetchUser();
  }, []);

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    try {
      setLoadingInfo(true);
      await axios.put('/settings', {
        nom,
        prenom,
        email,
        lieu_naissance: lieuNaissance,
        date_naissance: dateNaissance,
        telephone,
        adresse
      });
      toast.success('Informations mises à jour avec succès');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de mise à jour');
    } finally {
      setLoadingInfo(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (nouveauPassword !== confirmation) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }
    try {
      setLoadingPassword(true);
      await axios.put('/settings/password', { ancienPassword, nouveauPassword });
      toast.success("Mot de passe changé avec succès !");
      setAncienPassword('');
      setNouveauPassword('');
      setConfirmation('');
    } catch (error) {
      toast.error(error?.response?.data?.message || "Erreur lors du changement");
    } finally {
      setLoadingPassword(false);
    }
  };

  return (
    <main style={{ 
      maxWidth: 720, 
      margin: '2rem auto', 
      padding: '0 1rem', 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: '#333'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem', fontWeight: '700' }}>
        ⚙️ Paramètres du compte
      </h1>

      <section style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'center' }}>
        
        {/* Formulaire infos perso */}
        <form
          onSubmit={handleUpdateInfo}
          style={{
            flex: '1 1 300px',
            backgroundColor: '#f9f9f9',
            padding: '2rem',
            borderRadius: 12,
            boxShadow: '0 8px 20px rgb(0 0 0 / 0.1)',
            minWidth: 280,
          }}
          noValidate
        >
          <h2 style={{ marginBottom: '1.5rem', fontWeight: '600', color: '#0d6efd' }}>
            📝 Modifier mes informations
          </h2>

          <label htmlFor="nom" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Nom
          </label>
          <input
            id="nom"
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
            style={inputStyle}
          />

          <label htmlFor="prenom" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Prénom
          </label>
          <input
            id="prenom"
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            required
            style={inputStyle}
          />

          <label htmlFor="email" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Adresse email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <label htmlFor="lieuNaissance" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Lieu de naissance
          </label>
          <input
            id="lieuNaissance"
            type="text"
            value={lieuNaissance}
            onChange={(e) => setLieuNaissance(e.target.value)}
            required
            style={inputStyle}
          />

          <label htmlFor="dateNaissance" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Date de naissance
          </label>
          <input
            id="dateNaissance"
            type="date"
            value={dateNaissance}
            onChange={(e) => setDateNaissance(e.target.value)}
            required
            style={inputStyle}
          />

          <label htmlFor="telephone" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Téléphone
          </label>
          <input
            id="telephone"
            type="tel"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            required
            style={inputStyle}
          />

          <label htmlFor="adresse" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Adresse
          </label>
          <input
            id="adresse"
            type="text"
            value={adresse}
            onChange={(e) => setAdresse(e.target.value)}
            required
            style={inputStyle}
          />

          <button
            type="submit"
            disabled={loadingInfo}
            style={buttonStyleBlue(loadingInfo)}
            onMouseOver={(e) => !loadingInfo && (e.target.style.backgroundColor = '#0b5ed7')}
            onMouseOut={(e) => !loadingInfo && (e.target.style.backgroundColor = '#0d6efd')}
          >
            {loadingInfo ? 'Mise à jour...' : 'Mettre à jour'}
          </button>
        </form>

        {/* Formulaire mot de passe */}
        <form
          onSubmit={handleChangePassword}
          style={{
            flex: '1 1 300px',
            backgroundColor: '#f9f9f9',
            padding: '2rem',
            borderRadius: 12,
            boxShadow: '0 8px 20px rgb(0 0 0 / 0.1)',
            minWidth: 280,
          }}
          noValidate
        >
          <h2 style={{ marginBottom: '1.5rem', fontWeight: '600', color: '#198754' }}>
            🔒 Changer mon mot de passe
          </h2>

          <label htmlFor="ancienPassword" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Ancien mot de passe
          </label>
          <input
            id="ancienPassword"
            type="password"
            value={ancienPassword}
            onChange={(e) => setAncienPassword(e.target.value)}
            required
            style={inputStyleGreen}
          />

          <label htmlFor="nouveauPassword" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Nouveau mot de passe
          </label>
          <input
            id="nouveauPassword"
            type="password"
            value={nouveauPassword}
            onChange={(e) => setNouveauPassword(e.target.value)}
            required
            style={inputStyleGreen}
          />

          <label htmlFor="confirmation" style={{ display: 'block', marginBottom: 6, fontWeight: '600' }}>
            Confirmation du nouveau mot de passe
          </label>
          <input
            id="confirmation"
            type="password"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            required
            style={inputStyleGreen}
          />

          <button
            type="submit"
            disabled={loadingPassword}
            style={buttonStyleGreen(loadingPassword)}
            onMouseOver={(e) => !loadingPassword && (e.target.style.backgroundColor = '#157347')}
            onMouseOut={(e) => !loadingPassword && (e.target.style.backgroundColor = '#198754')}
          >
            {loadingPassword ? 'Modification en cours...' : 'Changer le mot de passe'}
          </button>
        </form>
      </section>
    </main>
  );
}

// Styles partagés
const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  fontSize: 16,
  borderRadius: 6,
  border: '1px solid #ccc',
  marginBottom: '1.25rem',
  transition: 'border-color 0.3s',
};

const inputStyleGreen = {
  ...inputStyle,
  borderColor: '#ccc',
};

const buttonStyleBlue = (loading) => ({
  width: '100%',
  padding: '12px',
  fontSize: '1.1rem',
  backgroundColor: '#0d6efd',
  color: 'white',
  border: 'none',
  borderRadius: 8,
  cursor: loading ? 'wait' : 'pointer',
  boxShadow: '0 5px 10px rgb(13 110 253 / 0.4)',
  transition: 'background-color 0.3s',
});

const buttonStyleGreen = (loading) => ({
  width: '100%',
  padding: '12px',
  fontSize: '1.1rem',
  backgroundColor: '#198754',
  color: 'white',
  border: 'none',
  borderRadius: 8,
  cursor: loading ? 'wait' : 'pointer',
  boxShadow: '0 5px 10px rgb(25 135 84 / 0.4)',
  transition: 'background-color 0.3s',
});

export default Settings;
