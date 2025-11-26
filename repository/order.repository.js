module.exports = ({ Order, OrderItem, Book, Author, Genre, User }) => {
  const withRelations = {
    include: [
      {
        model: User,
        as: 'user',
      },
      {
        model: OrderItem,
        as: 'orderItems',
        include: [
          {
            model: Book,
            as: 'book',
            include: [
              { model: Author, as: 'author' },
              { model: Genre, as: 'genre' },
            ],
          },
        ],
      },
    ],
  };

  return {
    create: (payload, options = {}) => Order.create(payload, options),

    findById: (id) =>
      Order.findByPk(id, {
        ...withRelations,
      }),

    findAll: () =>
      Order.findAll({
        ...withRelations,
        order: [['id', 'DESC']],
      }),

    getOrdersByUserId: (userId) =>
      Order.findAll({
        where: { userId },
        ...withRelations,
        order: [['id', 'DESC']],
      }),

    deleteById: (id) => Order.destroy({ where: { id } }),

    save: (order) => order.save(),
  };
};

