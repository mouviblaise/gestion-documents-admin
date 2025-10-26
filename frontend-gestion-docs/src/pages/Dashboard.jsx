import { useEffect, useState, useMemo } from 'react';
import axios from '../services/api';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import DemandeActions from '../components/DemandeActions';

import 'react-loading-skeleton/dist/skeleton.css';

function Dashboard() {
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statutFilter, setStatutFilter] = useState('all');
  const navigate = useNavigate();

  const handleDeleteAll = async () => {
    if (!window.confirm("⚠️ Es-tu sûr de vouloir supprimer TOUTES les demandes ?")) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete('/demandes', {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Toutes les demandes ont été supprimées.');
      setDemandes([]); // Met à jour la liste localement
    } catch (error) {
      toast.error("Erreur lors de la suppression des demandes.");
      console.error(error);
    }
  };

  const user = JSON.parse(localStorage.getItem('user'));
  const role = user?.role || 'demandeur';

  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchDemandes = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/demandes', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDemandes(res.data);
      } catch {
        toast.error('Erreur lors du chargement des demandes');
      } finally {
        setLoading(false);
      }
    };
    fetchDemandes();
  }, []);

  const getBadgeColor = (statut) =>
    ({
      'en attente': 'secondary',
      'en cours': 'info',
      'traitée': 'success',
      'refusée': 'danger',
    }[statut] || 'dark');

  const getBadgeIcon = (statut) =>
    ({
      'en attente': '⏳',
      'en cours': '🔄',
      'traitée': '✅',
      'refusée': '❌',
    }[statut] || '📄');

  // Pour le téléchargement
  const handleDownload = async (id, filename) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`/demandes/${id}/telecharger`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename || `fichier_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors du téléchargement du fichier");
    }
  };

  const filteredDemandes = useMemo(() => {
    return demandes.filter((d) => {
      const matchesStatut =
        statutFilter === 'all' ? true : d.statut === statutFilter;
      const term = search.toLowerCase();
      const matchesSearch =
        `${d.id}`.includes(term) ||
        d.type_document.toLowerCase().includes(term) ||
        d.description.toLowerCase().includes(term) ||
        d.statut.toLowerCase().includes(term);
      return matchesStatut && matchesSearch;
    });
  }, [demandes, search, statutFilter]);

  return (
    <div className="container-fluid px-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        {/* Titre */}
        <div>
          <h3 className="fw-bold mb-0">Tableau de bord</h3>
          <small className="text-muted">
            {role === 'admin'
              ? 'Vue administrateur – Toutes les demandes'
              : 'Mes demandes personnelles'}
          </small>
        </div>

        {/* Groupe de boutons à droite */}
        <div className="d-flex flex-wrap gap-2 mt-2 mt-md-0">
          <Link to="/demandes/nouvelle" className="btn btn-success">
            ➕ Nouvelle Demande
          </Link>
          {role === 'admin' && (
            <button className="btn btn-danger" onClick={handleDeleteAll}>
              🗑️ Vider toutes les demandes
            </button>
          )}
        </div>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Recherche par mot‑clé…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4 col-lg-3">
          <select
            className="form-select"
            value={statutFilter}
            onChange={(e) => setStatutFilter(e.target.value)}
          >
            <option value="all">Tous les statuts</option>
            <option value="en attente">En attente</option>
            <option value="en cours">En cours</option>
            <option value="traitée">Traitée</option>
            <option value="refusée">Refusée</option>
          </select>
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <span className="text-muted">
            {filteredDemandes.length} résultat
            {filteredDemandes.length > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="text-center mt-5">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-2">Chargement des demandes…</p>
        </div>
      ) : filteredDemandes.length === 0 ? (
        <div className="alert alert-info text-center">
          Aucune demande ne correspond à votre recherche.
        </div>
      ) : (
        <div className="table-responsive shadow rounded">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Type de document</th>
                <th>Description</th>
                <th>Statut</th>
                <th>Fichier final</th>
                <th>Actions</th>
                {role === 'admin' && <th>Admin</th>}
              </tr>
            </thead>
            <tbody>
              {filteredDemandes.map((d) => (
                <tr key={d.id}>
                  <td>{d.id}</td>
                  <td>{d.type_document}</td>
                  <td>{d.description}</td>
                  <td>
                    <span className={`badge bg-${getBadgeColor(d.statut)}`}>
                      {getBadgeIcon(d.statut)} {d.statut}
                    </span>
                  </td>
                  <td>
                    {d.fichier_final ? (
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleDownload(d.id, d.fichier_final)}
                      >
                        📥 Télécharger
                      </button>
                    ) : (
                      <span className="text-muted">Aucun</span>
                    )}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() => navigate(`/demandes/edit/${d.id}`)}
                    >
                      ✏️ Modifier
                    </button>
                    <button
                      className="btn btn-sm btn-outline-info"
                      onClick={() => navigate(`/demandes/${d.id}`)}
                    >
                      👁️ Voir
                    </button>
                  </td>
                  {role === 'admin' && (
                    <td>
                      <DemandeActions demande={d} onUpdate={() => window.location.reload()} />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
