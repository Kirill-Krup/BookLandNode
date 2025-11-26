module.exports = ({ OrderItem }) => ({
  bulkCreate: (items, options = {}) => OrderItem.bulkCreate(items, options),
});

