const pool = require('./pool');


//game queries
async function getAllGames() {
    const { rows } = await pool.query('SELECT * FROM games');
    return rows;
}

async function getGameById(id) {
    const { rows } = await pool.query('SELECT * FROM games WHERE id = $1', [id]);
    return rows[0];
}

async function insertGame(title, release_date, description, developer_id) {
    await pool.query(
        'INSERT INTO games (title, release_date, description, developer_id) VALUES ($1, $2, $3, $4)',
        [title, release_date, description, developer_id]
    );
}

async function updateGame(id, title, release_date, description, developer_id) {
    await pool.query(
        'UPDATE games SET title = $1, release_date = $2, description = $3, developer_id = $4 WHERE id = $5',
        [title, release_date, description, developer_id, id]
    );
}

async function deleteGame(id) {
    await pool.query('DELETE FROM games WHERE id = $1', [id]);
}

//developer queries
async function getAllDevelopers() {
    const { rows } = await pool.query('SELECT * FROM developer');
    return rows;
}

async function getDeveloperById(id) {
    const { rows } = await pool.query('SELECT * FROM developer WHERE id = $1', [id]);
    return rows[0];
}

async function insertDeveloper(name, founded, headquarters) {
    await pool.query(
        'INSERT INTO developer (name, founded, headquarters) VALUES ($1, $2, $3)',
        [name, founded, headquarters]
    );
}

async function updateDeveloper(id, name, founded, headquarters) {
    await pool.query(
        'UPDATE developer SET name = $1, founded = $2, headquarters = $3 WHERE id = $4',
        [name, founded, headquarters, id]
    );
}

async function deleteDeveloper(id) {
    await pool.query('DELETE FROM developer WHERE id = $1', [id]);
}

//genre queries
async function getAllGenres() {
    const { rows } = await pool.query('SELECT * FROM genres');
    return rows;
}

async function getGenreById(id) {
    const { rows } = await pool.query('SELECT * FROM genres WHERE id = $1', [id]);
    return rows[0];
}

async function insertGenre(name) {
    await pool.query(
        'INSERT INTO genres (name) VALUES ($1)',
        [name]
    );
}

async function updateGenre(id, name) {
    await pool.query(
        'UPDATE genres SET name = $1 WHERE id = $2',
        [name, id]
    );
}

async function deleteGenre(id) {
    await pool.query('DELETE FROM genres WHERE id = $1', [id]);
}

//game_genres queries
async function getGenresByGameId(game_id) {
    const { rows } = await pool.query(
        'SELECT g.* FROM genres g JOIN game_genres gg ON g.id = gg.genre_id WHERE gg.game_id = $1',
        [game_id]
    );
    return rows;
}

async function insertGenreForGame(game_id, genre_id) {
    await pool.query(
        'INSERT INTO game_genres (game_id, genre_id) VALUES ($1, $2)',
        [game_id, genre_id]
    );
}

async function deleteGenreForGame(game_id, genre_id) {
    await pool.query(
        'DELETE FROM game_genres WHERE game_id = $1 AND genre_id = $2',
        [game_id, genre_id]
    );
}

module.exports = {
    getAllGames,
    getGameById,
    insertGame,
    updateGame,
    deleteGame,
    getAllDevelopers,
    getDeveloperById,
    insertDeveloper,
    updateDeveloper,
    deleteDeveloper,
    getAllGenres,
    getGenreById,
    insertGenre,
    updateGenre,
    deleteGenre,
    getGenresByGameId,
    insertGenreForGame,
    deleteGenreForGame
};
