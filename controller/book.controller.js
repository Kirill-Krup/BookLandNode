const bookService = require('../service/book.service');

const getThreeNewBooks = async (req, res, next) => {
  try {
    const books = await bookService.getNewBooks();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

const getFivePopularBooks = async (req, res, next) => {
  try {
    const books = await bookService.getFivePopularBooks();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

const getAllBooks = async (req, res, next) => {
  try {
    const books = await bookService.getAllBooks();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

const createBook = async (req, res, next) => {
  try {
    const book = await bookService.createNewBook(req.body);
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    await bookService.deleteBookById(Number(req.params.id));
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const book = await bookService.updateBook(Number(req.params.id), req.body);
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBook,
  deleteBook,
  getAllBooks,
  getFivePopularBooks,
  getThreeNewBooks,
  updateBook,
};

