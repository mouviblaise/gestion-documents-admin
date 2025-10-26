import { useState, useEffect } from 'react';
import axios from '../services/api';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';

function DemandeForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [typeDocument, setTypeDocument] = useState('');
  const [description, setDescription] = useState('');
  const [fichier, setFichier] = useState(null);
  const [fichierFinal, setFichierFinal] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const token = localStorage.getItem('token');
      axios
        .get(`/demandes/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setTypeDocument(res.data.type_document);
          setDescription(res.data.description);
          setFichierFinal(res.data.fichier);
        })
        .catch(() => toast.error('Erreur lors du chargement de la demande'));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('type_document', typeDocument);
    formData.append('description', description);
    if (fichier) formData.append('fichier', fichier);

    const token = localStorage.getItem('token');

    try {
      if (id) {
        await axios.put(`/demandes/${id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        });
        toast.success('Demande mise à jour avec succès');
      } else {
        await axios.post('/demandes', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        });
        toast.success('Demande créée avec succès');
      }

      navigate('/dashboard');
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          (id ? 'Erreur lors de la modification' : 'Erreur lors de la création')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card p-4 shadow w-100" style={{ maxWidth: '600px' }}>
        <h3 className="mb-4 text-primary fw-bold text-center">
          {id ? '✏️ Modifier la demande' : '📝 Nouvelle Demande'}
        </h3>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="mb-3">
            <label className="form-label fw-semibold">Type de document</label>
            <select
              className="form-select"
              value={typeDocument}
              onChange={(e) => setTypeDocument(e.target.value)}
              required
            >
              <option value="">-- Sélectionnez --</option>
              <option value="attestation">Attestation</option>
              <option value="bulletin">Bulletin</option>
              <option value="certificat">Certificat</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              className="form-control"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Fichier à joindre (optionnel)</label>
            <input
              type="file"
              className="form-control"
              onChange={(e) => setFichier(e.target.files[0])}
            />
          </div>

          {!fichier && id && fichierFinal && (
            <div className="mb-3">
              <label className="form-label fw-semibold">Fichier existant</label>
              <div>
                <a
                  href={`http://localhost:5000/uploads/${fichierFinal}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-secondary btn-sm"
                >
                  📎 Télécharger le fichier existant
                </a>
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading
              ? id
                ? 'Mise à jour...'
                : 'Envoi en cours...'
              : id
              ? '✅ Mettre à jour'
              : '📤 Soumettre la demande'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default DemandeForm;
