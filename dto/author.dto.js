const { ensureNumber, ensureString, toPlain } = require('./mapper-utils');

const mapAuthorToDTO = (author) => {
  const plain = toPlain(author);
  if (!plain) return null;

  return {
    id: ensureNumber(plain.id),
    name: plain.name ?? null,
    biography: plain.biography ?? null,
  };
};

const buildAuthorCreateDTO = (payload = {}) => ({
  name: ensureString(payload.name),
  biography: payload.biography ?? null,
});

const buildAuthorUpdateDTO = (payload = {}) => ({
  id: ensureNumber(payload.id),
  name: ensureString(payload.name),
  biography: payload.biography ?? null,
});

module.exports = {
  buildAuthorCreateDTO,
  buildAuthorUpdateDTO,
  mapAuthorToDTO,
};

