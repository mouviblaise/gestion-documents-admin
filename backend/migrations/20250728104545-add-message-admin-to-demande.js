'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
  return queryInterface.addColumn('demandes', 'message_admin', {
    type: Sequelize.TEXT,
    allowNull: true,
  });
},

down: async (queryInterface, Sequelize) => {
  return queryInterface.removeColumn('demandes', 'message_admin');
}

};
