const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Demande = sequelize.define('Demande', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  type_document: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  statut: {
    type: DataTypes.ENUM('en attente', 'en cours', 'traitée', 'refusée'),
    allowNull: false,
    defaultValue: 'en attente',
  },
  fichier: {               
    type: DataTypes.STRING,
    allowNull: true,
  },
  fichier_final: {         
    type: DataTypes.STRING,
    allowNull: true,
  },
  message_admin: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  tableName: 'demandes',
  timestamps: true,
});

// Relation entre Demande et User
Demande.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Demande, { foreignKey: 'userId', as: 'demandes' });

module.exports = Demande;
