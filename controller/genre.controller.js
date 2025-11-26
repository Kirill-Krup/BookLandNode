const genreService = require('../service/genre.service');

const createGenre = async (req, res, next) => {
  try {
    const dto = await genreService.createGenre(req.body);
    res.status(201).json(dto);
  } catch (error) {
    next(error);
  }
};

const getAllGenres = async (req, res, next) => {
  try {
    const genres = await genreService.getAllGenres();
    res.status(200).json(genres);
  } catch (error) {
    next(error);
  }
};

const deleteGenre = async (req, res, next) => {
  try {
    await genreService.deleteGenreById(Number(req.params.id));
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createGenre,
  deleteGenre,
  getAllGenres,
};

