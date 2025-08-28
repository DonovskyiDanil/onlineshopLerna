'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Customer extends Model {
    static associate(models) {
    }
  }

  Customer.init(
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
        modelName: 'Customer',
        tableName: 'Customers', 
        timestamps: true,    
        underscored: false,  
      }
  );

  return Customer;
};
