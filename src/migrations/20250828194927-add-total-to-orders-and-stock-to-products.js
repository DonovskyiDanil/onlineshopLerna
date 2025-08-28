'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // добавляем колонку total в Orders
    await queryInterface.addColumn('Orders', 'total', {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    });

    // добавляем колонку stock в Products
    await queryInterface.addColumn('Products', 'stock', {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
    });
  },

  async down(queryInterface, Sequelize) {
    // откатываем изменения
    await queryInterface.removeColumn('Orders', 'total');
    await queryInterface.removeColumn('Products', 'stock');
  }
};
