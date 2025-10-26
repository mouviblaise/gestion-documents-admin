const bcrypt = require('bcrypt');

// Modifier ses infos
const updateUserSettings = async (req, res) => {
  try {
    const user = req.user;
    const {
      nom,
      prenom,
      email,
      lieu_naissance,
      date_naissance,
      telephone,
      adresse,
      mot_de_passe
    } = req.body;

    if (nom) user.nom = nom;
    if (prenom) user.prenom = prenom;
    if (email) user.email = email;
    if (lieu_naissance) user.lieu_naissance = lieu_naissance;
    if (date_naissance) user.date_naissance = date_naissance;
    if (telephone) user.telephone = telephone;
    if (adresse) user.adresse = adresse;

    if (mot_de_passe) {
      const salt = await bcrypt.genSalt(10);
      user.mot_de_passe = await bcrypt.hash(mot_de_passe, salt);
    }

    await user.save();

    res.json({
      message: 'Mise à jour réussie',
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        lieu_naissance: user.lieu_naissance,
        date_naissance: user.date_naissance,
        telephone: user.telephone,
        adresse: user.adresse,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Erreur updateUserSettings :', error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// L'utilisateur connecté
const getUserSettings = async (req, res) => {
  try {
    const user = req.user;

    res.json({
      id: user.id,
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      role: user.role,
      lieu_naissance: user.lieu_naissance,
      date_naissance: user.date_naissance,
      telephone: user.telephone,
      adresse: user.adresse,
      createdAt: user.createdAt
    });
  } catch (error) {
    console.error('Erreur getUserSettings :', error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Modifier son mot de passe
const changePassword = async (req, res) => {
  try {
    const user = req.user;
    const { ancien_mot_de_passe, nouveau_mot_de_passe } = req.body;

    if (!ancien_mot_de_passe || !nouveau_mot_de_passe) {
      return res.status(400).json({ message: 'Champs requis manquants' });
    }

    const isMatch = await bcrypt.compare(ancien_mot_de_passe, user.mot_de_passe);
    if (!isMatch) {
      return res.status(401).json({ message: 'Mot de passe actuel incorrect' });
    }

    const salt = await bcrypt.genSalt(10);
    user.mot_de_passe = await bcrypt.hash(nouveau_mot_de_passe, salt);
    await user.save();

    res.json({ message: 'Mot de passe mis à jour avec succès' });
  } catch (error) {
    console.error('Erreur changePassword :', error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = {
  getUserSettings,
  updateUserSettings,
  changePassword
};
