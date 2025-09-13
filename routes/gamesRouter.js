const { Router } = require('express');
const gamesController = require('../controllers/gamesController');

const gamesRouter = Router();

gamesRouter.get('/', gamesController.getAllGames);
gamesRouter.get('/new', gamesController.newGameGet);
gamesRouter.post('/new', gamesController.newGamePost);
gamesRouter.get('/edit/:id', gamesController.updateGameGet);
gamesRouter.post('/edit/:id', gamesController.updateGamePost);
gamesRouter.post('/delete/:id', gamesController.deleteGamePost);
gamesRouter.get('/:id', gamesController.getGameById);

module.exports = gamesRouter;