const db = require("../db/queries");

// Get all developers
async function getAllDevelopers(req, res) {
    const developers = await db.getAllDevelopers();
    res.render('developers', { developers });
}
// Get a developer by ID
async function getDeveloperById(req, res) {
    const id = parseInt(req.params.id);
    const developer = await db.getDeveloperById(id);
    res.json(developer);
}
// Create a new developer
async function newDeveloperGet(req, res) {
    res.render('newDeveloper');
}
async function newDeveloperPost(req, res) {
    const { name, founded, headquarters } = req.body;
    try {
        await db.insertDeveloper(name, founded, headquarters);
        res.redirect('/developers');
    } catch (error) {
        console.error('Error creating developer:', error);
        res.status(500).send('Internal Server Error');
    }
}
// Update a developer
async function updateDeveloperGet(req, res) {
    res.render('editDeveloper');
}

async function updateDeveloperPost(req, res) {
    const id = parseInt(req.params.id);
    const { name, founded, headquarters } = req.body;
    await db.updateDeveloper(id, name, founded, headquarters);
    res.redirect('/developers');
}
// Delete a developer
async function deleteDeveloperPost(req, res) {
    const id = parseInt(req.params.id);
    await db.deleteDeveloper(id);
    res.redirect('/developers');
}
module.exports = {
    getAllDevelopers,
    getDeveloperById,
    newDeveloperGet,
    newDeveloperPost,
    updateDeveloperGet,
    updateDeveloperPost,
    deleteDeveloperPost
};

