const db = require('../db/pool');

// Get all genres
async function getAllGenres(req, res) {
    const genres = await db.getAllGenres();
    res.render('genres', { genres });
}
// Get a genre by ID
async function getGenreById(req, res) {
    const id = parseInt(req.params.id);
    const genre = await db.getGenreById(id);
    res.json(genre);
}
// Create a new genre
async function newGenreGet(req, res) {
    res.render('newGenre');
}

async function newGenrePost(req, res) {
    const { name } = req.body;
    await db.insertGenre(name);
    res.redirect('/genres');
}

//delete a genre
async function deleteGenrePost(req, res) {
    const id = parseInt(req.params.id);
    await db.deleteGenre(id);
    res.redirect('/genres');
}

module.exports = {
    getAllGenres,
    getGenreById,
    newGenreGet,
    newGenrePost,
    deleteGenrePost
};