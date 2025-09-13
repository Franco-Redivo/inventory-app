const { Router } = require('express');
const developersController = require('../controllers/developersController');

const developersRouter = Router();

developersRouter.get('/', developersController.getAllDevelopers);
developersRouter.get('/new', developersController.newDeveloperGet);
developersRouter.post('/new', developersController.newDeveloperPost);
developersRouter.get('/edit/:id', developersController.updateDeveloperGet);
developersRouter.post('/edit/:id', developersController.updateDeveloperPost);
developersRouter.post('/delete/:id', developersController.deleteDeveloperPost);
developersRouter.get('/:id', developersController.getDeveloperById);

module.exports = developersRouter;