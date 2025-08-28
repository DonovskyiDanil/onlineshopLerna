'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Warehouse extends Model {
    static associate(models) {
      // склад может хранить много товаров (опционально связь через Product или Stock)
      Warehouse.hasMany(models.Product, { foreignKey: 'warehouseId', as: 'products' });
    }
  }

  Warehouse.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      location: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: true,
          notEmpty: true,
        },
      },
    },
    {
      sequelize,
      modelName: 'Warehouse',
      tableName: 'Warehouses',
      timestamps: true,
    }
  );

  return Warehouse;
};
