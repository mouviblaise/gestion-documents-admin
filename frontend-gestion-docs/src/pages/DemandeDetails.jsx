import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../services/api";
import { toast } from "react-hot-toast";
import { jwtDecode } from "jwt-decode";

function DemandeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [demande, setDemande] = useState(null);
  const [statut, setStatut] = useState("");
  const [messageAdmin, setMessageAdmin] = useState("");
  const [fichierFinal, setFichierFinal] = useState(null);

  const token = localStorage.getItem("token");
  const user = token ? jwtDecode(token) : null;
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const fetchDemande = async () => {
      try {
        const response = await axios.get(`/demandes/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDemande(response.data);
      } catch (error) {
        toast.error("Erreur lors du chargement de la demande");
      }
    };
    fetchDemande();
  }, [id, token]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!statut || !messageAdmin || !fichierFinal) {
      toast.error("Tous les champs sont obligatoires !");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("statut", statut);
      formData.append("message_admin", messageAdmin);
      formData.append("fichier_final", fichierFinal);

      await axios.put(`/demandes/${id}/upload`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Demande mise à jour avec succès !");
      navigate("/dashboard");
    } catch (error) {
      toast.error("Erreur lors de la mise à jour");
    }
  };

  const handleDownload = async () => {
    try {
      const response = await axios.get(`/demandes/${id}/telecharger`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", demande.fichier_final);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      toast.error("Erreur lors du téléchargement");
    }
  };

  if (!demande) return <div className="container mt-5">Chargement...</div>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">📄 Détails de la demande</h2>

      {/* === INFOS GÉNÉRALES === */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Informations générales</h5>
          <p><strong>Type de document :</strong> {demande.type_document}</p>
          <p><strong>Statut :</strong> <span className="badge bg-primary">{demande.statut}</span></p>
          {demande.message_admin && <p><strong>Message de l'admin :</strong> {demande.message_admin}</p>}

          {demande.fichier && (
            <p>
              <strong>Fichier joint :</strong>{" "}
              <a
                href={`http://localhost:5000/uploads/demandes/${demande.fichier}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Télécharger
              </a>
            </p>
          )}

          {demande.fichier_final && (
            <div>
              <strong>Fichier final :</strong>{" "}
              <button onClick={handleDownload} className="btn btn-outline-primary btn-sm ms-2">
                📥 Télécharger
              </button>
            </div>
          )}
        </div>
      </div>

      {/* === INFOS PERSONNELLES (ADMIN SEULEMENT) === */}
      {isAdmin && demande.user && (
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">👤 Informations personnelles du demandeur</h5>
            <p><strong>Nom :</strong> {demande.user.nom}</p>
            <p><strong>Prénom :</strong> {demande.user.prenom}</p>
            <p><strong>Email :</strong> {demande.user.email}</p>
            <p><strong>Lieu de naissance :</strong> {demande.user.lieu_naissance}</p>
            <p><strong>Date de naissance :</strong> {new Date(demande.user.date_naissance).toLocaleDateString()}</p>
            <p><strong>Téléphone :</strong> {demande.user.telephone}</p>
            <p><strong>Adresse :</strong> {demande.user.adresse}</p>
          </div>
        </div>
      )}

      {/* === FORMULAIRE DE TRAITEMENT (ADMIN SEULEMENT) === */}
      {isAdmin && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">🛠️ Traiter la demande</h5>
            <form onSubmit={handleUpdate}>
              <div className="mb-3">
                <label>Statut</label>
                <select
                  className="form-select"
                  value={statut}
                  onChange={(e) => setStatut(e.target.value)}
                  required
                >
                  <option value="">-- Sélectionnez --</option>
                  <option value="en attente">En attente</option>
                  <option value="en cours">En cours</option>
                  <option value="traitée">Traitée</option>
                  <option value="refusée">Refusée</option>
                </select>
              </div>

              <div className="mb-3">
                <label>Message pour le demandeur</label>
                <textarea
                  className="form-control"
                  value={messageAdmin}
                  onChange={(e) => setMessageAdmin(e.target.value)}
                  rows={3}
                  required
                ></textarea>
              </div>

              <div className="mb-3">
                <label>Fichier final (PDF/Image)</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => setFichierFinal(e.target.files[0])}
                  accept=".pdf,.jpg,.jpeg,.png"
                  required
                />
              </div>

              <button type="submit" className="btn btn-success">
                ✅ Valider la demande
              </button>
            </form>
          </div>
        </div>
      )}

      {/* === BOUTON RETOUR === */}
      <button
        className="btn btn-secondary"
        onClick={() => navigate("/dashboard")}
      >
        ⬅ Retour au tableau de bord
      </button>
    </div>
  );
}

export default DemandeDetails;
