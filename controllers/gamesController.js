const db = require('../db/pool');

// Get all games
async function getAllGames(req, res) {
    const games = await db.getAllGames();
    res.render('games', { games });
}
// Get a game by ID
async function getGameById(req, res) {
    const id = parseInt(req.params.id);
    const game = await db.getGameById(id);
    res.json(game);
}
// Create a new game
async function newGameGet(req, res) {
    res.render('newGame');
}

async function newGamePost(req, res) {
    const { title, releaseDate, description, genre, developer } = req.body;
    const developerId = await db.getDeveloperId(developer);
    await db.insertGame(title, releaseDate, description, developerId);
    const gameId = await db.getGameId(title);
    const genreId = await db.getGenreId(genre);
    await db.insertGenreForGame(gameId, genreId);
    res.redirect('/games');
}
// Update a game
async function updateGameGet(req, res) {
    res.render('editGame');
}
async function updateGamePost(req, res) {
    const id = parseInt(req.params.id);
    const { title, releaseDate, description, developer } = req.body;
    const developerId = await db.getDeveloperId(developer);
    await db.updateGame(id, title, releaseDate, description, developerId);
    res.redirect('/games');
}
// Delete a game
async function deleteGamePost(req, res) {
    const id = parseInt(req.params.id);
    await db.deleteGame(id);
    res.redirect('/games');
}

module.exports = {
    getAllGames,
    getGameById,
    newGameGet,
    newGamePost,
    updateGameGet,
    updateGamePost,
    deleteGamePost
};
