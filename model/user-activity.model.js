const { DataTypes } = require('sequelize');
const ActivityType = require('./enums/activity-type');

module.exports = (sequelize) => {
  const UserActivity = sequelize.define(
    'UserActivity',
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
      type: {
        type: DataTypes.ENUM(...Object.values(ActivityType)),
        allowNull: false,
      },
      description: {
        type: DataTypes.STRING,
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'created_at',
      },
    },
    {
      tableName: 'user_activities',
      timestamps: false,
    },
  );

  UserActivity.associate = (models) => {
    UserActivity.belongsTo(models.User, {
      as: 'user',
      foreignKey: 'user_id',
      onDelete: 'CASCADE',
    });
  };

  return UserActivity;
};

