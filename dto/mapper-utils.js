const toPlain = (entity) => {
  if (!entity) return null;

  if (typeof entity.get === 'function') {
    return entity.get({ plain: true });
  }

  if (entity.dataValues) {
    return entity.dataValues;
  }

  return entity;
};

const mapCollection = (collection, mapper) => {
  if (!collection) return [];

  const items = Array.isArray(collection) ? collection : [collection];

  return items.filter(Boolean).map((item) => mapper(item));
};

const pickRelation = (plain, ...candidates) => {
  if (!plain) return null;

  for (const key of candidates) {
    if (plain[key]) return plain[key];
  }

  return null;
};

const ensureNumber = (value, fallback = null) => {
  if (value === null || value === undefined) return fallback;
  const numeric = Number(value);
  return Number.isNaN(numeric) ? fallback : numeric;
};

const ensureBoolean = (value, fallback = false) => {
  if (value === null || value === undefined) return fallback;
  return Boolean(value);
};

const ensureString = (value, fallback = null) => {
  if (value === null || value === undefined) return fallback;
  return String(value).trim();
};

const ensureDate = (value) => {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const sumBy = (collection, accessor) => {
  if (!collection || !collection.length) return 0;
  return collection.reduce((sum, item) => sum + (accessor(item) || 0), 0);
};

module.exports = {
  ensureBoolean,
  ensureDate,
  ensureNumber,
  ensureString,
  mapCollection,
  pickRelation,
  sumBy,
  toPlain,
};

