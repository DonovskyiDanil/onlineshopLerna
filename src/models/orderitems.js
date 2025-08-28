'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class OrderItem extends Model {
    static associate(models) {
      OrderItem.belongsTo(models.Order, { foreignKey: 'orderId', as: 'order' });
      OrderItem.belongsTo(models.Product, { foreignKey: 'productId', as: 'product' });
    }
  }

  OrderItem.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      orderId: {
        type: DataTypes.INTEGER,
        references: { model: 'orders', key: 'id' }, // нижний регистр
      },
      productId: {
        type: DataTypes.INTEGER,
        references: { model: 'products', key: 'id' }, // нижний регистр
      },
    },
    {
      sequelize,
      modelName: 'OrderItem',
      tableName: 'Order_items', // нижний регистр, как в миграции
      timestamps: true,
    }
  );

  return OrderItem;
};
