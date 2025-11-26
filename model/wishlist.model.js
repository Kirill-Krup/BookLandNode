const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Wishlist = sequelize.define(
    'Wishlist',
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
      bookId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'book_id',
      },
      addedDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'added_date',
      },
    },
    {
      tableName: 'wishlist',
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ['user_id', 'book_id'],
        },
      ],
    },
  );

  Wishlist.associate = (models) => {
    Wishlist.belongsTo(models.User, {
      as: 'user',
      foreignKey: 'user_id',
      onDelete: 'CASCADE',
    });

    Wishlist.belongsTo(models.Book, {
      as: 'book',
      foreignKey: 'book_id',
      onDelete: 'CASCADE',
    });
  };

  return Wishlist;
};

