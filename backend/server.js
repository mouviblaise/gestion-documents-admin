const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path'); // Ajout nécessaire pour bien gérer les chemins
const sequelize = require('./config/db');

// Chargement des variables d'environnement
dotenv.config();

// Initialisation d'Express
const app = express();

// Import des modèles pour associations Sequelize
require('./models/User');
require('./models/Demande');

// Middlewares globaux
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Servir les fichiers uploadés statiquement
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Importation des routes
const demandeRoutes = require('./routes/demandeRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const settingsRoutes = require('./routes/settingsRoutes');

// Définition des routes
app.use('/api/auth', authRoutes);
app.use('/api/demandes', demandeRoutes);
app.use('/api/users', userRoutes);
app.use('/api/settings', settingsRoutes);

// Route de test
app.get('/', (req, res) => {
  res.send('Bienvenue sur l’API de gestion des demandes 🚀');
});

// Lancement du serveur après synchronisation Sequelize
const PORT = process.env.PORT || 5000;
sequelize.sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ OK Blaise serveur démarré sur le port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Erreur lors de la connexion à la base de données :', err);
  });
