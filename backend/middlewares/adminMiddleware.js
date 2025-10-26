const jwt = require('jsonwebtoken');
const { User } = require('../models');

const adminMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token manquant ou invalide' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(401).json({ message: 'Utilisateur non trouvé' });
    }

    if (user.role != 'admin' ) {
      return res.status(401).json({ message: 'vous n\'avez pas accès requis' });
    }

    req.user = user; // on attache l'utilisateur à la requête
    next();
  } catch (error) {
    return res.status(401).json({ message: 'erreur', error: error.message });
  }
};

module.exports = adminMiddleware;
