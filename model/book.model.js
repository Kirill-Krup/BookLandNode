const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Book = sequelize.define(
    'Book',
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: 'Название книги не может быть пустым',
          },
        },
      },
      isbn: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          min: {
            args: [0],
            msg: 'Цена не может быть отрицательной',
          },
        },
      },
      quantityInStock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: 'quantity_in_stock',
        validate: {
          min: {
            args: [0],
            msg: 'Количество не может быть отрицательным',
          },
        },
      },
      publicationDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        field: 'publication_date',
      },
      pages: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      coverImageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'cover_image_url',
      },
      publisherName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'publisher_name',
      },
      authorId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'author_id',
      },
      genreId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'genre_id',
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'created_at',
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'updated_at',
      },
    },
    {
      tableName: 'books',
      timestamps: false,
    },
  );

  Book.associate = (models) => {
    Book.belongsTo(models.Author, {
      as: 'author',
      foreignKey: 'author_id',
    });

    Book.belongsTo(models.Genre, {
      as: 'genre',
      foreignKey: 'genre_id',
    });

    Book.hasMany(models.OrderItem, {
      as: 'orderItems',
      foreignKey: 'book_id',
      onDelete: 'CASCADE',
    });

    Book.hasMany(models.CartItem, {
      as: 'cartItems',
      foreignKey: 'book_id',
      onDelete: 'CASCADE',
    });

    Book.hasMany(models.Review, {
      as: 'reviews',
      foreignKey: 'book_id',
      onDelete: 'CASCADE',
    });

    Book.hasMany(models.Wishlist, {
      as: 'wishlistItems',
      foreignKey: 'book_id',
      onDelete: 'CASCADE',
    });
  };

  return Book;
};

