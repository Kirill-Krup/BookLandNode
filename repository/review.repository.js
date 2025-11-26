module.exports = ({ Review, User, Book, Author, Genre }) => {
  const withRelations = {
    include: [
      { model: User, as: 'user' },
      {
        model: Book,
        as: 'book',
        include: [
          { model: Author, as: 'author' },
          { model: Genre, as: 'genre' },
        ],
      },
    ],
  };

  return {
    findAll: () =>
      Review.findAll({
        ...withRelations,
        order: [['reviewDate', 'DESC']],
      }),

    findById: (id) =>
      Review.findByPk(id, {
        ...withRelations,
      }),

    findByUserId: (userId) =>
      Review.findAll({
        where: { userId },
        ...withRelations,
      }),

    create: (payload) => Review.create(payload),

    deleteById: (id) => Review.destroy({ where: { id } }),
  };
};

