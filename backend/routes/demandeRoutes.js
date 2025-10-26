const express = require('express');
const router = express.Router();
const path = require('path');
const { Demande } = require('../models');
const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');
const {
  getAllDemandes,
  getDemandeById,
  createDemande,
  updateDemande,
  deleteDemande,
  updateStatutDemande,
  uploadFichierFinal,
  deleteAllDemandes,

} = require('../controllers/demandeController');

// Toutes les routes protégées
router.use(authMiddleware);

// 📄 GET toutes les demandes (admin : tout / user : les siennes)
router.get('/', getAllDemandes);
 
// 📄 GET une demande par ID
router.get('/:id', getDemandeById);

// 🆕 POST nouvelle demande
router.post('/', upload.single('fichier'), createDemande);

// ✏️ PUT modifier une demande
router.put('/:id', upload.single('fichier'), updateDemande);

// 📤 PUT uploader fichier final (admin uniquement)
router.put('/:id/upload', upload.single('fichier_final'), uploadFichierFinal);

// 🔁 PUT mise à jour du statut + message (admin uniquement)
router.put('/:id/statut', updateStatutDemande);
// stats


// ❌ DELETE une demande
router.delete('/:id', deleteDemande);
router.delete('/', deleteAllDemandes);
// telecharger le fichier final
router.get('/:id/telecharger', async (req, res) => {
  try {
    const demande = await Demande.findByPk(req.params.id);

    if (!demande || !demande.fichier_final) {
      return res.status(404).json({ message: "Fichier introuvable." });
    }

    // Contrôle d’accès : seuls l’admin ou le propriétaire peuvent télécharger
    if (req.user.role !== 'admin' && req.user.id !== demande.userId) {
      return res.status(403).json({ message: "Accès interdit." });
    }

    const filePath = path.resolve(__dirname, '../uploads/demandes', demande.fichier_final);

    console.log("Téléchargement depuis :", filePath);
    return res.download(filePath);
  } catch (error) {
    console.error("Erreur lors du téléchargement :", error);
    return res.status(500).json({ message: "Erreur lors du téléchargement du fichier." });
  }
});


module.exports = router;
