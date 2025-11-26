const {
  buildBookCreateDTO,
  buildBookUpdateDTO,
  mapBookToDTO,
  mapBookToSimpleDTO,
} = require('../dto/book.dto');
const { bookRepository } = require('../repository');
const NotFoundError = require('../errors/not-found-error');

const getNewBooks = async () => {
  const books = await bookRepository.findLatest(3);
  return books.map(mapBookToSimpleDTO);
};

const getAllBooks = async () => {
  const books = await bookRepository.findAll();
  return books.map(mapBookToDTO);
};

const createNewBook = async (payload) => {
  const dto = buildBookCreateDTO(payload);
  const book = await bookRepository.create({
    title: dto.title,
    isbn: dto.isbn,
    description: dto.description,
    price: dto.price,
    quantityInStock: dto.quantityInStock,
    publicationDate: dto.publicationDate,
    pages: dto.pages,
    coverImageUrl: dto.coverImageUrl,
    publisherName: dto.publisherName,
    authorId: dto.authorId,
    genreId: dto.genreId,
  });

  const created = await bookRepository.findById(book.id);
  return mapBookToDTO(created);
};

const deleteBookById = async (id) => {
  await bookRepository.deleteById(id);
};

const updateBook = async (id, payload) => {
  const dto = buildBookUpdateDTO({ ...payload, id });

  const existing = await bookRepository.findById(id);
  if (!existing) {
    throw new NotFoundError(`Книга ${id}`);
  }

  const updated = await bookRepository.updateById(id, {
    title: dto.title,
    isbn: dto.isbn,
    description: dto.description,
    price: dto.price,
    quantityInStock: dto.quantityInStock,
    publicationDate: dto.publicationDate,
    pages: dto.pages,
    coverImageUrl: dto.coverImageUrl,
    publisherName: dto.publisherName,
    authorId: dto.authorId,
    genreId: dto.genreId,
  });

  return mapBookToDTO(updated);
};

const getFivePopularBooks = async () => {
  const books = await bookRepository.findRandom(5);
  return books.map(mapBookToSimpleDTO);
};

module.exports = {
  createNewBook,
  deleteBookById,
  getAllBooks,
  getFivePopularBooks,
  getNewBooks,
  updateBook,
};

