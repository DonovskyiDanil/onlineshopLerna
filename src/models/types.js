'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Type extends Model {
    static associate(models) {
      // связь: Type имеет много Products
      Type.hasMany(models.Product, { foreignKey: 'typeId', as: 'products' });
    }
  }

  Type.init(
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
        validate: {
          notNull: true,
          notEmpty: true,
        },
      },
    },
    {
      sequelize,
      modelName: 'Type',
      tableName: 'Types',
      timestamps: true,
    }
  );

  return Type;
};
