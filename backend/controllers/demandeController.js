const { Demande, User } = require('../models');
const path = require('path');
const fs = require('fs');

// 🔍 Toutes les demandes (admin ou par user)
exports.getAllDemandes = async (req, res) => {
  try {
    const where = req.user.role === 'admin' ? {} : { userId: req.user.id };
    const demandes = await Demande.findAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['id', 'nom', 'email'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(demandes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// 🔍 Une demande par ID
exports.getDemandeById = async (req, res) => {
  try {
    const demande = await Demande.findByPk(req.params.id, {
      include: [{ model: User, as: 'user', attributes: ['id', 'nom', 'email' ,'prenom','lieu_naissance','date_naissance','telephone','adresse'] }],
    });
    if (!demande) return res.status(404).json({ message: 'Demande introuvable' });

    if (req.user.role !== 'admin' && demande.userId !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    res.json(demande);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// 🆕 Créer une demande
exports.createDemande = async (req, res) => {
  try {
    const { type_document, description } = req.body;
    const userId = req.user.id;

    // Nom du fichier uploadé (si existe)
    const fichier = req.file ? req.file.filename : null;

    const demande = await Demande.create({
      type_document,
      description,
      fichier,
      userId,
    });

    res.status(201).json({ message: 'Demande créée avec succès', demande });
  } catch (error) {
    console.error('Erreur création demande:', error);
    res.status(500).json({ message: 'Erreur lors de la création de la demande' });
  }
};

// ✏️ Modifier une demande (admin ou propriétaire)
exports.updateDemande = async (req, res) => {
  try {
    const demande = await Demande.findByPk(req.params.id);
    if (!demande) return res.status(404).json({ message: 'Demande introuvable' });

    if (req.user.role !== 'admin' && demande.userId !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    const { type_document, description } = req.body;
    const fichier = req.file ? req.file.filename : demande.fichier;

    await demande.update({ type_document, description, fichier });

    res.json(demande);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la mise à jour' });
  }
};

// ✅ Modifier le statut + message (admin uniquement)
exports.updateStatutDemande = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Seul l’admin peut modifier le statut' });
    }

    const { statut, message_admin } = req.body;
    const demande = await Demande.findByPk(req.params.id);
    if (!demande) return res.status(404).json({ message: 'Demande introuvable' });

    await demande.update({ statut, message_admin });

    res.json({ message: 'Statut et message mis à jour', demande });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du statut' });
  }
};

// ✅ Upload fichier final (admin uniquement)
exports.uploadFichierFinal = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Seul l’admin peut uploader le fichier final' });
    }

    const { id } = req.params;
    const { message_admin } = req.body;
    const fichierFinal = req.file ? req.file.filename : null;

    const demande = await Demande.findByPk(id);
    if (!demande) return res.status(404).json({ message: 'Demande introuvable' });

    await demande.update({
      fichier_final: fichierFinal,
      statut: 'traitée',
      message_admin,
    });

    res.json({ message: 'Fichier final uploadé et demande traitée', demande });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de l’upload du fichier final' });
  }
};

// ❌ Supprimer une demande
exports.deleteDemande = async (req, res) => {
  try {
    const demande = await Demande.findByPk(req.params.id);
    if (!demande) return res.status(404).json({ message: 'Demande introuvable' });

    if (req.user.role !== 'admin' && demande.userId !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    await demande.destroy();
    res.json({ message: 'Demande supprimée' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
//supprimer toutes les demandes uniquemnt admin
exports.deleteAllDemandes = async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Accès réservé aux administrateurs' });
    }

    await Demande.destroy({ where: {} }); // Supprime toutes les demandes
    res.json({ message: 'Toutes les demandes ont été supprimées avec succès.' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la suppression des demandes.' });
  }
};
// Télécharger le fichier final
exports.telechargerFichierFinal = async (req, res) => {
  try {
    const demande = await Demande.findByPk(req.params.id);

    if (!demande || !demande.fichier_final) {
      return res.status(404).json({ message: 'Fichier non trouvé' });
    }

    // ✅ Correction ici : on ajoute le sous-dossier 'demandes'
    const filePath = path.resolve(__dirname, '../uploads/demandes', demande.fichier_final);

    // Vérifie si le fichier existe
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Fichier introuvable sur le serveur' });
    }

    // Téléchargement
    res.download(filePath, demande.fichier_final);
  } catch (error) {
    console.error('Erreur lors du téléchargement du fichier :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
