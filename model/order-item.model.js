const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const OrderItem = sequelize.define(
    'OrderItem',
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      orderId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'order_id',
      },
      bookId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'book_id',
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: {
            args: [1],
            msg: 'Количество должно быть не менее 1',
          },
        },
      },
      unitPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: 'unit_price',
        validate: {
          min: {
            args: [0],
            msg: 'Цена не может быть отрицательной',
          },
        },
      },
      subtotal: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: true,
      },
    },
    {
      tableName: 'order_items',
      timestamps: false,
    },
  );

  OrderItem.associate = (models) => {
    OrderItem.belongsTo(models.Order, {
      as: 'order',
      foreignKey: 'order_id',
      onDelete: 'CASCADE',
    });

    OrderItem.belongsTo(models.Book, {
      as: 'book',
      foreignKey: 'book_id',
      onDelete: 'RESTRICT',
    });
  };

  return OrderItem;
};

