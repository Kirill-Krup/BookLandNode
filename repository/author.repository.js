module.exports = ({ Author }) => ({
  findAll: () =>
    Author.findAll({
      order: [['id', 'ASC']],
    }),

  create: (payload) => Author.create(payload),

  deleteById: (id) => Author.destroy({ where: { id } }),

  findById: (id) => Author.findByPk(id),
});

