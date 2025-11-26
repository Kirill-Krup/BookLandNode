module.exports = ({ Cart, CartItem, Book, Author, Genre }) => {
  const withItems = {
    include: [
      {
        model: CartItem,
        as: 'cartItems',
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
    findByUserId: (userId) =>
      Cart.findOne({
        where: { userId },
        ...withItems,
      }),

    create: (payload) => Cart.create(payload),

    save: (cart) => cart.save(),

    deleteById: (id) => Cart.destroy({ where: { id } }),
  };
};

