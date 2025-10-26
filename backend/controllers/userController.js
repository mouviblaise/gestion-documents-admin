const { User } = require('../models');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: [
        'id',
        'nom',
        'prenom',
        'email',
        'role',
        'lieu_naissance',
        'date_naissance',
        'telephone',
        'adresse',
        'createdAt'
      ]
    });
    res.json(users);
  } catch (error) {
    console.error('Erreur getAllUsers :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = {
  getAllUsers
};
