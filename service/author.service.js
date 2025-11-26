const {
  mapAuthorToDTO,
  buildAuthorCreateDTO,
} = require('../dto/author.dto');
const { authorRepository } = require('../repository');

const getAllAuthors = async () => {
  const authors = await authorRepository.findAll();
  return authors.map(mapAuthorToDTO);
};

const createAuthor = async (payload) => {
  const dto = buildAuthorCreateDTO(payload);
  const author = await authorRepository.create(dto);
  return mapAuthorToDTO(author);
};

const deleteAuthorById = async (id) => {
  await authorRepository.deleteById(id);
};

module.exports = {
  createAuthor,
  deleteAuthorById,
  getAllAuthors,
};

