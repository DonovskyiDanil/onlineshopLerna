'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    static associate(models) {
      Product.belongsTo(models.Type, { foreignKey: 'typeId', as: 'type' });
      Product.belongsTo(models.Brand, { foreignKey: 'brandId', as: 'brand' });
      Product.belongsTo(models.Warehouse, { foreignKey: 'warehouseId', as: 'warehouse' });
      Product.hasMany(models.OrderItem, { foreignKey: 'productId', as: 'orderItems' });
    }
  }

  Product.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      typeId: {
        type: DataTypes.INTEGER,
        references: { model: 'Types', key: 'id' },
      },
      brandId: {
        type: DataTypes.INTEGER,
        references: { model: 'Brands', key: 'id' },
      },
      warehouseId: {
        type: DataTypes.INTEGER,
        references: { model: 'Warehouses', key: 'id' },
      },
    },
    {
      sequelize,
      modelName: 'Product',
      tableName: 'Products',
      timestamps: true,
    }
  );

  return Product;
};
