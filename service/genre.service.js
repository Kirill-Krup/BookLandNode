const {
  buildGenreCreateDTO,
  mapGenreToDTO,
} = require('../dto/genre.dto');
const { genreRepository } = require('../repository');

const createGenre = async (payload) => {
  const dto = buildGenreCreateDTO(payload);
  const genre = await genreRepository.create(dto);
  return mapGenreToDTO(genre);
};

const getAllGenres = async () => {
  const genres = await genreRepository.findAll();
  return genres.map(mapGenreToDTO);
};

const deleteGenreById = async (id) => {
  await genreRepository.deleteById(id);
};

module.exports = {
  createGenre,
  deleteGenreById,
  getAllGenres,
};

