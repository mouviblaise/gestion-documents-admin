import { useState } from 'react';
import axios from '../services/api';
import toast from 'react-hot-toast';

function DemandeActions({ demande, onUpdate }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRejet = async () => {
    if (!window.confirm('Confirmer le rejet de cette demande ?')) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/demandes/${demande.id}/statut`, {
        statut: 'refusée',
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Demande rejetée');
      onUpdate(); // refresh
    } catch (err) {
      toast.error('Erreur lors du rejet');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleValidation = async () => {
    if (!file) return toast.error('Veuillez sélectionner un fichier final');
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('fichier', file);

      await axios.put(`/demandes/${demande.id}/upload`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      toast.success('Demande validée');
      onUpdate();
      setFile(null);
    } catch (err) {
      toast.error('Erreur lors de la validation');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (demande.statut !== 'en attente') {
    return <span className="text-muted">Aucune action</span>;
  }

  return (
    <div className="d-flex flex-column gap-2">
      <input
        type="file"
        className="form-control form-control-sm"
        onChange={(e) => setFile(e.target.files[0])}
        disabled={loading}
      />
      <div className="d-flex gap-2">
        <button
          className="btn btn-sm btn-success"
          onClick={handleValidation}
          disabled={loading}
        >
          ✅ Valider
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={handleRejet}
          disabled={loading}
        >
          ❌ Rejeter
        </button>
      </div>
    </div>
  );
}

export default DemandeActions;
