const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define(
    'User',
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      login: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      firstName: {
        type: DataTypes.STRING,
        field: 'first_name',
      },
      lastName: {
        type: DataTypes.STRING,
        field: 'last_name',
      },
      photoPath: {
        type: DataTypes.STRING,
        field: 'photo_path',
      },
      registrationDate: {
        type: DataTypes.DATE,
        field: 'registration_date',
        defaultValue: DataTypes.NOW,
      },
      wallet: {
        type: DataTypes.DECIMAL(12, 2),
        defaultValue: 0,
      },
      deliveryAddress: {
        type: DataTypes.STRING,
        field: 'delivery_address',
      },
      phone: {
        type: DataTypes.STRING,
      },
      isBlocked: {
        type: DataTypes.BOOLEAN,
        field: 'is_blocked',
        defaultValue: false,
      },
      role: {
        type: DataTypes.STRING,
        defaultValue: 'USER',
      },
    },
    {
      tableName: 'users',
      timestamps: false,
    },
  );

  User.associate = (models) => {
    User.hasMany(models.UserActivity, {
      as: 'activities',
      foreignKey: 'user_id',
      onDelete: 'CASCADE',
    });

    User.hasOne(models.Cart, {
      as: 'cart',
      foreignKey: 'user_id',
      onDelete: 'CASCADE',
    });

    User.hasMany(models.Order, {
      as: 'orders',
      foreignKey: 'user_id',
    });

    User.hasMany(models.Replenishment, {
      as: 'replenishments',
      foreignKey: 'user_id',
    });

    User.hasMany(models.Review, {
      as: 'reviews',
      foreignKey: 'user_id',
    });

    User.hasMany(models.Wishlist, {
      as: 'wishlistItems',
      foreignKey: 'user_id',
    });
  };

  return User;
};

