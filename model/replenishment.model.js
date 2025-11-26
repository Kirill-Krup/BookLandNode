const { DataTypes } = require('sequelize');
const PaymentMethod = require('./enums/payment-method');
const ReplenishmentStatus = require('./enums/replenishment-status');

module.exports = (sequelize) => {
  const Replenishment = sequelize.define(
    'Replenishment',
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'user_id',
      },
      amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          min: {
            args: [0.01],
            msg: 'Сумма пополнения должна быть больше 0',
          },
        },
      },
      replenishmentDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'replenishment_date',
      },
      paymentMethod: {
        type: DataTypes.ENUM(...Object.values(PaymentMethod)),
        allowNull: true,
        field: 'payment_method',
      },
      status: {
        type: DataTypes.ENUM(...Object.values(ReplenishmentStatus)),
        allowNull: false,
        defaultValue: ReplenishmentStatus.COMPLETED,
      },
    },
    {
      tableName: 'replenishment',
      timestamps: false,
    },
  );

  Replenishment.associate = (models) => {
    Replenishment.belongsTo(models.User, {
      as: 'user',
      foreignKey: 'user_id',
      onDelete: 'CASCADE',
    });
  };

  return Replenishment;
};

