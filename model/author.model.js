const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Author = sequelize.define(
    'Author',
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: 'Имя автора не может быть пустым',
          },
        },
      },
      biography: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: 'authors',
      timestamps: false,
    },
  );

  Author.associate = (models) => {
    Author.hasMany(models.Book, {
      as: 'books',
      foreignKey: { name: 'author_id', allowNull: false },
      onDelete: 'RESTRICT',
    });
  };

  return Author;
};

