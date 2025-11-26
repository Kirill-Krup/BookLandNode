const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Review = sequelize.define(
    'Review',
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
      rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: {
            args: [1],
            msg: 'Рейтинг должен быть от 1 до 5',
          },
          max: {
            args: [5],
            msg: 'Рейтинг должен быть от 1 до 5',
          },
        },
      },
      comment: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      reviewDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'review_date',
      },
      isApproved: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'is_approved',
      },
    },
    {
      tableName: 'reviews',
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ['user_id', 'book_id'],
        },
      ],
    },
  );

  Review.associate = (models) => {
    Review.belongsTo(models.User, {
      as: 'user',
      foreignKey: 'user_id',
      onDelete: 'CASCADE',
    });

    Review.belongsTo(models.Book, {
      as: 'book',
      foreignKey: 'book_id',
      onDelete: 'CASCADE',
    });
  };

  return Review;
};

