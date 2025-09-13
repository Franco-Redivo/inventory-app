const { Router } = require('express');
const genresController = require('../controllers/genresController');

const genresRouter = Router();

genresRouter.get('/', genresController.getAllGenres);
genresRouter.get('/new', genresController.newGenreGet);
genresRouter.post('/new', genresController.newGenrePost);
genresRouter.post('/delete/:id', genresController.deleteGenrePost);
genresRouter.get('/:id', genresController.getGenreById);

module.exports = genresRouter;