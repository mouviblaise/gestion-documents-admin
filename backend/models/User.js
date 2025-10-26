const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: { isEmail: true },
  },
  prenom: {
  type: DataTypes.STRING,
  allowNull: false,
},
lieu_naissance: {
  type: DataTypes.STRING,
  allowNull: false,
},
date_naissance: {
  type: DataTypes.DATEONLY,
  allowNull: false,
},
telephone: {
  type: DataTypes.STRING,
  allowNull: false,
},
adresse: {
  type: DataTypes.STRING,
  allowNull: false,
},

  mot_de_passe: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('admin', 'demandeur'),
    defaultValue: 'demandeur',
    allowNull: false,
  },
}, {
  tableName: 'users',
  timestamps: true,
});

module.exports = User;
