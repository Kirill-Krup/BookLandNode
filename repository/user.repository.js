const { Op } = require('sequelize');

module.exports = ({ User }) => ({
  findByLoginOrEmail: (value) =>
    User.findOne({
      where: {
        [Op.or]: [{ login: value }, { email: value }],
      },
    }),

  existsByLogin: (login) =>
    User.count({
      where: { login },
    }).then((count) => count > 0),

  existsByEmail: (email) =>
    User.count({
      where: { email },
    }).then((count) => count > 0),

  findByLogin: (login) =>
    User.findOne({
      where: { login },
    }),

  findById: (id) => User.findByPk(id),

  findAll: () =>
    User.findAll({
      order: [['id', 'ASC']],
    }),

  create: (payload) => User.create(payload),

  updateById: async (id, payload) => {
    await User.update(payload, { where: { id } });
    return User.findByPk(id);
  },

  deleteById: (id) => User.destroy({ where: { id } }),
});

