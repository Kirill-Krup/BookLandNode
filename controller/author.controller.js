const authorService = require('../service/author.service');

const createAuthor = async (req, res, next) => {
  try {
    const dto = await authorService.createAuthor(req.body);
    res.status(201).json(dto);
  } catch (error) {
    next(error);
  }
};

const getAllAuthors = async (req, res, next) => {
  try {
    const authors = await authorService.getAllAuthors();
    res.status(200).json(authors);
  } catch (error) {
    next(error);
  }
};

const deleteAuthor = async (req, res, next) => {
  try {
    await authorService.deleteAuthorById(Number(req.params.id));
    res.sendStatus(200);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAuthor,
  deleteAuthor,
  getAllAuthors,
};

