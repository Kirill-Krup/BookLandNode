const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Genre = sequelize.define(
    'Genre',
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: 'Название жанра не может быть пустым',
          },
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: 'genres',
      timestamps: false,
    },
  );

  Genre.associate = (models) => {
    Genre.hasMany(models.Book, {
      as: 'books',
      foreignKey: { name: 'genre_id', allowNull: false },
      onDelete: 'RESTRICT',
    });
  };

  return Genre;
};

