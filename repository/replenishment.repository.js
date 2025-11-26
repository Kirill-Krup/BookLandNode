module.exports = ({ Replenishment }) => ({
  create: (payload) => Replenishment.create(payload),
});

