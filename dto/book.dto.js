const {
  ensureNumber,
  ensureString,
  toPlain,
  pickRelation,
} = require('./mapper-utils');
const { mapAuthorToDTO } = require('./author.dto');
const { mapGenreToDTO } = require('./genre.dto');

const mapBookToDTO = (book) => {
  const plain = toPlain(book);
  if (!plain) return null;

  const author = pickRelation(plain, 'author', 'Author');
  const genre = pickRelation(plain, 'genre', 'Genre');

  return {
    id: ensureNumber(plain.id),
    title: plain.title ?? null,
    isbn: plain.isbn ?? null,
    description: plain.description ?? null,
    price: plain.price !== undefined ? Number(plain.price) : null,
    quantityInStock: ensureNumber(plain.quantityInStock ?? plain.quantity_in_stock, 0),
    publicationDate: plain.publicationDate ?? plain.publication_date ?? null,
    pages: ensureNumber(plain.pages),
    coverImageUrl: plain.coverImageUrl ?? plain.cover_image_url ?? null,
    publisherName: plain.publisherName ?? plain.publisher_name ?? null,
    author: mapAuthorToDTO(author),
    genre: mapGenreToDTO(genre),
  };
};

const mapBookToSimpleDTO = (book) => {
  const plain = toPlain(book);
  if (!plain) return null;

  const author = pickRelation(plain, 'author', 'Author');

  return {
    id: ensureNumber(plain.id),
    title: plain.title ?? null,
    coverImageUrl: plain.coverImageUrl ?? plain.cover_image_url ?? null,
    price: plain.price !== undefined ? Number(plain.price) : null,
    authorName: author?.name ?? plain.authorName ?? null,
  };
};

const buildBookCreateDTO = (payload = {}) => ({
  title: ensureString(payload.title),
  isbn: payload.isbn ?? null,
  description: payload.description ?? null,
  price: ensureNumber(payload.price),
  quantityInStock: ensureNumber(payload.quantityInStock ?? payload.quantity_in_stock ?? 0, 0),
  publicationDate: payload.publicationDate ?? payload.publication_date ?? null,
  pages: ensureNumber(payload.pages),
  coverImageUrl: payload.coverImageUrl ?? payload.cover_image_url ?? null,
  publisherName: payload.publisherName ?? payload.publisher_name ?? null,
  authorId: ensureNumber(payload.authorId ?? payload.author_id),
  genreId: ensureNumber(payload.genreId ?? payload.genre_id),
});

const buildBookUpdateDTO = (payload = {}) => ({
  id: ensureNumber(payload.id),
  ...buildBookCreateDTO(payload),
});

module.exports = {
  buildBookCreateDTO,
  buildBookUpdateDTO,
  mapBookToDTO,
  mapBookToSimpleDTO,
};

