module.exports = ({ Genre }) => ({
  findAll: () =>
    Genre.findAll({
      order: [['name', 'ASC']],
    }),

  create: (payload) => Genre.create(payload),

  deleteById: (id) => Genre.destroy({ where: { id } }),

  findById: (id) => Genre.findByPk(id),
});

