module.exports = ({ UserActivity }) => ({
  create: (payload) => UserActivity.create(payload),
});

