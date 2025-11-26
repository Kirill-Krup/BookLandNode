module.exports = ({ Book, Author, Genre }) => {
  const withRelations = {
    include: [
      { model: Author, as: 'author' },
      { model: Genre, as: 'genre' },
    ],
  };

  return {
    findLatest: (limit = 3) =>
      Book.findAll({
        ...withRelations,
        order: [['createdAt', 'DESC']],
        limit,
      }),

    findAll: () =>
      Book.findAll({
        ...withRelations,
        order: [['id', 'ASC']],
      }),

    create: (payload) => Book.create(payload),

    deleteById: (id) => Book.destroy({ where: { id } }),

    findById: (id) =>
      Book.findByPk(id, {
        ...withRelations,
      }),

    updateById: async (id, payload) => {
      await Book.update(payload, { where: { id } });
      return Book.findByPk(id, { ...withRelations });
    },

    findRandom: (limit = 4) =>
      Book.findAll({
        ...withRelations,
        order: Book.sequelize.random(),
        limit,
      }),
  };
};

