const { DataTypes } = require('sequelize');
const OrderStatus = require('./enums/order-status');
const PaymentMethod = require('./enums/payment-method');

module.exports = (sequelize) => {
  const Order = sequelize.define(
    'Order',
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
      orderDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'order_date',
      },
      totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: 'total_amount',
        validate: {
          min: {
            args: [0],
            msg: 'Сумма заказа не может быть отрицательной',
          },
        },
      },
      status: {
        type: DataTypes.ENUM(...Object.values(OrderStatus)),
        allowNull: false,
        defaultValue: OrderStatus.PENDING,
      },
      shippingAddress: {
        type: DataTypes.TEXT,
        allowNull: false,
        field: 'shipping_address',
        validate: {
          notEmpty: {
            msg: 'Адрес доставки не может быть пустым',
          },
        },
      },
      paymentMethod: {
        type: DataTypes.ENUM(...Object.values(PaymentMethod)),
        allowNull: false,
        defaultValue: PaymentMethod.PURSE,
        field: 'payment_method',
      },
      trackingNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'tracking_number',
      },
    },
    {
      tableName: 'orders',
      timestamps: false,
    },
  );

  Order.associate = (models) => {
    Order.belongsTo(models.User, {
      as: 'user',
      foreignKey: 'user_id',
      onDelete: 'CASCADE',
    });

    Order.hasMany(models.OrderItem, {
      as: 'orderItems',
      foreignKey: 'order_id',
      onDelete: 'CASCADE',
    });
  };

  return Order;
};

