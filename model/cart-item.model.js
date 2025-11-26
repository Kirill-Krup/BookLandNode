const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const CartItem = sequelize.define(
    'CartItem',
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      cartId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'cart_id',
      },
      bookId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'book_id',
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        validate: {
          min: {
            args: [1],
            msg: 'Количество должно быть не менее 1',
          },
        },
      },
      addedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'added_at',
      },
    },
    {
      tableName: 'cart_items',
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ['cart_id', 'book_id'],
        },
      ],
    },
  );

  CartItem.associate = (models) => {
    CartItem.belongsTo(models.Cart, {
      as: 'cart',
      foreignKey: 'cart_id',
      onDelete: 'CASCADE',
    });

    CartItem.belongsTo(models.Book, {
      as: 'book',
      foreignKey: 'book_id',
      onDelete: 'CASCADE',
    });
  };

  return CartItem;
};

