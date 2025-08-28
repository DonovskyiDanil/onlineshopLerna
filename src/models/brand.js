'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Brand extends Model {
    static associate(models) {
    }
  }

  Brand.init(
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
        modelName: 'Brand',
        tableName: 'Brands',
        timestamps: true,    
        underscored: false,  
      }
  );

  return Brand;
};
