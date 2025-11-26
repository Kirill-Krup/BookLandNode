const { ensureNumber, ensureString, toPlain } = require('./mapper-utils');

const mapGenreToDTO = (genre) => {
  const plain = toPlain(genre);
  if (!plain) return null;

  return {
    id: ensureNumber(plain.id),
    name: plain.name ?? null,
    description: plain.description ?? null,
  };
};

const buildGenreCreateDTO = (payload = {}) => ({
  name: ensureString(payload.name),
  description: payload.description ?? null,
});

module.exports = {
  buildGenreCreateDTO,
  mapGenreToDTO,
};

